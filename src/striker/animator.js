import * as THREE from 'three';
import { getAce } from './aces.js';
import { createPilotClone } from './rig.js';

// Smooth cubic easing & angle helpers
function easeOutCubic(t) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3); }
function easeInOut(t) { t = Math.max(0, Math.min(1, t)); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function lerp(a, b, t) { return a + (b - a) * Math.min(1, Math.max(0, t)); }
function damp(cur, target, speed, dt) {
  return cur + (target - cur) * (1 - Math.exp(-speed * Math.max(0, dt)));
}
function wrapAngle(a) {
  let x = a;
  while (x > Math.PI) x -= Math.PI * 2;
  while (x < -Math.PI) x += Math.PI * 2;
  return x;
}
function dampAngle(cur, target, speed, dt) {
  const diff = wrapAngle(target - cur);
  return cur + diff * (1 - Math.exp(-speed * Math.max(0, dt)));
}

const RED_COLOR = new THREE.Color('#ff1a35');
const WHITE_COLOR = new THREE.Color('#ffffff');

function makeNeutralPose() {
  return {
    hipsY: 1.0,
    hips: [0, 0, 0],
    torso: [-0.04, 0, 0],
    head: [0, 0, 0],
    lShoulder: [0.22, 0, -0.22],
    lElbowX: 0.45,
    rShoulder: [0.28, 0, 0.24],
    rElbowX: 0.55,
    lHipX: 0,
    lKneeX: -0.05,
    rHipX: 0,
    rKneeX: -0.05,
    mechL: [0.1, 0.18, -0.12, -0.15, 0.12, 0, -0.92],
    mechR: [0.1, -0.18, 0.12, -0.15, -0.12, 0, -0.92],
    spinY: false, // true during intentional multi-revolution Y spins (don't shortest-arc wrap)
    spinZ: false  // true during intentional 360° barrel rolls
  };
}

export class AceAnimator {
  constructor(rig, vfx, sfx, onHitTarget = null, onStatus = null) {
    this.rig = rig;
    this.vfx = vfx;
    this.sfx = sfx;
    this.onHitTarget = onHitTarget;
    this.onStatus = onStatus;

    this.state = 'idle'; // idle | move | fly | dodge | transform | basic | skill | hit | chained | pushback | death
    this.time = 0;
    this.runPhase = 0;
    this.stateTime = 0;
    this.stateDur = 0;

    // Cross-fade smoothness state (prevents any abrupt snap when switching actions!)
    this.transitionTimer = 0;
    this.transitionDur = 0.18;
    this.landingDip = 0;
    this.wingPower = 1.0; // smoothly dims toward 0 during death, restores to 1 on revive
    this.isDead = false;

    this.comboStep = 0;
    this.nextComboStep = 0; // Strictly cycles 0 -> 1 -> 2 -> 0 -> 1 -> 2 (never resets to 0 on idle/dodge/skill!)
    this.queuedBasic = null; // Queues at most 1 follow-up attack so animations NEVER overlap/coincide!
    this.comboResetTimer = 0;
    this.firedEvents = new Set();
    this.jetPuffTimer = 0;

    // Base & target positions
    this.homePos = rig.root.position.clone();
    this.homeYaw = rig.root.rotation.y;
    this.targetPos = new THREE.Vector3(0, 0, -6.5);
    this.dodgeDir = 1;
    this.dodgeVec = new THREE.Vector3(1, 0, 0);
    this.dodgeStartPos = rig.root.position.clone();
    this.isFlyingMode = false;

    // 5-Second Flight Fuel System (5s max fly -> gradual descent -> 5s full recharge; usable partially anytime!)
    this.maxFlyFuel = 5.0;
    this.flyFuel = 5.0;
    this.curAltitude = 0;
    this.gradualDropActive = false;

    // Free-arena duel mode support (preserves studio mode when false!)
    this.arenaMode = false;
    this.arenaRadius = 35.0;
    this.flyAltitude = 4.6; // Fly higher!
    this.freeMoveYaw = null;
    this.aimDir = null;
    this.manualAim = false;
    this.onSpawnProjectile = null; // Custom projectile handler for Shizuku's slower railgun shots
    this.resolveBeamEnd = null;    // Optional arena raycast hook so visual beams clip cleanly on solid cover!

    // Live attack damage multiplier (Kagari +3%/30s max 10%, =Zero +30% at <=25% HP)
    this.attackMult = 1.0;

    // Pushback & Chain Root state
    this.pushDir = new THREE.Vector3(0, 0, -1);
    this.pushDist = 0;

    // Kagari Afterburners dive start & live skill targeting state
    this.kagariDiveStart = rig.root.position.clone();
    this.prevDodgeEase = 0;
    this.holdingLiveSkillAim = false;
    this.lockedSkillDir = null;
    this.lockedSkillTarget = null;
    this.clashBlocked = false;

    // Lazy-instantiated Raye & Roze clones for =Zero's Split-Attack Skill
    this.rayeClone = null;
    this.rozeClone = null;
  }

  setTargetPos(vec) {
    this.targetPos.copy(vec);
  }

  setHomePos(x, z) {
    const r = Math.hypot(x, z);
    if (r > this.arenaRadius) {
      const s = this.arenaRadius / r;
      x *= s;
      z *= s;
    }
    this.homePos.x = x;
    this.homePos.z = z;
  }

  setFreeMoveYaw(yaw) {
    this.freeMoveYaw = yaw;
  }

  setAttackMultiplier(mult) {
    this.attackMult = Math.max(0.1, mult);
  }

  canMove() {
    return this.state === 'idle' || this.state === 'move' || this.state === 'fly';
  }

  canStartFly() {
    return this.flyFuel > 0.15 && !this.isDead && this.state !== 'chained';
  }

  // Returns true during the short blade/mecha-arm impact window (~0.13s) when weapons physically collide!
  isWeaponSwinging() {
    if (this.clashBlocked || this.isDead) return false;
    if (this.state !== 'basic' && this.state !== 'dash_attack') return false;
    const id = this.rig.getAceId();
    // Shizuku Hit 1 & 3 are ranged railguns; Hit 2 (comboStep 1) is close Aegis palm! All other Aces & dash_attack use close weapons.
    if (id === 'shizuku' && this.state === 'basic' && this.comboStep !== 1) return false;
    if (id === 'shizuku' && this.state === 'dash_attack') return false;
    const p = this.stateDur > 0.01 ? (this.stateTime / this.stateDur) : 0;
    return p >= 0.34 && p <= 0.56;
  }

  // Cancels damage of the current weapon swing when both players' weapons collide (BLOCKED!)
  markClashed() {
    this.clashBlocked = true;
    this.queuedBasic = null;
  }

  // Returns true during each hero's live press-then-long-press skill aiming window!
  canReaimSkill() {
    if (this.state !== 'skill') return false;
    const id = this.rig.getAceId();
    if (id === 'kagari') return this.stateTime < 1.0;
    if (id === 'shizuku') return this.stateTime < 2.62;
    if (id === 'hayate') return this.stateTime < 2.69;
    if (id === 'kaina') return this.stateTime < 1.18;
    return this.stateTime < 1.15; // =Zero
  }

  updateLiveSkillAim(dirVec, isHolding = true) {
    if (!this.canReaimSkill() || !dirVec) return;
    const d = dirVec.clone();
    if (d.lengthSq() > 0.0001) {
      this.aimDir = d.normalize();
      this.manualAim = true;
      this.holdingLiveSkillAim = !!isHolding;
    }
  }

  setHoldingLiveSkillAim(isHolding) {
    this.holdingLiveSkillAim = !!isHolding;
  }

  isKagariCharging() {
    return this.state === 'skill' && this.rig.getAceId() === 'kagari' && this.stateTime < 1.0;
  }

  isInvulnerable() {
    return this.state === 'skill' && this.rig.getAceId() === 'zero';
  }

  // Dodge no longer grants artificial invulnerability — dodging relies on longer dash distance to physically evade attacks!
  isDodgeInvuln() {
    return false;
  }

  _ensureSplitClones() {
    if (!this.rayeClone && this.vfx?.scene) {
      this.rayeClone = createPilotClone('raye');
      this.rozeClone = createPilotClone('roze');
      this.vfx.scene.add(this.rayeClone.root, this.rozeClone.root);
    }
  }

  _hideSplitClones() {
    if (this.rayeClone) this.rayeClone.root.visible = false;
    if (this.rozeClone) this.rozeClone.root.visible = false;
    this.rig.root.visible = true;
    if (this.rig.invulnAura) this.rig.invulnAura.visible = false;
    if (this.rig.kagariChargeShield) this.rig.kagariChargeShield.visible = false;
    const hGear = this.rig.formGear.hayate;
    if (hGear) {
      if (hGear.vectorCannon) hGear.vectorCannon.visible = false;
      if (hGear.x004Ring) hGear.x004Ring.visible = false;
      if (this.rig.getAceId() === 'hayate') {
        hGear.weapons.forEach((w) => { w.visible = true; });
      }
    }
    const kgGear = this.rig.formGear.kagari;
    if (kgGear) {
      if (kgGear.afterburnersFan) kgGear.afterburnersFan.visible = false;
      if (kgGear.lanceGlow) kgGear.lanceGlow.visible = false;
    }
  }

  _enterState(nextState, dur = 0, blendDur = 0.16) {
    const prev = this.state;
    // Normalize full-turn spin axes cleanly so next state never violently unwinds 360°!
    this.rig.hips.rotation.y = wrapAngle(this.rig.hips.rotation.y);
    this.rig.hips.rotation.z = wrapAngle(this.rig.hips.rotation.z);

    // Subtle weighted landing cushion when returning from airborne moves to ground
    if ((prev === 'fly' || prev === 'dodge' || prev === 'dash_attack' || prev === 'dash_fly' || prev === 'basic' || prev === 'skill' || prev === 'transform') &&
        (nextState === 'idle' || nextState === 'move')) {
      this.landingDip = 1.0;
    }

    if (nextState !== 'death') {
      this.isDead = false;
    }

    this.state = nextState;
    this.stateTime = 0;
    this.stateDur = dur;
    this.transitionTimer = blendDur;
    this.transitionDur = Math.max(0.05, blendDur);
    this.clashBlocked = false;
    this.firedEvents.clear();
  }

  _fireOnce(key, fn) {
    if (this.firedEvents.has(key)) return;
    this.firedEvents.add(key);
    fn();
  }

  triggerRevive() {
    this._hideSplitClones();
    const ace = getAce(this.rig.getAceId());
    this.isDead = false;
    this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.28);
    this.sfx.playTransform();
    this.vfx.spawnLinkTransform({
      pos: this.rig.root.position.clone(),
      color: ace.id === 'zero' ? '#ffffff' : ace.primary,
      secondary: ace.id === 'zero' ? '#ff1a35' : ace.secondary
    });
  }

  triggerDeath() {
    this._hideSplitClones();
    this.isFlyingMode = false;
    const id = this.rig.getAceId();
    const durMap = { kagari: 2.1, shizuku: 2.15, hayate: 2.0, kaina: 2.3, zero: 2.45 };
    this._enterState('death', durMap[id] || 2.1, 0.14);
    this.isDead = true;
    this.sfx.playImpact(true);
    this.vfx.triggerShake(0.28, 0.22);
    this.onStatus?.(`${getAce(id).name} · DEFEATED`, '#ff4458');
  }

  resetComboCycle() {
    this.comboStep = 0;
    this.nextComboStep = 0;
    this.queuedBasic = null;
  }

  triggerTransform(newAceId) {
    this._hideSplitClones();
    this.resetComboCycle();
    const ace = getAce(newAceId);
    this.rig.setForm(ace.id);
    this._enterState('transform', 0.56, 0.16);
    this.sfx.playTransform();
    this.vfx.spawnLinkTransform({
      pos: this.rig.root.position.clone(),
      color: ace.id === 'zero' ? '#ff1a35' : ace.primary,
      secondary: ace.id === 'zero' ? '#ffffff' : ace.secondary
    });
    this.vfx.triggerShake(0.14, 0.14);
  }

  _startBasicStep(aimDir = null, manualAim = false) {
    this._hideSplitClones();
    const ace = getAce(this.rig.getAceId());
    // Strictly advance 1 -> 2 -> 3 -> 1 -> 2 -> 3 (never repeats 1-1 or 1-2-1 after other actions!)
    this.comboStep = this.nextComboStep;
    this.nextComboStep = (this.nextComboStep + 1) % 3;
    this.aimDir = aimDir && aimDir.lengthSq() > 0.0001 ? aimDir.clone().normalize() : null;
    this.manualAim = !!manualAim;
    const dur = ace.comboDur[this.comboStep];
    this._enterState('basic', dur, 0.12);
  }

  triggerBasicAttack(aimDir = null, manualAim = false) {
    if (this.state === 'chained' || this.state === 'death') return;
    if (this.isDead) this.isDead = false;
    // Never interrupt or coincide with an active attack animation — queue the next attack to start AFTER the current one ends!
    if (this.state === 'basic') {
      this.queuedBasic = {
        aimDir: aimDir && aimDir.lengthSq() > 0.0001 ? aimDir.clone().normalize() : null,
        manualAim: !!manualAim
      };
      return;
    }
    // Don't interrupt active skill, dodge, transform, hit, or pushback animations either!
    if (this.state !== 'idle' && this.state !== 'move' && this.state !== 'fly') return;
    this.queuedBasic = null;
    this._startBasicStep(aimDir, manualAim);
  }

  triggerSkill(aimDir = null, manualAim = false) {
    if (this.state === 'chained' || this.state === 'death') return;
    if (this.isDead) this.isDead = false;
    this.queuedBasic = null;
    this._hideSplitClones();
    const ace = getAce(this.rig.getAceId());
    this.aimDir = aimDir && aimDir.lengthSq() > 0.0001 ? aimDir.clone().normalize() : null;
    this.manualAim = !!manualAim;
    this.holdingLiveSkillAim = false;
    this.lockedSkillDir = null;
    this.lockedSkillTarget = null;
    this.kagariDiveStart.copy(this.rig.root.position);
    this._enterState('skill', ace.skillDur, 0.14);
  }

  triggerDodge(dirVec = null) {
    if (this.state === 'chained' || this.state === 'death') return;
    if (this.isDead) this.isDead = false;
    this.queuedBasic = null;
    this._hideSplitClones();
    const ace = getAce(this.rig.getAceId());
    this.dodgeDir = -this.dodgeDir;
    this.dodgeStartPos.copy(this.homePos);
    this.prevDodgeEase = 0;
    if (dirVec && dirVec.lengthSq() > 0.01) {
      this.dodgeVec.copy(dirVec).setY(0).normalize();
    } else {
      const toT = new THREE.Vector3().subVectors(this.targetPos, this.homePos);
      const d = Math.hypot(toT.x, toT.z) || 1;
      this.dodgeVec.set((-toT.z / d) * this.dodgeDir, 0, (toT.x / d) * this.dodgeDir);
    }
    this._enterState('dodge', 0.44 / (ace.speedMult || 1.0), 0.1);
    this.sfx.playDash();
  }

  // DASH + ATTACK COMBO: High-speed jet-lunge strike usable via chord press OR mid-dodge/mid-attack cancel!
  triggerDashAttack(dashDir = null, aimDir = null, manualAim = false) {
    if (this.state === 'chained' || this.state === 'death' || this.state === 'skill') return false;
    if (this.isDead) this.isDead = false;
    this.queuedBasic = null;
    this._hideSplitClones();
    const ace = getAce(this.rig.getAceId());
    this.dodgeDir = -this.dodgeDir;
    this.dodgeStartPos.copy(this.homePos);
    this.prevDodgeEase = 0;

    // Direction of the lunging blitz dash
    if (aimDir && aimDir.lengthSq() > 0.0001) {
      this.aimDir = aimDir.clone().normalize();
      this.manualAim = !!manualAim;
    } else if (dashDir && dashDir.lengthSq() > 0.01) {
      this.aimDir = dashDir.clone().normalize();
      this.manualAim = false;
    } else {
      const toT = new THREE.Vector3().subVectors(this.targetPos, this.homePos);
      this.aimDir = toT.lengthSq() > 0.001 ? toT.normalize() : new THREE.Vector3(0, 0, -1);
      this.manualAim = false;
    }

    const dVec = (dashDir && dashDir.lengthSq() > 0.01) ? dashDir.clone() : this.aimDir.clone();
    dVec.setY(0);
    if (dVec.lengthSq() < 0.001) dVec.set(0, 0, -1);
    this.dodgeVec.copy(dVec.normalize());

    this._enterState('dash_attack', 0.56 / (ace.speedMult || 1.0), 0.08);
    this.sfx.playDash();
    this.onStatus?.(`${ace.name} · DASH SLASH!`, ace.id === 'zero' ? '#ff2244' : ace.primary);
    return true;
  }

  // DASH + FLY COMBO: Explosive diagonal ascending corkscrew jet-boost launch!
  triggerDashFly(dashDir = null) {
    if (this.state === 'chained' || this.state === 'death' || this.state === 'skill') return false;
    if (!this.isFlyingMode && !this.canStartFly()) return false;
    if (this.isDead) this.isDead = false;
    this.queuedBasic = null;
    this._hideSplitClones();
    const ace = getAce(this.rig.getAceId());
    this.isFlyingMode = true;
    this.gradualDropActive = false;
    this.dodgeDir = -this.dodgeDir;
    this.dodgeStartPos.copy(this.homePos);
    this.prevDodgeEase = 0;

    if (dashDir && dashDir.lengthSq() > 0.01) {
      this.dodgeVec.copy(dashDir).setY(0).normalize();
    } else {
      const toT = new THREE.Vector3().subVectors(this.targetPos, this.homePos);
      const d = Math.hypot(toT.x, toT.z) || 1;
      this.dodgeVec.set((-toT.z / d) * this.dodgeDir, 0, (toT.x / d) * this.dodgeDir);
    }

    this._enterState('dash_fly', 0.54 / (ace.speedMult || 1.0), 0.09);
    this.sfx.playDash();
    this.sfx.playTransform();
    this.onStatus?.(`${ace.name} · AERO BOOST!`, ace.jetFlameColor || '#00e5ff');
    return true;
  }

  triggerHitReact(heavy = false) {
    if (this.state === 'chained' || this.isInvulnerable() || this.state === 'death') return;
    this.queuedBasic = null;
    this._hideSplitClones();
    this._enterState('hit', heavy ? 0.48 : 0.28, 0.08);
  }

  triggerPushback(dirVec, dist = 5.2) {
    if (this.isInvulnerable() || this.state === 'death') return;
    this.queuedBasic = null;
    this._hideSplitClones();
    this.pushDir.copy(dirVec).normalize();
    this.pushDist = dist;
    this._enterState('pushback', 1.25, 0.09);
  }

  triggerChainRoot(dur = 2.5) {
    if (this.isInvulnerable() || this.state === 'death') return;
    this.queuedBasic = null;
    this._hideSplitClones();
    this._enterState('chained', dur, 0.12);
    this.vfx.spawnChainBind({ targetObj: this.rig.root, color: '#ffbb22', life: dur });
  }

  setLocomotion(mode) {
    if (this.state === 'chained') return;
    if (mode === 'fly' && !this.canStartFly()) {
      return false;
    }
    this._hideSplitClones();
    this.isFlyingMode = mode === 'fly';
    if (this.isFlyingMode) {
      this.gradualDropActive = false;
    }
    if (this.state === 'idle' || this.state === 'move' || this.state === 'fly' || this.state === 'death') {
      this._enterState(mode, 0, 0.22);
    }
    return true;
  }

  _applySmoothedPose(pose, dt, baseSpeed) {
    const r = this.rig;
    // During state cross-fade, gently ease into the target pose so limbs NEVER pop or snap!
    let speed = baseSpeed;
    if (this.transitionTimer > 0) {
      const tp = 1 - this.transitionTimer / this.transitionDur;
      speed = lerp(Math.min(11, baseSpeed * 0.55), baseSpeed, easeOutCubic(tp));
    }

    // Subtle weighted landing knee/hip cushion
    let hipDip = 0;
    let kneeDip = 0;
    if (this.landingDip > 0 && (this.state === 'idle' || this.state === 'move')) {
      const cushion = Math.sin(this.landingDip * Math.PI);
      hipDip = -cushion * 0.08;
      kneeDip = -cushion * 0.22;
    }

    r.hips.position.y = damp(r.hips.position.y, pose.hipsY + hipDip, speed, dt);
    r.hips.rotation.x = dampAngle(r.hips.rotation.x, pose.hips[0], speed, dt);
    r.hips.rotation.y = pose.spinY
      ? damp(r.hips.rotation.y, pose.hips[1], speed * 1.2, dt)
      : dampAngle(r.hips.rotation.y, pose.hips[1], speed, dt);
    r.hips.rotation.z = pose.spinZ
      ? damp(r.hips.rotation.z, pose.hips[2], speed * 1.2, dt)
      : dampAngle(r.hips.rotation.z, pose.hips[2], speed, dt);

    r.torso.rotation.x = dampAngle(r.torso.rotation.x, pose.torso[0], speed, dt);
    r.torso.rotation.y = dampAngle(r.torso.rotation.y, pose.torso[1], speed, dt);
    r.torso.rotation.z = dampAngle(r.torso.rotation.z, pose.torso[2], speed, dt);

    r.head.rotation.x = dampAngle(r.head.rotation.x, pose.head[0], speed, dt);
    r.head.rotation.y = dampAngle(r.head.rotation.y, pose.head[1], speed, dt);
    r.head.rotation.z = dampAngle(r.head.rotation.z, pose.head[2], speed, dt);

    r.leftArm.shoulder.rotation.x = dampAngle(r.leftArm.shoulder.rotation.x, pose.lShoulder[0], speed, dt);
    r.leftArm.shoulder.rotation.y = dampAngle(r.leftArm.shoulder.rotation.y, pose.lShoulder[1], speed, dt);
    r.leftArm.shoulder.rotation.z = dampAngle(r.leftArm.shoulder.rotation.z, pose.lShoulder[2], speed, dt);
    r.leftArm.elbow.rotation.x = damp(r.leftArm.elbow.rotation.x, pose.lElbowX, speed, dt);

    r.rightArm.shoulder.rotation.x = dampAngle(r.rightArm.shoulder.rotation.x, pose.rShoulder[0], speed, dt);
    r.rightArm.shoulder.rotation.y = dampAngle(r.rightArm.shoulder.rotation.y, pose.rShoulder[1], speed, dt);
    r.rightArm.shoulder.rotation.z = dampAngle(r.rightArm.shoulder.rotation.z, pose.rShoulder[2], speed, dt);
    r.rightArm.elbow.rotation.x = damp(r.rightArm.elbow.rotation.x, pose.rElbowX, speed, dt);

    r.leftLeg.hip.rotation.x = dampAngle(r.leftLeg.hip.rotation.x, pose.lHipX - kneeDip * 0.4, speed, dt);
    r.leftLeg.knee.rotation.x = damp(r.leftLeg.knee.rotation.x, pose.lKneeX + kneeDip, speed, dt);
    r.rightLeg.hip.rotation.x = dampAngle(r.rightLeg.hip.rotation.x, pose.rHipX - kneeDip * 0.4, speed, dt);
    r.rightLeg.knee.rotation.x = damp(r.rightLeg.knee.rotation.x, pose.rKneeX + kneeDip, speed, dt);

    // Kaina's 4 articulated giant mechanical arms (2 upper + 2 lower) smoothed with identical fluency!
    const kGear = r.formGear.kaina;
    if (kGear?.mechArmL && kGear?.mechArmR) {
      const mSpeed = speed * 0.9;
      const applyMech = (arm, m) => {
        if (!arm) return;
        arm.basePivot.rotation.x = dampAngle(arm.basePivot.rotation.x, m[0], mSpeed, dt);
        arm.basePivot.rotation.y = dampAngle(arm.basePivot.rotation.y, m[1], mSpeed, dt);
        arm.basePivot.rotation.z = dampAngle(arm.basePivot.rotation.z, m[2], mSpeed, dt);
        arm.elbowPivot.rotation.x = dampAngle(arm.elbowPivot.rotation.x, m[3], mSpeed, dt);
        arm.elbowPivot.rotation.y = dampAngle(arm.elbowPivot.rotation.y, m[4], mSpeed, dt);
        arm.elbowPivot.rotation.z = dampAngle(arm.elbowPivot.rotation.z, m[5], mSpeed, dt);
        arm.fist.position.z = damp(arm.fist.position.z, m[6], mSpeed, dt);
      };
      applyMech(kGear.mechArmL, pose.mechL);
      applyMech(kGear.mechArmR, pose.mechR);
      // Lower hip-mounted mechanical arms follow with a staggered heavy industrial swing!
      const lowL = pose.mechLowerL || [
        pose.mechL[0] * 0.85 - 0.08,
        pose.mechL[1] * 0.9 + 0.08,
        pose.mechL[2] * 0.8 - 0.06,
        pose.mechL[3] * 0.85 + 0.08,
        pose.mechL[4] * 0.85,
        pose.mechL[5],
        pose.mechL[6] + 0.06
      ];
      const lowR = pose.mechLowerR || [
        pose.mechR[0] * 0.85 - 0.08,
        pose.mechR[1] * 0.9 - 0.08,
        pose.mechR[2] * 0.8 + 0.06,
        pose.mechR[3] * 0.85 + 0.08,
        pose.mechR[4] * 0.85,
        pose.mechR[5],
        pose.mechR[6] + 0.06
      ];
      applyMech(kGear.mechArmLowerL, lowL);
      applyMech(kGear.mechArmLowerR, lowR);
    }
  }

  _animateFunnelsAndWings(dt, flare = 0) {
    const ace = getAce(this.rig.getAceId());
    const spd = ace.speedMult || 1.0;
    const gear = this.rig.formGear[ace.id];
    if (!gear) return;

    const targetPower = this.state === 'death' ? Math.max(0.05, 1 - easeOutCubic(Math.min(1, this.stateTime / 1.4))) : 1.0;
    this.wingPower = damp(this.wingPower, targetPower, 6, dt);

    // Smoothly dim armor emissive & glow on death, restore smoothly when alive
    const isZero = ace.id === 'zero';
    const basePrimEmissive = isZero ? 0.08 : 0.26;
    const baseSecEmissive = isZero ? 0.04 : 0.30;
    this.rig.mats.primary.emissiveIntensity = basePrimEmissive * this.wingPower;
    this.rig.mats.secondary.emissiveIntensity = baseSecEmissive * this.wingPower;
    this.rig.mats.glow.opacity = 0.2 + 0.74 * this.wingPower;

    if (gear.wL && gear.wR) {
      const droop = (1 - this.wingPower) * 0.65;
      const flap = Math.sin(this.time * (this.isFlyingMode ? 7.5 : 3.2) * spd) * (0.1 + flare * 0.22) * this.wingPower;
      gear.wL.rotation.y = damp(gear.wL.rotation.y, (0.15 + flare * 0.42 + flap) * this.wingPower, 9, dt);
      gear.wR.rotation.y = damp(gear.wR.rotation.y, -(0.15 + flare * 0.42 + flap) * this.wingPower, 9, dt);
      gear.wL.rotation.z = damp(gear.wL.rotation.z, droop, 7, dt);
      gear.wR.rotation.z = damp(gear.wR.rotation.z, -droop, 7, dt);
    }

    // Shizuku X-002 Massive Twin Aegis Shield-Wings + 3 Floating Cyan Hex Emitters!
    if (gear.shieldWingL && gear.shieldWingR) {
      const inFortress = this.state === 'skill' || (this.state === 'basic' && this.comboStep === 2);
      const droop = (1 - this.wingPower) * 0.75;
      const breath = Math.sin(this.time * 2.8) * 0.06 * this.wingPower;
      // Swing massive shield-wings FORWARD around her flanks during Skill/Finisher!
      const swingYaw = inFortress ? -0.68 : (0.12 + flare * 0.25 + breath);
      gear.shieldWingL.rotation.y = damp(gear.shieldWingL.rotation.y, swingYaw * this.wingPower, 8, dt);
      gear.shieldWingR.rotation.y = damp(gear.shieldWingR.rotation.y, -swingYaw * this.wingPower, 8, dt);
      gear.shieldWingL.rotation.z = damp(gear.shieldWingL.rotation.z, droop, 7, dt);
      gear.shieldWingR.rotation.z = damp(gear.shieldWingR.rotation.z, -droop, 7, dt);
    }
    if (gear.hexBits && gear.hexBits.length > 0) {
      gear.hexBits.forEach((bit, idx) => {
        const b = bit.userData.base;
        const orbit = this.time * 3.4 + idx * 2.1;
        const spread = 1 + flare * 0.45;
        bit.position.x = damp(bit.position.x, b.x * spread + Math.cos(orbit) * 0.05, 10, dt);
        bit.position.y = damp(bit.position.y, b.y + Math.sin(orbit) * 0.06, 10, dt);
        bit.position.z = damp(bit.position.z, b.z - flare * 0.14, 10, dt);
        bit.rotation.z += dt * 2.6;
      });
    }

    if (gear.funnels && gear.funnels.length > 0) {
      gear.funnels.forEach((f, idx) => {
        const base = f.userData.base;
        const bob = Math.sin(this.time * 3.5 + idx * 1.1) * 0.08 * this.wingPower;
        const spread = 1 + flare * 0.55 + (1 - this.wingPower) * 0.4;
        const dropY = -(1 - this.wingPower) * 0.55;
        f.position.x = damp(f.position.x, base.x * spread, 8, dt);
        f.position.y = damp(f.position.y, base.y + bob + flare * 0.2 + dropY, 8, dt);
        f.position.z = damp(f.position.z, base.z - flare * 0.22 + (1 - this.wingPower) * 0.2, 8, dt);
      });
    }

    if (gear.halo) {
      gear.halo.rotation.z += dt * (1.2 + flare * 4.5) * this.wingPower;
      gear.halo.scale.setScalar(0.85 + 0.15 * this.wingPower + flare * 0.35);
    }

    if (this.rig.shizukuBlueCircle?.visible) {
      this.rig.shizukuBlueCircle.rotation.y += dt * 1.15;
      const pulse = 1 + Math.sin(this.time * 3.8) * 0.035;
      this.rig.shizukuBlueCircle.scale.set(pulse, 1, pulse);
      // Picture 1: Gentle hovering & shimmering of all 8 beveled crystal hex shield plates!
      if (this.rig.shizukuShieldPlates) {
        this.rig.shizukuShieldPlates.forEach((plate) => {
          const ud = plate.userData;
          plate.position.y = ud.baseY + Math.sin(this.time * 3.2 + ud.phase) * 0.08;
        });
      }
    }
    if (this.rig.kagariChargeShield?.visible) {
      this.rig.kagariChargeShield.rotation.y += dt * 3.8;
      const kp = 1 + Math.sin(this.time * 10) * 0.05;
      this.rig.kagariChargeShield.scale.setScalar(kp);
    }
    if (this.rig.overdriveAura?.visible) {
      this.rig.overdriveAura.rotation.y -= dt * 3.8;
      const pulse = 1 + Math.sin(this.time * 7.5) * 0.08;
      this.rig.overdriveAura.scale.set(pulse, 1, pulse);
    }
  }

  // Launch traveling 3D Electromagnetic Cannon projectile (Shizuku 1st & 3rd attacks!)
  // Explodes with spawnSmallExplosion when hitting ground, obstacles, walls, max range, or target!
  _launchRailgunProjectile({
    start,
    dir,
    speed = 19.4,
    baseLp = 85,
    blastRadius = 2.48,
    maxRange = 20.5,
    heavy = false,
    radius = 0.28,
    color = '#38e8ff'
  }) {
    const lpDamage = Math.round(baseLp * this.attackMult);
    const damagePct = Math.round((lpDamage / 10) * 10) / 10;
    const velocity = dir.clone().normalize().multiplyScalar(speed);
    if (this.onSpawnProjectile) {
      this.onSpawnProjectile({
        start: start.clone(),
        velocity,
        speed,
        lpDamage,
        damagePct,
        baseDamagePct: baseLp / 10,
        blastRadius,
        maxRange,
        heavy,
        radius,
        color,
        aceId: this.rig.getAceId(),
        manualAim: this.manualAim
      });
      return;
    }
    // Built-in default projectile simulation (Studio & Headless): explodes on target, ground, or arena wall!
    let exploded = false;
    this.vfx.spawnRailgunProjectile({
      start,
      velocity,
      radius,
      color,
      coreColor: '#ffffff',
      maxLife: 1.5,
      onStep: (pos) => {
        if (exploded) return true;
        if (pos.y <= 0.16) {
          exploded = true;
          this.vfx.spawnSmallExplosion({ pos: pos.clone().setY(0.18), color, radius: blastRadius });
          this.sfx.playImpact(false);
          return true;
        }
        if (Math.hypot(pos.x, pos.z) >= this.arenaRadius || pos.distanceTo(start) >= maxRange) {
          exploded = true;
          this.vfx.spawnSmallExplosion({ pos: pos.clone(), color, radius: blastRadius });
          this.sfx.playImpact(false);
          return true;
        }
        const tMid = this.targetPos.clone().add(new THREE.Vector3(0, 1.2, 0));
        if (pos.distanceTo(tMid) <= (heavy ? 1.65 : 1.35)) {
          exploded = true;
          this.vfx.spawnSmallExplosion({ pos: pos.clone(), color, radius: blastRadius });
          this._hitTarget(baseLp, heavy, color, { pos: pos.clone(), directLp: true });
          return true;
        }
        return false;
      }
    });
  }

  _hitTarget(baseLpOrPct, heavy, fxColor, extra = {}) {
    if (this.clashBlocked && this.state !== 'skill') return;
    const directLp = extra.directLp !== false;
    const lpDamage = directLp
      ? Math.round(baseLpOrPct * this.attackMult)
      : Math.round(baseLpOrPct * this.attackMult * 10);
    const damagePct = Math.round((lpDamage / 10) * 10) / 10;
    const originPos = this.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0));
    const hitPos = this.targetPos.clone().add(new THREE.Vector3(0, 1.25, 0));
    const toDef3D = new THREE.Vector3().subVectors(hitPos, originPos);
    const dist = Math.hypot(toDef3D.x, toDef3D.z);
    const dir = this.aimDir
      ? this.aimDir.clone().normalize()
      : (toDef3D.lengthSq() > 0.0001 ? toDef3D.clone().normalize() : new THREE.Vector3(0, 0, -1));
    const payload = {
      lpDamage,
      damagePct,
      baseDamagePct: directLp ? baseLpOrPct / 10 : baseLpOrPct,
      heavy,
      pos: hitPos,
      originPos,
      aimDir: dir,
      manualAim: this.manualAim,
      dist,
      isSkill: this.state === 'skill',
      isDashAttack: this.state === 'dash_attack',
      aceId: this.rig.getAceId(),
      ...extra
    };
    const landed = this.onHitTarget ? this.onHitTarget(payload) !== false : true;
    if (!landed) return;
    this.sfx.playImpact(heavy);
    this.vfx.triggerShake(heavy ? 0.36 : 0.16, heavy ? 0.24 : 0.11);
    this.vfx.triggerHitStop(heavy ? 0.055 : 0.028);
    this.vfx.spawnSparks({ pos: hitPos, color: fxColor, count: heavy ? 24 : 12, speed: heavy ? 11.5 : 7.5 });
  }

  _poseCloneRunAndSlash(clone, phase, slashAngle = 0, dt = 1 / 60) {
    const sp = 18;
    const cyc = this.time * 16;
    const s = Math.sin(cyc);
    if (phase === 'jump') {
      clone.hips.position.y = damp(clone.hips.position.y, 1.04, sp, dt);
      clone.hips.rotation.x = damp(clone.hips.rotation.x, -0.1, sp, dt);
      clone.torso.rotation.x = damp(clone.torso.rotation.x, -0.08, sp, dt);
      clone.torso.rotation.y = damp(clone.torso.rotation.y, 0, sp, dt);
      clone.leftLeg.hip.rotation.x = damp(clone.leftLeg.hip.rotation.x, 0.45, sp, dt);
      clone.leftLeg.knee.rotation.x = damp(clone.leftLeg.knee.rotation.x, -1.05, sp, dt);
      clone.rightLeg.hip.rotation.x = damp(clone.rightLeg.hip.rotation.x, -0.25, sp, dt);
      clone.rightLeg.knee.rotation.x = damp(clone.rightLeg.knee.rotation.x, -0.55, sp, dt);
      clone.leftArm.shoulder.rotation.x = damp(clone.leftArm.shoulder.rotation.x, 1.3, sp, dt);
      clone.leftArm.shoulder.rotation.z = damp(clone.leftArm.shoulder.rotation.z, -0.55, sp, dt);
      clone.leftArm.elbow.rotation.x = damp(clone.leftArm.elbow.rotation.x, 0.45, sp, dt);
      clone.rightArm.shoulder.rotation.x = damp(clone.rightArm.shoulder.rotation.x, 1.9, sp, dt);
      clone.rightArm.shoulder.rotation.z = damp(clone.rightArm.shoulder.rotation.z, 0.35, sp, dt);
      clone.rightArm.elbow.rotation.x = damp(clone.rightArm.elbow.rotation.x, 0.3, sp, dt);
      return;
    }
    clone.hips.position.y = damp(clone.hips.position.y, 0.98 + Math.abs(Math.cos(cyc)) * 0.08, sp, dt);
    clone.hips.rotation.x = damp(clone.hips.rotation.x, -0.16, sp, dt);
    clone.torso.rotation.x = damp(clone.torso.rotation.x, -0.14, sp, dt);
    clone.torso.rotation.y = damp(clone.torso.rotation.y, slashAngle, sp, dt);
    clone.leftLeg.hip.rotation.x = damp(clone.leftLeg.hip.rotation.x, s * 0.8, sp, dt);
    clone.leftLeg.knee.rotation.x = damp(clone.leftLeg.knee.rotation.x, -Math.max(0, -s) * 1.0 - 0.1, sp, dt);
    clone.rightLeg.hip.rotation.x = damp(clone.rightLeg.hip.rotation.x, -s * 0.8, sp, dt);
    clone.rightLeg.knee.rotation.x = damp(clone.rightLeg.knee.rotation.x, -Math.max(0, s) * 1.0 - 0.1, sp, dt);
    clone.leftArm.shoulder.rotation.x = damp(clone.leftArm.shoulder.rotation.x, 0.5, sp, dt);
    clone.leftArm.shoulder.rotation.y = damp(clone.leftArm.shoulder.rotation.y, 0.2, sp, dt);
    clone.leftArm.shoulder.rotation.z = damp(clone.leftArm.shoulder.rotation.z, -0.35, sp, dt);
    clone.leftArm.elbow.rotation.x = damp(clone.leftArm.elbow.rotation.x, 0.85, sp, dt);
    if (phase === 'slash') {
      clone.rightArm.shoulder.rotation.x = damp(clone.rightArm.shoulder.rotation.x, 1.25, sp, dt);
      clone.rightArm.shoulder.rotation.y = damp(clone.rightArm.shoulder.rotation.y, slashAngle * 0.9, sp, dt);
      clone.rightArm.shoulder.rotation.z = damp(clone.rightArm.shoulder.rotation.z, 0.45, sp, dt);
      clone.rightArm.elbow.rotation.x = damp(clone.rightArm.elbow.rotation.x, 0.35, sp, dt);
    } else {
      clone.rightArm.shoulder.rotation.x = damp(clone.rightArm.shoulder.rotation.x, 0.42, sp, dt);
      clone.rightArm.shoulder.rotation.y = damp(clone.rightArm.shoulder.rotation.y, -0.15, sp, dt);
      clone.rightArm.shoulder.rotation.z = damp(clone.rightArm.shoulder.rotation.z, 0.32, sp, dt);
      clone.rightArm.elbow.rotation.x = damp(clone.rightArm.elbow.rotation.x, 0.72, sp, dt);
    }
  }

  // Compute unique dramatic Death Pose for each of the 5 Link Monsters
  _computeDeathPose(pose, targetRootPos, aceId, t, dur, fwdX, fwdZ) {
    const p = Math.min(1, t / dur);

    if (aceId === 'kagari') {
      // KAGARI: Stagger clutching chest -> drop onto right knee planting katana -> ember burst -> slump forward
      if (t < 0.65) {
        const k = easeOutCubic(t / 0.65);
        targetRootPos.x -= fwdX * k * 0.75;
        targetRootPos.z -= fwdZ * k * 0.75;
        pose.hipsY = lerp(1.0, 0.86, k);
        pose.hips = [0.28 * k, -0.2 * k, 0.1 * k];
        pose.torso = [0.24 * k, -0.25 * k, 0];
        pose.head = [0.2 * k, 0.15 * k, 0];
        pose.lShoulder = [0.85, 0.55, 0.18];
        pose.lElbowX = 1.25;
        pose.rShoulder = [0.25, -0.2, 0.65];
        pose.rElbowX = 0.4;
        pose.lHipX = 0.25 * k;
        pose.lKneeX = -0.55 * k;
        pose.rHipX = -0.2 * k;
        pose.rKneeX = -0.35 * k;
      } else {
        this._fireOnce('death_fx', () => {
          this.vfx.spawnDeathBurst({ pos: this.rig.root.position.clone(), aceId: 'kagari' });
        });
        const k = easeInOut(Math.min(1, (t - 0.65) / 1.1));
        targetRootPos.x -= fwdX * 0.75;
        targetRootPos.z -= fwdZ * 0.75;
        pose.hipsY = lerp(0.86, 0.44, k);
        pose.hips = [lerp(0.28, -0.35, k), -0.18, lerp(0.1, 0.08, k)];
        pose.torso = [lerp(0.24, -0.52, k), -0.1, 0];
        pose.head = [-0.42 * k, 0.12, -0.15 * k];
        // Plant katana downward for support while bowing on one knee
        pose.rShoulder = [0.95, -0.15, 0.25];
        pose.rElbowX = 0.25;
        pose.lShoulder = [0.75, 0.4, 0.1];
        pose.lElbowX = 1.05;
        pose.lHipX = 1.15 * k;
        pose.lKneeX = -1.65 * k;
        pose.rHipX = -0.35 * k;
        pose.rKneeX = -1.75 * k;
      }
      return;
    }

    if (aceId === 'shizuku') {
      // SHIZUKU: Brief floating cryo-shatter recoil -> funnels droop -> gentle graceful collapse onto side
      if (t < 0.7) {
        const k = easeOutCubic(t / 0.7);
        targetRootPos.y += Math.sin(k * Math.PI * 0.75) * 0.65;
        targetRootPos.x -= fwdX * k * 0.6;
        targetRootPos.z -= fwdZ * k * 0.6;
        pose.hipsY = 1.0;
        pose.hips = [0.35 * k, 0.15 * k, -0.18 * k];
        pose.torso = [0.3 * k, 0, -0.12 * k];
        pose.head = [0.28 * k, 0, 0.15 * k];
        pose.lShoulder = [0.55, 0.1, -0.85 * k];
        pose.lElbowX = 0.45;
        pose.rShoulder = [0.45, -0.1, 0.85 * k];
        pose.rElbowX = 0.4;
        pose.lHipX = -0.15 * k;
        pose.lKneeX = -0.65 * k;
        pose.rHipX = 0.2 * k;
        pose.rKneeX = -0.45 * k;
        if (t > 0.35) this._fireOnce('death_fx', () => {
          this.vfx.spawnDeathBurst({ pos: this.rig.root.position.clone(), aceId: 'shizuku' });
        });
      } else {
        const k = easeInOut(Math.min(1, (t - 0.7) / 1.15));
        targetRootPos.x -= fwdX * 0.6;
        targetRootPos.z -= fwdZ * 0.6;
        pose.hipsY = lerp(1.0, 0.32, k);
        pose.hips = [lerp(0.35, 0.65, k), 0.25, lerp(-0.18, -1.12, k)];
        pose.torso = [lerp(0.3, -0.22, k), 0.15, -0.22 * k];
        pose.head = [-0.25 * k, -0.15, 0.22 * k];
        pose.lShoulder = [0.4, 0.2, -0.35];
        pose.lElbowX = 0.65;
        pose.rShoulder = [0.55, -0.1, 0.45];
        pose.rElbowX = 0.5;
        pose.lHipX = 0.55 * k;
        pose.lKneeX = -1.25 * k;
        pose.rHipX = 0.3 * k;
        pose.rKneeX = -0.95 * k;
      }
      return;
    }

    if (aceId === 'hayate') {
      // HAYATE: Quick ninja back-spin -> low one-knee drop -> emerald smoke poof dissolve -> bow down
      if (t < 0.55) {
        const k = easeOutCubic(t / 0.55);
        targetRootPos.x -= fwdX * k * 1.15;
        targetRootPos.z -= fwdZ * k * 1.15;
        targetRootPos.y += Math.sin(k * Math.PI) * 0.55;
        pose.hipsY = lerp(1.0, 0.78, k);
        pose.hips = [0.22 * k, k * Math.PI * 0.65, -0.15 * k];
        pose.torso = [-0.15 * k, 0, 0];
        pose.lShoulder = [0.4, 0, -0.95];
        pose.rShoulder = [0.4, 0, 0.95];
        pose.lKneeX = -0.75 * k;
        pose.rKneeX = -0.75 * k;
      } else {
        this._fireOnce('death_fx', () => {
          this.vfx.spawnDeathBurst({ pos: this.rig.root.position.clone(), aceId: 'hayate' });
        });
        const k = easeInOut(Math.min(1, (t - 0.55) / 1.05));
        targetRootPos.x -= fwdX * 1.15;
        targetRootPos.z -= fwdZ * 1.15;
        pose.hipsY = lerp(0.78, 0.38, k);
        pose.hips = [-0.45 * k, lerp(Math.PI * 0.65, 0.35, k), 0.12 * k];
        pose.torso = [-0.62 * k, 0, 0];
        pose.head = [-0.4 * k, 0, -0.15 * k];
        pose.lShoulder = [0.5, 0.3, -0.45];
        pose.lElbowX = 0.55;
        pose.rShoulder = [0.5, -0.3, 0.45];
        pose.rElbowX = 0.55;
        pose.lHipX = 1.25 * k;
        pose.lKneeX = -1.8 * k;
        pose.rHipX = -0.25 * k;
        pose.rKneeX = -1.65 * k;
      }
      return;
    }

    if (aceId === 'kaina') {
      // KAINA: Heavy stagger -> GIANT MECHANICAL ARMS CRASH DOWN FIRST -> drops to knees & slumps forward!
      if (t < 0.68) {
        const k = easeOutCubic(t / 0.68);
        targetRootPos.x -= fwdX * k * 0.55;
        targetRootPos.z -= fwdZ * k * 0.55;
        pose.hipsY = lerp(1.0, 0.88, k);
        pose.hips = [0.24 * k, 0, 0];
        pose.torso = [0.22 * k, 0, 0];
        pose.lShoulder = [0.5, 0.15, -0.55];
        pose.lElbowX = 0.7;
        pose.rShoulder = [0.5, -0.15, 0.55];
        pose.rElbowX = 0.7;
        // Mech arms flail upward slightly before losing hydraulic power
        pose.mechL = [0.45 * k, 0.25, -0.35, -0.3, 0, 0, -0.85];
        pose.mechR = [0.45 * k, -0.25, 0.35, -0.3, 0, 0, -0.85];
      } else {
        const k = easeInOut(Math.min(1, (t - 0.68) / 1.15));
        const crash = easeOutCubic(Math.min(1, (t - 0.68) / 0.45));
        if (t > 0.92) this._fireOnce('death_fx', () => {
          this.sfx.playImpact(true);
          this.vfx.triggerShake(0.32, 0.22);
          this.vfx.spawnDeathBurst({ pos: this.rig.root.position.clone(), aceId: 'kaina' });
        });
        targetRootPos.x -= fwdX * 0.55;
        targetRootPos.z -= fwdZ * 0.55;
        pose.hipsY = lerp(0.88, 0.46, k);
        pose.hips = [lerp(0.24, -0.32, k), 0, 0];
        pose.torso = [lerp(0.22, -0.58, k), 0, 0];
        pose.head = [-0.45 * k, 0, 0.12 * k];
        pose.lShoulder = [0.95, 0.2, -0.15];
        pose.lElbowX = 0.35;
        pose.rShoulder = [0.95, -0.2, 0.15];
        pose.rElbowX = 0.35;
        pose.lHipX = 0.85 * k;
        pose.lKneeX = -1.75 * k;
        pose.rHipX = 0.85 * k;
        pose.rKneeX = -1.75 * k;
        // Both giant mechanical arms crash heavily down to the floor!
        pose.mechL = [lerp(0.45, -0.95, crash), 0.15, -0.25, 0.45 * crash, 0, 0, -1.25];
        pose.mechR = [lerp(0.45, -0.95, crash), -0.15, 0.25, 0.45 * crash, 0, 0, -1.25];
      }
      return;
    }

    // =ZERO: Link-2 white & crimson radiant desync -> brief sky float -> peaceful backward fall onto deck!
    if (t < 0.78) {
      const k = easeOutCubic(t / 0.78);
      targetRootPos.y += Math.sin(k * Math.PI * 0.85) * 0.62;
      targetRootPos.x -= fwdX * k * 0.5;
      targetRootPos.z -= fwdZ * k * 0.5;
      pose.hipsY = 1.02;
      pose.hips = [0.3 * k, 0, 0];
      pose.torso = [0.28 * k, 0, 0];
      pose.head = [0.35 * k, 0, 0];
      pose.lShoulder = [0.45, 0, -1.05 * k];
      pose.lElbowX = 0.35;
      pose.rShoulder = [0.45, 0, 1.05 * k];
      pose.rElbowX = 0.35;
      pose.lHipX = -0.15 * k;
      pose.lKneeX = -0.55 * k;
      pose.rHipX = 0.1 * k;
      pose.rKneeX = -0.35 * k;
      if (t > 0.42) this._fireOnce('death_fx', () => {
        this.vfx.spawnDeathBurst({ pos: this.rig.root.position.clone(), aceId: 'zero' });
      });
    } else {
      const k = easeInOut(Math.min(1, (t - 0.78) / 1.25));
      targetRootPos.x -= fwdX * (0.5 + 0.5 * k);
      targetRootPos.z -= fwdZ * (0.5 + 0.5 * k);
      pose.hipsY = lerp(1.02, 0.26, k);
      // Graceful backward collapse resting on the stage with crimson sword at side
      pose.hips = [lerp(0.3, 1.38, k), 0.12 * k, 0.14 * k];
      pose.torso = [lerp(0.28, 0.12, k), 0, 0];
      pose.head = [-0.22 * k, 0.2 * k, 0.18 * k];
      pose.lShoulder = [0.25, 0, -0.75];
      pose.lElbowX = 0.35;
      pose.rShoulder = [0.22, -0.1, 0.68];
      pose.rElbowX = 0.3;
      pose.lHipX = -0.1 * k;
      pose.lKneeX = -0.32 * k;
      pose.rHipX = 0.08 * k;
      pose.rKneeX = -0.25 * k;
    }
  }

  update(dt) {
    this.time += dt;
    if (this.comboResetTimer > 0) this.comboResetTimer = Math.max(0, this.comboResetTimer - dt);
    if (this.transitionTimer > 0) this.transitionTimer = Math.max(0, this.transitionTimer - dt);
    if (this.landingDip > 0) this.landingDip = Math.max(0, this.landingDip - dt * 6.5);

    const r = this.rig;
    const ace = getAce(r.getAceId());
    const spd = ace.speedMult || 1.0;

    // =========================================================================
    // 5-SECOND FLIGHT FUEL SYSTEM (5s max -> gradual drop -> 5s full recharge)
    // Partial fuel works anytime (e.g. wait 2s -> fly for 2s!)
    // =========================================================================
    if (!this.isDead) {
      if (this.isFlyingMode) {
        this.flyFuel = Math.max(0, this.flyFuel - dt);
        if (this.flyFuel <= 0) {
          this.isFlyingMode = false;
          this.gradualDropActive = true;
          if (this.state === 'fly') {
            this._enterState('idle', 0, 0.24);
          }
          this.onStatus?.('FLIGHT FUEL EMPTY · DESCENDING', '#ffbb22');
        }
      } else {
        this.flyFuel = Math.min(this.maxFlyFuel, this.flyFuel + dt);
      }
    }
    const desiredAlt = this.isFlyingMode ? this.flyAltitude : 0;
    const altSpeed = this.isFlyingMode ? 4.8 : (this.gradualDropActive ? 1.75 : 3.2);
    this.curAltitude = damp(this.curAltitude, desiredAlt, altSpeed, dt);
    if (this.curAltitude < 0.06 && !this.isFlyingMode) {
      this.curAltitude = 0;
      this.gradualDropActive = false;
    }

    // Full 3D direction toward target (or explicit 3D aimed direction during basic/skill!)
    const flyY = this.curAltitude;
    const selfMid = new THREE.Vector3(this.homePos.x, this.homePos.y + flyY + 1.25, this.homePos.z);
    const targetMid = new THREE.Vector3(this.targetPos.x, this.targetPos.y + 1.25, this.targetPos.z);
    const toTarget3D = new THREE.Vector3().subVectors(targetMid, selfMid);
    const flatDist = Math.hypot(toTarget3D.x, toTarget3D.z) || 1;
    const useAim = (this.state === 'basic' || this.state === 'skill') && this.aimDir !== null;
    const aim3D = useAim
      ? this.aimDir.clone().normalize()
      : (toTarget3D.lengthSq() > 0.0001 ? toTarget3D.clone().normalize() : new THREE.Vector3(0, 0, -1));
    const hLen = Math.hypot(aim3D.x, aim3D.z);
    const fwdX = hLen > 0.001 ? aim3D.x / hLen : toTarget3D.x / flatDist;
    const fwdZ = hLen > 0.001 ? aim3D.z / hLen : toTarget3D.z / flatDist;
    const aimPitch = Math.asin(Math.max(-0.82, Math.min(0.82, aim3D.y)));
    const rightX = -fwdZ;
    const rightZ = fwdX;
    const faceYaw = Math.atan2(-fwdX, -fwdZ);

    const pose = makeNeutralPose();
    let targetRootPos = this.homePos.clone();
    targetRootPos.y = this.homePos.y + flyY;
    let targetRootYaw = (this.arenaMode && (this.state === 'move' || this.state === 'fly') && this.freeMoveYaw !== null)
      ? this.freeMoveYaw
      : faceYaw;
    let wingFlare = this.isFlyingMode ? 0.45 : (flyY > 0.25 ? 0.25 : 0);
    let poseBlendSpeed = 14;
    let posBlendSpeed = 12;

    if (!(this.state === 'skill' && ace.id === 'zero') && r.invulnAura) {
      r.invulnAura.visible = false;
    }
    if (!this.isKagariCharging() && r.kagariChargeShield) {
      r.kagariChargeShield.visible = false;
    }
    if (!(this.state === 'skill' && ace.id === 'kagari') && r.formGear.kagari) {
      if (r.formGear.kagari.afterburnersFan) r.formGear.kagari.afterburnersFan.visible = false;
      if (r.formGear.kagari.lanceGlow) r.formGear.kagari.lanceGlow.visible = false;
    }
    if (!(this.state === 'skill' && ace.id === 'hayate') && r.formGear.hayate) {
      if (r.formGear.hayate.vectorCannon) r.formGear.hayate.vectorCannon.visible = false;
      if (r.formGear.hayate.x004Ring) r.formGear.hayate.x004Ring.visible = false;
      if (ace.id === 'hayate') r.formGear.hayate.weapons.forEach((w) => { w.visible = true; });
    }

    const showHeels = this.state !== 'death' && (this.isFlyingMode || flyY > 0.35 || this.state === 'dodge' || this.state === 'dash_attack' || this.state === 'dash_fly' || (this.state === 'skill' && !this.isKagariCharging()));
    r.leftLeg.heelGlow.visible = showHeels;
    r.rightLeg.heelGlow.visible = showHeels;

    // Colored Back Jet Fuel Thruster Flames (Kagari Orange, Shizuku Light Blue, Hayate Light Green, Kaina Light Yellow, =Zero Light White!)
    const showBackJets = this.state !== 'death' && r.root.visible && (this.isFlyingMode || flyY > 0.35 || this.state === 'dash_attack' || this.state === 'dash_fly');
    if (r.jetFlames) {
      r.jetFlames.visible = showBackJets;
      if (showBackJets && r.jetCones) {
        const thrustBase = (this.state === 'dash_fly' || this.state === 'dash_attack')
          ? 1.45
          : (this.isFlyingMode ? 1.05 : Math.max(0.32, Math.min(0.85, flyY / Math.max(1, this.flyAltitude))));
        r.jetCones.forEach((jc, idx) => {
          const flick = 0.84 + Math.sin(this.time * 42 + idx * 2.3) * 0.22 + Math.cos(this.time * 68 + idx) * 0.1;
          const lenScale = thrustBase * flick * (this.state === 'dodge' || this.state === 'dash_fly' ? 1.45 : (this.state === 'dash_attack' ? 1.32 : 1.0));
          const widScale = 0.88 + Math.sin(this.time * 34 + idx * 1.7) * 0.16;
          jc.outerFlame.scale.set(widScale, lenScale, widScale);
          jc.coreFlame.scale.set(widScale * 0.92, lenScale * 0.95, widScale * 0.92);
          jc.ring.scale.setScalar(0.92 + Math.sin(this.time * 30 + idx) * 0.14);
        });
        if (r.jetOuterMat) r.jetOuterMat.opacity = this.isFlyingMode ? 0.9 : 0.58;
        this.jetPuffTimer -= dt;
        if (this.jetPuffTimer <= 0) {
          this.jetPuffTimer = this.isFlyingMode ? 0.055 : 0.11;
          const backDirX = Math.sin(r.root.rotation.y);
          const backDirZ = Math.cos(r.root.rotation.y);
          const sideX = Math.cos(r.root.rotation.y);
          const sideZ = -Math.sin(r.root.rotation.y);
          [-0.22, 0.22].forEach((sx) => {
            const puffPos = new THREE.Vector3(
              r.root.position.x + backDirX * 0.44 + sideX * sx,
              r.root.position.y + 1.24,
              r.root.position.z + backDirZ * 0.44 + sideZ * sx
            );
            const puffVel = new THREE.Vector3(
              backDirX * 2.4 + (Math.random() - 0.5) * 0.6,
              -2.6 - Math.random() * 1.0,
              backDirZ * 2.4 + (Math.random() - 0.5) * 0.6
            );
            this.vfx.spawnJetExhaustPuff({
              pos: puffPos,
              vel: puffVel,
              color: ace.jetFlameColor || ace.primary,
              coreColor: ace.jetCoreColor || '#ffffff',
              size: this.isFlyingMode ? 0.16 : 0.11,
              life: 0.24
            });
          });
        }
      }
    }

    if (this.state === 'idle') {
      poseBlendSpeed = 11;
      const breath = Math.sin(this.time * 2.6);
      pose.hipsY = 1.0 + breath * 0.025;
      pose.torso = [-0.04, 0, 0];

      if (ace.id === 'kagari' || ace.id === 'zero') {
        pose.rShoulder = [0.36, -0.18, 0.3];
        pose.rElbowX = 0.65;
        pose.lShoulder = [0.28, 0.22, -0.26];
        pose.lElbowX = 0.55;
      } else if (ace.id === 'kaina') {
        pose.lShoulder = [0.62, 0.25, -0.22];
        pose.lElbowX = 0.95;
        pose.rShoulder = [0.62, -0.25, 0.22];
        pose.rElbowX = 0.95;
        const hoverMech = Math.sin(this.time * 2.8) * 0.08;
        pose.mechL = [0.1 + hoverMech, 0.18, -0.12, -0.15, 0.12, 0, -0.92];
        pose.mechR = [0.1 - hoverMech, -0.18, 0.12, -0.15, -0.12, 0, -0.92];
      } else if (ace.id === 'shizuku') {
        // Picture 1 Iconic Pose: Giant Right Mecha Aegis Palm open forward-right + Left Tactical Plasma Blaster poised!
        pose.torso = [-0.06, -0.14, 0];
        pose.rShoulder = [0.82, -0.25, 0.42];
        pose.rElbowX = 0.62;
        pose.lShoulder = [0.68, 0.35, -0.22];
        pose.lElbowX = 0.78;
      } else if (ace.id === 'hayate') {
        pose.torso = [-0.14, 0, 0];
        pose.lShoulder = [0.45, 0.2, -0.32];
        pose.lElbowX = 0.72;
        pose.rShoulder = [0.45, -0.2, 0.32];
        pose.rElbowX = 0.72;
      }
      // Graceful floating-descent posture while gradually dropping down after fuel empties!
      if (flyY > 0.35) {
        pose.lHipX = -0.18;
        pose.lKneeX = -0.52;
        pose.rHipX = -0.05;
        pose.rKneeX = -0.28;
      }
    } else if (this.state === 'move') {
      poseBlendSpeed = 14;
      this.runPhase += dt * 12.2 * spd; // +20% faster energetic sprint stride!
      const s = Math.sin(this.runPhase);
      const os = Math.sin(this.runPhase + Math.PI);

      pose.hipsY = 0.96 + Math.abs(Math.cos(this.runPhase)) * 0.095;
      pose.hips = [-0.12, 0, s * 0.045];
      pose.torso = [-0.10, -s * 0.14, 0];
      pose.head = [0.14, 0, 0];

      pose.lHipX = s * 0.78;
      pose.lKneeX = -Math.max(0, -s) * 1.05 - 0.12;
      pose.rHipX = os * 0.78;
      pose.rKneeX = -Math.max(0, -os) * 1.05 - 0.12;

      if (ace.id === 'kaina') {
        pose.lShoulder = [os * 0.6 + 0.35, 0.12, -0.24];
        pose.lElbowX = 1.05;
        pose.rShoulder = [s * 0.6 + 0.35, -0.12, 0.24];
        pose.rElbowX = 1.05;
        pose.mechL = [0.18 + os * 0.18, 0.15, -0.15, -0.12, 0, 0, -0.92];
        pose.mechR = [0.18 + s * 0.18, -0.15, 0.15, -0.12, 0, 0, -0.92];
      } else if (ace.id === 'hayate') {
        pose.torso = [-0.22, -s * 0.14, 0];
        pose.lShoulder = [0.32 + os * 0.25, 0.15, -0.45];
        pose.lElbowX = 0.65;
        pose.rShoulder = [0.32 + s * 0.25, -0.15, 0.45];
        pose.rElbowX = 0.65;
      } else {
        pose.lShoulder = [os * 0.62 + 0.25, 0.12, -0.24];
        pose.lElbowX = 0.95;
        pose.rShoulder = [0.34 + s * 0.22, -0.16, 0.34];
        pose.rElbowX = 0.72;
      }
      wingFlare = 0.3 * spd;
    } else if (this.state === 'fly') {
      poseBlendSpeed = 10;
      posBlendSpeed = 9;
      const hover = Math.sin(this.time * 3.4 * spd);
      targetRootPos.y = this.homePos.y + flyY + hover * 0.32;
      pose.hipsY = 1.02;
      pose.hips = [-0.14, 0, Math.sin(this.time * 1.7 * spd) * 0.1];
      pose.torso = [-0.1, 0, 0];
      pose.head = [0.16, 0, 0];
      pose.lHipX = -0.24;
      pose.lKneeX = -0.72;
      pose.rHipX = -0.05;
      pose.rKneeX = -0.35;
      pose.lShoulder = [0.35, 0.15, -0.42];
      pose.lElbowX = 0.55;
      pose.rShoulder = [0.42, -0.15, 0.38];
      pose.rElbowX = 0.6;
      if (ace.id === 'kaina') {
        pose.mechL = [0.25, 0.15, -0.15, -0.15, 0, 0, -0.92];
        pose.mechR = [0.25, -0.15, 0.15, -0.15, 0, 0, -0.92];
      }
      wingFlare = 0.75 * spd;
    } else if (this.state === 'dodge') {
      poseBlendSpeed = 20;
      posBlendSpeed = 22;
      this.stateTime += dt;
      const p = Math.min(1, this.stateTime / this.stateDur);
      const arc = Math.sin(p * Math.PI);
      if (this.arenaMode) {
        // Increased dodge distance (8.8m * speedMult) with incremental delta steps so obstacles slide cleanly!
        const curEase = easeOutCubic(p);
        const deltaDist = (curEase - this.prevDodgeEase) * (8.8 * spd);
        this.prevDodgeEase = curEase;
        this.setHomePos(this.homePos.x + this.dodgeVec.x * deltaDist, this.homePos.z + this.dodgeVec.z * deltaDist);
        targetRootPos.x = this.homePos.x;
        targetRootPos.z = this.homePos.z;
      } else {
        const dashDist = arc * (4.4 * spd) * this.dodgeDir;
        targetRootPos.x += rightX * dashDist;
        targetRootPos.z += rightZ * dashDist;
      }
      targetRootPos.y = this.homePos.y + flyY + arc * 0.9;

      pose.hips = [-0.2, 0, -this.dodgeDir * easeOutCubic(p) * Math.PI * 2];
      pose.spinZ = true;
      pose.rShoulder = [0.45, 0, 0.45];
      pose.rElbowX = 0.65;
      pose.lShoulder = [0.45, 0, -0.45];
      pose.lElbowX = 0.65;
      wingFlare = 1.0;

      if (p > 0.12) this._fireOnce('dg1', () => this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: ace.id === 'zero' ? '#ff1a35' : ace.primary }));
      if (p > 0.36) this._fireOnce('dg2', () => this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: ace.id === 'zero' ? '#ffffff' : ace.secondary }));
      if (p > 0.62) this._fireOnce('dg3', () => this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: ace.id === 'zero' ? '#ff1a35' : ace.primary }));

      if (p >= 1) {
        this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.16);
      }
    } else if (this.state === 'dash_attack') {
      // DASH + ATTACK COMBO ANIMATION: High-speed jet-lunge blitz strike tailored per Ace!
      poseBlendSpeed = 24;
      posBlendSpeed = 24;
      this.stateTime += dt;
      const p = Math.min(1, this.stateTime / this.stateDur);
      const arc = Math.sin(p * Math.PI);
      const curEase = easeOutCubic(p);
      const dashLen = (ace.id === 'shizuku' ? 6.2 : 7.4) * spd;
      if (this.arenaMode) {
        const deltaDist = (curEase - this.prevDodgeEase) * dashLen;
        this.prevDodgeEase = curEase;
        this.setHomePos(this.homePos.x + this.dodgeVec.x * deltaDist, this.homePos.z + this.dodgeVec.z * deltaDist);
        targetRootPos.x = this.homePos.x;
        targetRootPos.z = this.homePos.z;
      } else {
        targetRootPos.x += fwdX * arc * 4.5 * spd;
        targetRootPos.z += fwdZ * arc * 4.5 * spd;
      }
      const vertBoost = Math.max(-0.5, Math.min(2.0, aim3D.y * 2.4)) * arc;
      targetRootPos.y = Math.max(0, this.homePos.y + flyY + arc * 0.72 + vertBoost);
      wingFlare = 1.65;

      const slashColor = ace.bladeColor || ace.primary;
      const slashSec = ace.id === 'zero' ? '#ffffff' : (ace.id === 'hayate' ? '#a8ff3e' : ace.secondary);
      const ribbonPitch = aimPitch * 0.72;

      if (ace.id === 'kaina') {
        // Kaina: Rocket-assisted Quad Mecha-Arm Pile-Driver Lunge (distinct from sword heroes!)
        const thrust = Math.sin(Math.min(1, p * 1.45) * Math.PI);
        pose.hips = [-0.42 * (1 - p * 0.35), 0, 0];
        pose.torso = [-0.32 + aimPitch * 0.25, 0, 0];
        pose.lShoulder = [1.55 + aimPitch * 0.35, 0.12, -0.18];
        pose.lElbowX = 0.22;
        pose.rShoulder = [1.55 + aimPitch * 0.35, -0.12, 0.18];
        pose.rElbowX = 0.22;
        pose.lHipX = -0.35; pose.lKneeX = -0.82;
        pose.rHipX = 0.28; pose.rKneeX = -0.22;
        pose.mechL = [-0.25, 0.12, -0.08, -0.05, 0, 0, -0.92 - thrust * 1.45];
        pose.mechR = [-0.25, -0.12, 0.08, -0.05, 0, 0, -0.92 - thrust * 1.45];
        if (p > 0.38) this._fireOnce('da_hit', () => {
          this.sfx.playImpact(true);
          const pt = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.95, 1.25 + aim3D.y * 0.9, fwdZ * 1.95));
          this.vfx.spawnRing({ pos: pt, color: ace.primary, startR: 0.35, endR: 4.4, life: 0.42, vertical: true });
          this.vfx.spawnRing({ pos: pt.clone().setY(Math.max(0.2, r.root.position.y + 0.2)), color: ace.secondary, startR: 0.4, endR: 4.8, life: 0.44 });
          this.vfx.spawnSparks({ pos: pt, color: ace.secondary, count: 16, speed: 9.0 });
          this._hitTarget(Math.round(ace.basicDmg[1] * 1.15), true, ace.secondary, {
            hitVolume: { type: 'arc3d', center: pt, radius: 4.2, halfHeight: 2.35, aimDir: aim3D.clone() }
          });
        });
      } else if (ace.id === 'shizuku') {
        // Shizuku: High-speed aerial/ground jet-slide instant Railgun snap-shot!
        pose.hips = [-0.26, -0.35, -this.dodgeDir * 0.32 * arc];
        pose.torso = [-0.14 + aimPitch * 0.32, -0.28, 0];
        pose.lShoulder = [1.48 + aimPitch * 0.65, 0.18, -0.18];
        pose.lElbowX = 0.18;
        pose.rShoulder = [1.35 + aimPitch * 0.55, -0.22, 0.25];
        pose.rElbowX = 0.28;
        pose.lHipX = -0.28; pose.lKneeX = -0.68;
        pose.rHipX = 0.18; pose.rKneeX = -0.35;
        if (p > 0.30) this._fireOnce('da_hit', () => {
          this.sfx.playBeam(false);
          const st = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.0, 1.42, fwdZ * 1.0));
          const shotDir = useAim ? aim3D.clone() : new THREE.Vector3().subVectors(targetMid, st).normalize();
          this.vfx.spawnRing({ pos: st, color: '#38e8ff', startR: 0.2, endR: 2.2, life: 0.28, vertical: true });
          this._launchRailgunProjectile({
            start: st,
            dir: shotDir,
            speed: (ace.railgunSpeed ? ace.railgunSpeed[0] : 19.4) * 1.12,
            baseLp: Math.round(ace.basicDmg[0] * 1.05),
            blastRadius: ace.railgunBlast ? ace.railgunBlast[0] : 2.48,
            maxRange: ace.basicRange,
            heavy: false,
            radius: 0.32,
            color: '#38e8ff'
          });
        });
      } else {
        // Sword Heroes (Kagari, Hayate, =Zero): Blazing spinning jet-lunge cross-slash!
        const sw = easeOutCubic(p);
        pose.hips = [-0.36 * (1 - p * 0.3), sw * Math.PI * 2, -this.dodgeDir * 0.26 * arc];
        pose.spinY = true;
        pose.torso = [-0.28 + aimPitch * 0.28, lerp(-0.9, 1.15, sw), 0];
        pose.rShoulder = [1.45 + aimPitch * 0.45, lerp(-1.1, 1.2, sw), 0.52];
        pose.rElbowX = 0.22;
        pose.lShoulder = [1.25 + aimPitch * 0.45, lerp(0.9, -1.0, sw), -0.48];
        pose.lElbowX = 0.28;
        pose.lHipX = -0.38; pose.lKneeX = -0.85;
        pose.rHipX = 0.22; pose.rKneeX = -0.30;
        if (p > 0.22) this._fireOnce('da_pre', () => {
          const spPre = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.0, 1.28 + aim3D.y * 0.6, fwdZ * 1.0));
          this.vfx.spawnSwordRibbon({ pos: spPre, yaw: faceYaw, pitch: ribbonPitch, roll: 0.38, radius: 3.1, arcSpan: Math.PI * 1.35, color: slashColor, secondary: slashSec, coreColor: '#ffffff', life: 0.34, spinDir: 1 });
        });
        if (p > 0.38) this._fireOnce('da_hit', () => {
          this.sfx.playSlash(1.25, true);
          const sp = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.65, 1.32 + aim3D.y * 0.9, fwdZ * 1.65));
          this.vfx.spawnSwordRibbon({ pos: sp, yaw: faceYaw, pitch: ribbonPitch, roll: -0.42, radius: 3.65, arcSpan: Math.PI * 1.48, color: slashColor, secondary: slashSec, coreColor: '#ffffff', life: 0.42, spinDir: -1 });
          this.vfx.spawnSwordRibbon({ pos: sp, yaw: faceYaw, pitch: ribbonPitch, roll: 0.42, radius: 3.35, arcSpan: Math.PI * 1.38, color: slashSec, secondary: slashColor, coreColor: '#ffffff', life: 0.38, spinDir: 1 });
          this.vfx.spawnSparks({ pos: sp, color: slashSec, count: 16, speed: 8.8 });
          this._hitTarget(Math.round(ace.basicDmg[1] * 1.15), true, slashColor, {
            hitVolume: { type: 'arc3d', center: sp, radius: 4.0, halfHeight: 2.35, aimDir: aim3D.clone() }
          });
        });
      }

      if (p > 0.10) this._fireOnce('da_ai1', () => this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: ace.id === 'zero' ? '#ff1a35' : ace.primary }));
      if (p > 0.34) this._fireOnce('da_ai2', () => this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: ace.id === 'zero' ? '#ffffff' : ace.secondary }));
      if (p > 0.60) this._fireOnce('da_ai3', () => this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: ace.id === 'zero' ? '#ff1a35' : ace.primary }));

      if (p >= 1) {
        this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.16);
      }
    } else if (this.state === 'dash_fly') {
      // DASH + FLY COMBO ANIMATION: Explosive diagonal ascending corkscrew Aero Boost!
      poseBlendSpeed = 22;
      posBlendSpeed = 22;
      this.stateTime += dt;
      const p = Math.min(1, this.stateTime / this.stateDur);
      const arc = Math.sin(p * Math.PI);
      const curEase = easeOutCubic(p);
      if (this.arenaMode) {
        const deltaDist = (curEase - this.prevDodgeEase) * (8.2 * spd);
        this.prevDodgeEase = curEase;
        this.setHomePos(this.homePos.x + this.dodgeVec.x * deltaDist, this.homePos.z + this.dodgeVec.z * deltaDist);
        targetRootPos.x = this.homePos.x;
        targetRootPos.z = this.homePos.z;
      } else {
        targetRootPos.x += rightX * arc * 4.2 * spd * this.dodgeDir;
        targetRootPos.z += rightZ * arc * 4.2 * spd * this.dodgeDir;
      }
      // Rapidly surge altitude upward into flight altitude with an extra aerial lift crest!
      this.curAltitude = Math.max(this.curAltitude, lerp(this.curAltitude, this.flyAltitude, easeOutCubic(Math.min(1, p * 1.4))));
      targetRootPos.y = this.homePos.y + this.curAltitude + arc * 1.45;

      // Sleek fighter-jet corkscrew roll with swept-back arms & arched legs
      pose.hips = [-0.46, 0, -this.dodgeDir * curEase * Math.PI * 2];
      pose.spinZ = true;
      pose.torso = [-0.28, 0, 0];
      pose.head = [0.24, 0, 0];
      pose.lShoulder = [-0.45, 0.25, -0.95];
      pose.lElbowX = 0.25;
      pose.rShoulder = [-0.45, -0.25, 0.95];
      pose.rElbowX = 0.25;
      pose.lHipX = -0.34; pose.lKneeX = -0.68;
      pose.rHipX = -0.14; pose.rKneeX = -0.38;
      if (ace.id === 'kaina') {
        pose.mechL = [0.42, 0.22, -0.28, -0.2, 0, 0, -0.92];
        pose.mechR = [0.42, -0.22, 0.28, -0.2, 0, 0, -0.92];
      }
      wingFlare = 1.85;

      this._fireOnce('df_launch', () => {
        const lp = r.root.position.clone().add(new THREE.Vector3(0, 0.35, 0));
        this.vfx.spawnRing({ pos: lp, color: ace.jetFlameColor || ace.primary, startR: 0.4, endR: 4.5, life: 0.45 });
        this.vfx.spawnRing({ pos: lp.clone().add(new THREE.Vector3(0, 0.6, 0)), color: '#ffffff', startR: 0.25, endR: 3.1, life: 0.36 });
        this.vfx.spawnSparks({ pos: lp, color: ace.jetFlameColor || ace.secondary, count: 18, speed: 8.2 });
      });
      if (p > 0.14) this._fireOnce('df_ai1', () => this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: ace.jetFlameColor || ace.primary }));
      if (p > 0.38) this._fireOnce('df_ai2', () => this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: '#ffffff' }));
      if (p > 0.64) this._fireOnce('df_ai3', () => {
        this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: r.root.rotation.y, color: ace.jetFlameColor || ace.secondary });
        this.vfx.spawnRing({ pos: r.root.position.clone().add(new THREE.Vector3(0, 0.9, 0)), color: ace.jetFlameColor || ace.primary, startR: 0.3, endR: 2.8, life: 0.32, vertical: true });
      });

      if (p >= 1) {
        this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.16);
      }
    } else if (this.state === 'transform') {
      poseBlendSpeed = 15;
      this.stateTime += dt;
      const p = Math.min(1, this.stateTime / this.stateDur);
      const burst = p < 0.35 ? p / 0.35 : 1 - (p - 0.35) / 0.65;
      targetRootPos.y = this.homePos.y + flyY + Math.sin(p * Math.PI) * 0.85;
      pose.hips = [0.1 * burst, 0, 0];
      pose.lShoulder = [0.55, 0, p < 0.35 ? 0.3 : -1.05];
      pose.lElbowX = 0.5;
      pose.rShoulder = [0.55, 0, p < 0.35 ? -0.3 : 1.05];
      pose.rElbowX = 0.5;
      pose.lHipX = -0.2;
      pose.lKneeX = -0.5;
      pose.rHipX = 0.15;
      pose.rKneeX = -0.2;
      wingFlare = 1.25;
      if (p >= 1) this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.2);
    } else if (this.state === 'hit') {
      poseBlendSpeed = 22;
      this.stateTime += dt;
      const p = Math.min(1, this.stateTime / this.stateDur);
      const recoil = Math.sin(p * Math.PI);
      targetRootPos.x -= fwdX * recoil * 0.55;
      targetRootPos.z -= fwdZ * recoil * 0.55;
      targetRootPos.y = this.homePos.y + flyY;
      pose.hips = [0.32 * recoil, 0, 0];
      pose.torso = [0.25 * recoil, 0, 0];
      pose.lShoulder = [0.35, 0, -0.8 * recoil];
      pose.rShoulder = [0.35, 0, 0.8 * recoil];
      if (p >= 1) this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.18);
    } else if (this.state === 'pushback') {
      poseBlendSpeed = 15;
      posBlendSpeed = 15;
      this.stateTime += dt;
      const p = Math.min(1, this.stateTime / this.stateDur);
      let liftY = 0;
      if (this.arenaMode) {
        const pushDur = 0.65;
        const kp = easeOutCubic(Math.min(1, this.stateTime / pushDur));
        if (this.stateTime <= pushDur) {
          const stepDist = (this.pushDist / pushDur) * dt * (1.5 - kp);
          this.setHomePos(this.homePos.x + this.pushDir.x * stepDist, this.homePos.z + this.pushDir.z * stepDist);
          liftY = Math.sin(kp * Math.PI) * 1.1;
          pose.hips = [0.5 * (1 - kp), 0, 0];
          pose.torso = [0.35 * (1 - kp), 0, 0];
          pose.lShoulder = [0.6, 0, -1.05];
          pose.rShoulder = [0.6, 0, 1.05];
        } else {
          pose.hips = [0.1, 0, 0];
          pose.torso = [-0.12, 0, 0];
        }
        targetRootPos.x = this.homePos.x;
        targetRootPos.z = this.homePos.z;
        targetRootPos.y = this.homePos.y + liftY + flyY * 0.85;
        if (this.stateTime >= 0.85) this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.2);
      } else {
        let offsetDist;
        if (p < 0.45) {
          const kp = easeOutCubic(p / 0.45);
          offsetDist = kp * this.pushDist;
          liftY = Math.sin((p / 0.45) * Math.PI) * 1.15;
          pose.hips = [0.52 * (1 - p), 0, 0];
          pose.torso = [0.38 * (1 - p), 0, 0];
          pose.lShoulder = [0.6, 0, -1.05];
          pose.rShoulder = [0.6, 0, 1.05];
        } else if (p < 0.72) {
          offsetDist = this.pushDist;
          pose.hips = [0.14, 0, 0];
          pose.torso = [-0.15, 0, 0];
        } else {
          const rp = easeInOut((p - 0.72) / 0.28);
          offsetDist = this.pushDist * (1 - rp);
          pose.hips = [-0.14 * (1 - rp), 0, 0];
        }
        targetRootPos.x = this.homePos.x + this.pushDir.x * offsetDist;
        targetRootPos.z = this.homePos.z + this.pushDir.z * offsetDist;
        targetRootPos.y = this.homePos.y + liftY;
        if (p >= 1) this._enterState('idle', 0, 0.2);
      }
    } else if (this.state === 'chained') {
      poseBlendSpeed = 18;
      this.stateTime += dt;
      const p = Math.min(1, this.stateTime / this.stateDur);
      const struggle = Math.sin(this.time * 26) * 0.06;
      pose.hipsY = 0.94;
      pose.hips = [-0.08, struggle, struggle * 0.5];
      pose.torso = [-0.14, -struggle, 0];
      pose.lShoulder = [0.25, 0.2, 0.14];
      pose.lElbowX = 0.65;
      pose.rShoulder = [0.25, -0.2, -0.14];
      pose.rElbowX = 0.65;
      pose.lHipX = 0.12;
      pose.lKneeX = -0.24;
      pose.rHipX = 0.12;
      pose.rKneeX = -0.24;
      if (p >= 1) this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.22);
    } else if (this.state === 'death') {
      poseBlendSpeed = 9.5;
      posBlendSpeed = 8.5;
      this.stateTime += dt;
      this._computeDeathPose(pose, targetRootPos, ace.id, this.stateTime, this.stateDur, fwdX, fwdZ);
      wingFlare = 0;
    } else if (this.state === 'basic') {
      poseBlendSpeed = 19;
      posBlendSpeed = 15;
      this.stateTime += dt;
      const t = this.stateTime;
      const p = Math.min(1, t / this.stateDur);
      wingFlare = 0.7;
      const maxLunge = this.arenaMode ? Math.min(Math.max(0, flatDist - 2.15), 2.8) : Math.max(0, flatDist - 2.15);
      const strikePos = this.homePos.clone().add(new THREE.Vector3(fwdX * maxLunge, 0, fwdZ * maxLunge));
      const lunge = Math.sin(Math.min(1, p * 1.15) * Math.PI);

      if (ace.id === 'shizuku') {
        // SHIZUKU X-002 ELECTROMAGNETIC CANNON (電磁砲) & AEGIS PALM 3-HIT:
        // +25% faster activation (0.40s charge), +25% faster projectiles, +50% larger explosions, true 3D aiming!
        const chargeDur = ace.railgunCharge || 0.40;
        const spd1 = ace.railgunSpeed ? ace.railgunSpeed[0] : 19.4;
        const spd3 = ace.railgunSpeed ? ace.railgunSpeed[1] : 18.1;
        const blast1 = ace.railgunBlast ? ace.railgunBlast[0] : 2.48;
        const blast3 = ace.railgunBlast ? ace.railgunBlast[1] : 3.30;
        const stepFwd = this.comboStep === 1 ? lunge * 1.35 : lunge * 0.5;
        targetRootPos.x += fwdX * stepFwd;
        targetRootPos.z += fwdZ * stepFwd;
        targetRootPos.y = this.homePos.y + flyY + (this.isFlyingMode ? 0 : 0.35) + lunge * 0.28;

        if (this.comboStep === 0) {
          // Hit 1 (電磁砲 #1): 0.40s charge -> fast 3D Electromagnetic Cannon bolt with +50% explosion!
          const charging = t < chargeDur;
          pose.torso = [-0.08 + aimPitch * 0.35, -0.35, 0];
          pose.lShoulder = [1.48 + aimPitch * 0.65, 0.22, -0.18];
          pose.lElbowX = charging ? 0.32 : 0.16;
          pose.rShoulder = [0.65, -0.25, 0.45];
          pose.rElbowX = 0.72;
          this._fireOnce('s0_chg', () => {
            this.sfx.playTransform();
            this.vfx.spawnRailgunCharge({ targetObj: r.root, offset: new THREE.Vector3(-0.46, 1.4, -0.95), color: '#38e8ff', life: chargeDur });
          });
          if (t >= chargeDur) this._fireOnce('s0_fire', () => {
            this.sfx.playBeam(false);
            const st = r.root.position.clone().add(new THREE.Vector3(-rightX * 0.45 + fwdX * 0.95, 1.4, -rightZ * 0.45 + fwdZ * 0.95));
            const shotDir = useAim
              ? aim3D.clone()
              : new THREE.Vector3().subVectors(targetMid, st).normalize();
            this.vfx.spawnRing({ pos: st, color: '#38e8ff', startR: 0.15, endR: 1.5, life: 0.24, vertical: true });
            this._launchRailgunProjectile({
              start: st,
              dir: shotDir,
              speed: spd1,
              baseLp: ace.basicDmg[0],
              blastRadius: blast1,
              maxRange: ace.basicRange,
              heavy: false,
              radius: 0.28,
              color: '#38e8ff'
            });
          });
        } else if (this.comboStep === 1) {
          // Hit 2: Giant Right Mecha Open-Palm 3D Hex-Pulse Cannon!
          const thrust = easeOutCubic(Math.min(1, p * 1.45));
          pose.torso = [-0.16 + aimPitch * 0.35, lerp(-0.6, 0.48, thrust), 0];
          pose.rShoulder = [lerp(0.6, 1.52, thrust) + aimPitch * 0.65, lerp(-0.35, 0.12, thrust), 0.22];
          pose.rElbowX = lerp(0.95, 0.12, thrust);
          pose.lShoulder = [0.45, 0.3, -0.38];
          pose.lElbowX = 0.8;
          if (p > 0.40) this._fireOnce('s1', () => {
            this.sfx.playBeam(true);
            const palmPos = r.root.position.clone().add(new THREE.Vector3(rightX * 0.45 + fwdX * 1.15, 1.4, rightZ * 0.45 + fwdZ * 1.15));
            const shotDir = useAim ? aim3D.clone() : new THREE.Vector3().subVectors(targetMid, palmPos).normalize();
            const rawEnd = palmPos.clone().addScaledVector(shotDir, ace.basicRange);
            rawEnd.y = Math.max(0.25, rawEnd.y);
            const clippedEnd = this.resolveBeamEnd ? this.resolveBeamEnd(palmPos, shotDir, ace.basicRange, rawEnd) : rawEnd;
            this.vfx.spawnRing({ pos: palmPos, color: '#38e8ff', startR: 0.25, endR: 2.4, life: 0.32, vertical: true });
            this.vfx.spawnBeam({ start: palmPos, end: clippedEnd, radius: 0.32, color: '#38e8ff', coreColor: '#ffffff', life: 0.36 });
            this._hitTarget(ace.basicDmg[1], false, '#38e8ff', {
              originPos: palmPos.clone(),
              aimDir: shotDir,
              hitVolume: {
                type: 'beam3d',
                start: palmPos.clone(),
                end: clippedEnd.clone(),
                radius: 1.85
              }
            });
          });
        } else {
          // Hit 3 (電磁砲 #3): 0.40s charge -> heavy converging 3D Electromagnetic Cannon blast with +50% explosion!
          const charging = t < chargeDur;
          pose.torso = [-0.14 + aimPitch * 0.35, 0, 0];
          pose.lShoulder = [1.45 + aimPitch * 0.65, 0.18, -0.22];
          pose.lElbowX = charging ? 0.34 : 0.15;
          pose.rShoulder = [1.5 + aimPitch * 0.65, -0.18, 0.25];
          pose.rElbowX = charging ? 0.32 : 0.14;
          this._fireOnce('s2_chg', () => {
            this.sfx.playTransform();
            this.vfx.spawnRailgunCharge({ targetObj: r.root, offset: new THREE.Vector3(0.45, 1.42, -1.0), color: '#38e8ff', life: chargeDur });
            this.vfx.spawnRailgunCharge({ targetObj: r.root, offset: new THREE.Vector3(-0.45, 1.4, -0.95), color: '#e5b84b', life: chargeDur });
          });
          if (t >= chargeDur) this._fireOnce('s2_fire', () => {
            this.sfx.playBeam(true);
            const st = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.05, 1.44, fwdZ * 1.05));
            const shotDir = useAim
              ? aim3D.clone()
              : new THREE.Vector3().subVectors(targetMid, st).normalize();
            this.vfx.spawnRing({ pos: st, color: '#38e8ff', startR: 0.3, endR: 2.8, life: 0.36, vertical: true });
            [-1.15, 1.15].forEach((sx) => {
              const wingPt = r.root.position.clone().add(new THREE.Vector3(rightX * sx + fwdX * 0.5, 1.85, rightZ * sx + fwdZ * 0.5));
              this.vfx.spawnBeam({ start: wingPt, end: st, radius: 0.1, color: '#2d7db8', coreColor: '#e6fbff', life: 0.22 });
            });
            this._launchRailgunProjectile({
              start: st,
              dir: shotDir,
              speed: spd3,
              baseLp: ace.basicDmg[2],
              blastRadius: blast3,
              maxRange: ace.basicRange,
              heavy: true,
              radius: 0.40,
              color: '#38e8ff'
            });
          });
        }
      } else if (ace.id === 'kaina') {
        const step = easeOutCubic(Math.min(1, p * 1.35));
        const kLunge = this.arenaMode ? Math.min(Math.max(0, flatDist - 2.6), 2.8) : Math.max(0, flatDist - 2.6);
        const kStrikePos = this.homePos.clone().add(new THREE.Vector3(fwdX * kLunge, 0, fwdZ * kLunge));
        targetRootPos.lerpVectors(this.homePos, kStrikePos, p < 0.72 ? step : 1 - easeInOut((p - 0.72) / 0.28));
        const vertBoost = Math.max(-0.5, Math.min(1.6, aim3D.y * 1.8)) * Math.sin(p * Math.PI);
        targetRootPos.y = Math.max(0, this.homePos.y + flyY + vertBoost + (this.comboStep === 2 ? Math.sin(p * Math.PI) * 1.5 : 0));

        if (this.comboStep === 0) {
          const sw = easeOutCubic(p);
          const thrust = Math.sin(Math.min(1, p * 1.3) * Math.PI);
          pose.torso = [-0.18, lerp(-0.55, 0.65, sw), 0];
          pose.rShoulder = [1.35, -0.1, 0.22];
          pose.rElbowX = 0.25;
          pose.lShoulder = [0.45, 0.2, -0.25];
          pose.lElbowX = 0.9;
          pose.mechR = [-0.15, -0.25 + thrust * 0.45, 0.08, -0.05, -0.12, 0, -0.92 - thrust * 1.25];
          pose.mechL = [0.2, 0.3, -0.2, 0.15, 0.2, 0, -0.82];
          if (p > 0.44) this._fireOnce('k0', () => {
            this.sfx.playImpact(false);
            const pt = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.85, 1.25 + aim3D.y * 0.9, fwdZ * 1.85));
            this.vfx.spawnRing({ pos: pt, color: ace.primary, startR: 0.35, endR: 3.8, life: 0.36, vertical: true });
            this.vfx.spawnRing({ pos: pt, color: ace.secondary, startR: 0.25, endR: 4.1, life: 0.38 });
            this.vfx.spawnSparks({ pos: pt, color: ace.secondary, count: 12, speed: 7.4 });
            this._hitTarget(ace.basicDmg[0], false, ace.secondary, {
              hitVolume: { type: 'arc3d', center: pt, radius: 3.85, halfHeight: 2.25, aimDir: aim3D.clone() }
            });
          });
        } else if (this.comboStep === 1) {
          const sw = easeOutCubic(p);
          const thrust = Math.sin(Math.min(1, p * 1.3) * Math.PI);
          pose.torso = [-0.2, lerp(0.65, -0.65, sw), 0];
          pose.lShoulder = [1.4, 0.2, -0.25];
          pose.lElbowX = 0.25;
          pose.rShoulder = [0.45, -0.2, 0.25];
          pose.rElbowX = 0.9;
          pose.mechL = [0.1 - thrust * 0.4, lerp(0.55, -0.65, sw), -0.1, 0.15, lerp(0.4, -0.45, sw), 0, -0.92 - thrust * 1.15];
          pose.mechR = [0.2, -0.28, 0.2, 0.1, -0.18, 0, -0.82];
          if (p > 0.45) this._fireOnce('k1', () => {
            this.sfx.playImpact(false);
            const pt = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.85, 1.25 + aim3D.y * 0.9, fwdZ * 1.85));
            this.vfx.spawnRing({ pos: pt, color: ace.secondary, startR: 0.35, endR: 4.2, life: 0.38 });
            this.vfx.spawnRing({ pos: pt, color: ace.primary, startR: 0.3, endR: 3.6, life: 0.34, vertical: true });
            this.vfx.spawnSparks({ pos: pt, color: ace.primary, count: 14, speed: 8.0 });
            this._hitTarget(ace.basicDmg[1], false, ace.secondary, {
              hitVolume: { type: 'arc3d', center: pt, radius: 3.95, halfHeight: 2.25, aimDir: aim3D.clone() }
            });
          });
        } else {
          const lift = p < 0.5 ? easeOutCubic(p / 0.5) : 1;
          const slam = p < 0.5 ? 0 : easeOutCubic((p - 0.5) / 0.28);
          pose.torso = [lerp(0.05, -0.45, slam), 0, 0];
          pose.lShoulder = [lerp(0.8, 2.3, lift) - slam * 1.45, 0.15, -0.2];
          pose.lElbowX = 0.4;
          pose.rShoulder = [lerp(0.8, 2.3, lift) - slam * 1.45, -0.15, 0.2];
          pose.rElbowX = 0.4;
          const mechPitch = lerp(0.1, 0.95, lift) - slam * 1.75;
          const mechReach = -0.92 - slam * 1.0;
          pose.mechL = [mechPitch, 0.1, -0.1, -0.25 + slam * 0.45, 0, 0, mechReach];
          pose.mechR = [mechPitch, -0.1, 0.1, -0.25 + slam * 0.45, 0, 0, mechReach];
          if (p > 0.62) this._fireOnce('k2', () => {
            this.sfx.playImpact(true);
            const slamPt = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.9, 0.18 + Math.max(0, aim3D.y * 1.0), fwdZ * 1.9));
            this.vfx.spawnRing({ pos: slamPt, color: ace.primary, startR: 0.4, endR: 5.0, life: 0.48 });
            this.vfx.spawnRing({ pos: slamPt.clone().add(new THREE.Vector3(0, 0.08, 0)), color: ace.secondary, startR: 0.2, endR: 3.4, life: 0.38 });
            this._hitTarget(ace.basicDmg[2], true, ace.secondary, {
              hitVolume: { type: 'sphere3d', center: slamPt.clone().add(new THREE.Vector3(0, 1.0, 0)), radius: 4.3, maxHeightAboveCenter: 2.4 }
            });
          });
        }
      } else {
        // SWORD HEROES (Kagari, Hayate, =Zero): 3D-pitched color ribbon traces + exact 3D arc hit volumes!
        const step = easeOutCubic(Math.min(1, p * 1.42));
        targetRootPos.lerpVectors(this.homePos, strikePos, p < 0.74 ? step : 1 - easeInOut((p - 0.74) / 0.26));
        const vertBoost = Math.max(-0.6, Math.min(1.8, aim3D.y * 2.2)) * Math.sin(p * Math.PI);
        targetRootPos.y = Math.max(0, this.homePos.y + flyY + vertBoost + (this.isFlyingMode ? 0 : 0.25) + Math.sin(p * Math.PI) * (this.comboStep === 2 ? 1.3 : 0.5));
        const slashColor = ace.bladeColor || ace.primary;
        const slashSec = ace.id === 'zero' ? '#ffffff' : (ace.id === 'hayate' ? '#a8ff3e' : '#ffbb24');
        const slashCore = ace.id === 'zero' ? '#ff99aa' : (ace.bladeCore || ace.accent);
        const ribbonPitch = aimPitch * 0.72;

        if (this.comboStep === 0) {
          const sw = easeInOut(p);
          pose.torso = [-0.18 + aimPitch * 0.28, lerp(-1.12, 1.22, sw), 0];
          pose.rShoulder = [1.28 + aimPitch * 0.45, lerp(-1.05, 1.05, sw), 0.52];
          pose.rElbowX = 0.24;
          if (ace.id === 'hayate') {
            pose.lShoulder = [1.18 + aimPitch * 0.45, lerp(1.0, -1.0, sw), -0.52];
            pose.lElbowX = 0.24;
          } else {
            pose.lShoulder = [0.45, 0.3, -0.35];
            pose.lElbowX = 0.75;
          }
          if (p > 0.24) this._fireOnce('b0_pre', () => {
            const spPre = r.root.position.clone().add(new THREE.Vector3(fwdX * 0.9, 1.2 + aim3D.y * 0.6, fwdZ * 0.9));
            this.vfx.spawnSwordRibbon({ pos: spPre, yaw: faceYaw, pitch: ribbonPitch, roll: 0.32, radius: 2.55, arcSpan: Math.PI * 1.1, color: slashColor, secondary: slashSec, coreColor: slashCore, life: 0.30, spinDir: 1 });
          });
          if (p > 0.42) this._fireOnce('b0', () => {
            this.sfx.playSlash(ace.id === 'hayate' ? 1.35 : 1.05);
            const sp = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.4, 1.28 + aim3D.y * 0.9, fwdZ * 1.4));
            this.vfx.spawnSwordRibbon({ pos: sp, yaw: faceYaw, pitch: ribbonPitch, roll: 0.22, radius: 3.1, arcSpan: Math.PI * 1.32, color: slashColor, secondary: slashSec, coreColor: '#ffffff', life: 0.38, spinDir: 1 });
            this.vfx.spawnSparks({ pos: sp, color: slashSec, count: 10, speed: 6.5 });
            if (ace.id === 'hayate') {
              this.vfx.spawnSwordRibbon({ pos: sp, yaw: faceYaw, pitch: ribbonPitch, roll: -0.48, radius: 2.85, arcSpan: Math.PI * 1.25, color: '#a8ff3e', secondary: '#18e580', coreColor: '#ffffff', life: 0.36, spinDir: -1 });
            }
            this._hitTarget(ace.basicDmg[0], false, slashColor, {
              hitVolume: { type: 'arc3d', center: sp, radius: 3.55, halfHeight: 2.25, aimDir: aim3D.clone() }
            });
          });
        } else if (this.comboStep === 1) {
          const sw = easeInOut(p);
          pose.hips = [0, ace.id === 'hayate' ? sw * Math.PI * 2 : lerp(-0.25, 0.35, sw), 0];
          pose.spinY = ace.id === 'hayate';
          pose.torso = [-0.18 + aimPitch * 0.28, lerp(1.15, -1.15, sw), 0];
          pose.rShoulder = [lerp(0.4, 2.28, sw) + aimPitch * 0.35, -0.25, 0.38];
          pose.rElbowX = 0.24;
          pose.lShoulder = [1.15 + aimPitch * 0.35, 0.35, -0.45];
          pose.lElbowX = 0.36;
          if (p > 0.26) this._fireOnce('b1_pre', () => {
            const spPre = r.root.position.clone().add(new THREE.Vector3(fwdX * 0.95, 1.32 + aim3D.y * 0.6, fwdZ * 0.95));
            this.vfx.spawnSwordRibbon({ pos: spPre, yaw: faceYaw, pitch: ribbonPitch, roll: -0.68, radius: 2.7, arcSpan: Math.PI * 1.2, color: slashSec, secondary: slashColor, coreColor: '#ffffff', life: 0.30, spinDir: -1 });
          });
          if (p > 0.44) this._fireOnce('b1', () => {
            this.sfx.playSlash(1.2);
            const sp = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.3, 1.38 + aim3D.y * 0.9, fwdZ * 1.3));
            this.vfx.spawnSwordRibbon({ pos: sp, yaw: faceYaw, pitch: ribbonPitch, roll: -0.92, radius: 3.25, arcSpan: Math.PI * 1.38, color: slashColor, secondary: slashSec, coreColor: '#ffffff', life: 0.40, spinDir: -1 });
            this.vfx.spawnSwordRibbon({ pos: sp, yaw: faceYaw, pitch: ribbonPitch, roll: 0.35, radius: 2.65, arcSpan: Math.PI * 1.12, color: slashSec, secondary: slashColor, coreColor: slashCore, life: 0.34, spinDir: 1 });
            this.vfx.spawnSparks({ pos: sp, color: slashColor, count: 12, speed: 7.2 });
            if (ace.id === 'zero') {
              this.sfx.playBeam(false);
              [-1, 1].forEach((s) => {
                const st = r.root.position.clone().add(new THREE.Vector3(rightX * s * 1.1, 1.9, rightZ * s * 1.1));
                const endPt = st.clone().addScaledVector(aim3D, Math.min(ace.basicRange, Math.max(4.5, flatDist)));
                this.vfx.spawnBeam({ start: st, end: endPt, radius: 0.11, color: s === 1 ? '#ff2244' : '#ffffff' });
              });
            }
            this._hitTarget(ace.basicDmg[1], false, slashColor, {
              hitVolume: { type: 'arc3d', center: sp, radius: 3.65, halfHeight: 2.3, aimDir: aim3D.clone() }
            });
          });
        } else {
          const sw = easeOutCubic(p);
          pose.hips = [0, sw * Math.PI * 2, 0];
          pose.spinY = true;
          pose.torso = [-0.22 + aimPitch * 0.25, 0, 0];
          pose.rShoulder = [lerp(2.48, 0.58, sw), 0, 0.28];
          pose.rElbowX = 0.22;
          pose.lShoulder = [lerp(2.25, 0.58, sw), 0, -0.28];
          pose.lElbowX = 0.32;
          if (p > 0.28) this._fireOnce('b2_pre', () => {
            const spSpin = r.root.position.clone().add(new THREE.Vector3(0, 1.35 + aim3D.y * 0.6, 0));
            this.vfx.spawnSwordRibbon({ pos: spSpin, yaw: faceYaw, pitch: ribbonPitch, roll: 0.12, radius: 3.15, arcSpan: Math.PI * 1.65, color: slashColor, secondary: slashSec, coreColor: '#ffffff', life: 0.34, spinDir: 1 });
          });
          if (p > 0.50) this._fireOnce('b2', () => {
            this.sfx.playSlash(0.88, true);
            const spFin = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.65, 1.32 + aim3D.y * 1.0, fwdZ * 1.65));
            this.vfx.spawnSwordRibbon({ pos: spFin, yaw: faceYaw, pitch: ribbonPitch, roll: 0.72, radius: 3.65, arcSpan: Math.PI * 1.45, color: slashColor, secondary: slashSec, coreColor: '#ffffff', life: 0.44, spinDir: 1 });
            this.vfx.spawnSwordRibbon({ pos: spFin, yaw: faceYaw, pitch: ribbonPitch, roll: -0.72, radius: 3.55, arcSpan: Math.PI * 1.45, color: slashSec, secondary: slashColor, coreColor: '#ffffff', life: 0.44, spinDir: -1 });
            this.vfx.spawnRing({ pos: spFin.clone().setY(Math.max(0.22, r.root.position.y + 0.22)), color: slashSec, startR: 0.4, endR: 4.6, life: 0.42 });
            this.vfx.spawnSparks({ pos: spFin, color: slashColor, count: 16, speed: 8.5 });
            this._hitTarget(ace.basicDmg[2], true, slashColor, {
              hitVolume: { type: 'arc3d', center: spFin, radius: 4.0, halfHeight: 2.5, aimDir: aim3D.clone() }
            });
          });
        }
      }

      if (p >= 1) {
        if (this.queuedBasic) {
          const next = this.queuedBasic;
          this.queuedBasic = null;
          this._startBasicStep(next.aimDir, next.manualAim);
        } else {
          this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.18);
        }
      }
    } else if (this.state === 'skill') {
      poseBlendSpeed = 17;
      posBlendSpeed = 14;
      this.stateTime += dt;
      const t = this.stateTime;
      const p = Math.min(1, t / this.stateDur);
      wingFlare = 1.35;

      if (ace.id === 'kagari') {
        // PICTURE 3: SKY STRIKER MANEUVER - AFTERBURNERS!
        // Phase 1 (0.0s -> 1.0s): Stationary charge (-80% DMG). Press Skill, then long-press anytime within 1.0s to steer!
        // Direction locks at t = 1.0s from the last long-pressed aim (or opponent's live position if never long-pressed).
        const chargeEnd = 1.0;
        const kgGear = r.formGear.kagari;
        if (kgGear?.afterburnersFan) kgGear.afterburnersFan.visible = true;
        if (kgGear?.lanceGlow) kgGear.lanceGlow.visible = true;

        if (t < chargeEnd) {
          poseBlendSpeed = 14;
          targetRootPos.copy(this.homePos);
          targetRootPos.y = this.homePos.y + flyY + Math.sin(t * 6.5) * 0.08;
          const cp = t / chargeEnd;
          const shake = Math.sin(t * 36) * 0.02 * cp;

          if (r.kagariChargeShield) r.kagariChargeShield.visible = true;
          if (kgGear?.afterburnersFan) kgGear.afterburnersFan.scale.setScalar(0.45 + cp * 0.78);
          if (kgGear?.lanceGlow) kgGear.lanceGlow.scale.setScalar(0.35 + cp * 0.65);

          pose.hipsY = 0.95 + shake;
          pose.hips = [-0.22 - cp * 0.18, 0, 0];
          pose.torso = [-0.18 - cp * 0.14, 0, 0];
          pose.head = [0.22 + cp * 0.15, 0, 0];
          pose.rShoulder = [1.55 + cp * 0.55, -0.16, 0.18];
          pose.rElbowX = 0.45 - cp * 0.2;
          pose.lShoulder = [1.45 + cp * 0.5, 0.22, -0.18];
          pose.lElbowX = 0.52 - cp * 0.22;
          pose.lHipX = 0.24;
          pose.lKneeX = -0.42;
          pose.rHipX = -0.22;
          pose.rKneeX = -0.25;
          wingFlare = 1.0 + cp * 1.25;

          const rem = Math.max(0, chargeEnd - t).toFixed(1);
          this.onStatus?.(`AFTERBURNERS (-80% DMG) · ${rem}s · HOLD SKILL TO AIM`, '#ff881a');

          this._fireOnce('kg_aura', () => {
            this.sfx.playTransform();
            this.vfx.spawnChargeAura({ targetObj: r.root, color: '#ff6218', secondary: '#ffe040', life: chargeEnd });
          });
          if (t > 0.25) this._fireOnce('kg_r1', () => this.vfx.spawnRing({ pos: r.root.position.clone().add(new THREE.Vector3(0, 1.15, 0)), color: '#ff881a', startR: 3.0, endR: 0.35, life: 0.35 }));
          if (t > 0.55) this._fireOnce('kg_r2', () => {
            this.sfx.playTransform();
            this.vfx.spawnRing({ pos: r.root.position.clone().add(new THREE.Vector3(0, 1.15, 0)), color: '#ffe040', startR: 3.6, endR: 0.25, life: 0.35 });
          });
          if (t > 0.82) this._fireOnce('kg_r3', () => {
            this.vfx.spawnRing({ pos: r.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)), color: '#ffffff', startR: 3.2, endR: 0.2, life: 0.28, vertical: true });
          });
        } else {
          // Lock the final 3D dive direction at the exact moment the 1.0s charge ends!
          if (!this.lockedSkillDir) {
            this.lockedSkillDir = aim3D.clone().normalize();
            this.kagariDiveStart.copy(r.root.position);
          }
          const dX = this.lockedSkillDir.x;
          const dY = this.lockedSkillDir.y;
          const dZ = this.lockedSkillDir.z;
          const dhLen = Math.hypot(dX, dZ) || 1;
          const hDX = dX / dhLen;
          const hDZ = dZ / dhLen;
          const diveYaw = Math.atan2(-hDX, -hDZ);
          targetRootYaw = diveYaw;

          poseBlendSpeed = 24;
          posBlendSpeed = 24;
          if (r.kagariChargeShield) r.kagariChargeShield.visible = false;
          if (kgGear?.afterburnersFan) kgGear.afterburnersFan.scale.setScalar(1.38);
          if (kgGear?.lanceGlow) kgGear.lanceGlow.scale.setScalar(1.32);

          const diveDur = Math.max(0.1, this.stateDur - chargeEnd);
          const bp = Math.min(1, (t - chargeEnd) / diveDur);
          const diveDist = this.arenaMode
            ? Math.min(ace.skillRange, Math.max(10.0, flatDist + 2.0))
            : Math.max(6.2, flatDist + 1.2);
          const diveEndY = Math.max(0, Math.min(6.2, this.kagariDiveStart.y + dY * diveDist));
          const diveEndPos = new THREE.Vector3(
            this.kagariDiveStart.x + hDX * diveDist,
            diveEndY,
            this.kagariDiveStart.z + hDZ * diveDist
          );

          if (this.arenaMode) {
            const prog = easeOutCubic(Math.min(1, bp / 0.72));
            const nx = lerp(this.kagariDiveStart.x, diveEndPos.x, prog);
            const nz = lerp(this.kagariDiveStart.z, diveEndPos.z, prog);
            this.setHomePos(nx, nz);
            targetRootPos.x = this.homePos.x;
            targetRootPos.z = this.homePos.z;
            targetRootPos.y = Math.max(0, lerp(this.kagariDiveStart.y, diveEndPos.y, prog) + 1.2 * Math.sin(Math.min(1, bp / 0.85) * Math.PI));
          } else {
            if (bp < 0.58) {
              const prog = easeOutCubic(bp / 0.58);
              targetRootPos.lerpVectors(this.kagariDiveStart, diveEndPos, prog);
              targetRootPos.y = Math.max(0, targetRootPos.y + 1.15 * Math.sin(prog * Math.PI * 0.85));
            } else {
              const ret = easeInOut((bp - 0.58) / 0.42);
              targetRootPos.lerpVectors(diveEndPos, this.kagariDiveStart, ret);
              targetRootPos.y = Math.max(0, targetRootPos.y + 0.8 * (1 - ret));
            }
          }

          const divePoseWeight = bp < 0.75 ? 1 : (1 - (bp - 0.75) / 0.25);
          pose.hipsY = 1.05;
          pose.hips = [-1.28 * divePoseWeight, 0, 0];
          pose.torso = [-0.24 * divePoseWeight, 0, 0];
          pose.head = [0.95 * divePoseWeight, 0, 0];
          pose.rShoulder = [lerp(0.5, 2.75, divePoseWeight), -0.08, 0.1];
          pose.rElbowX = lerp(0.5, 0.08, divePoseWeight);
          pose.lShoulder = [lerp(0.45, 2.7, divePoseWeight), 0.14, -0.1];
          pose.lElbowX = lerp(0.5, 0.12, divePoseWeight);
          pose.lHipX = -0.18 * divePoseWeight;
          pose.lKneeX = -0.12 * divePoseWeight;
          pose.rHipX = -0.08 * divePoseWeight;
          pose.rKneeX = -0.22 * divePoseWeight;
          wingFlare = 2.2 * divePoseWeight;

          const start3D = this.kagariDiveStart.clone().add(new THREE.Vector3(0, 1.25, 0));
          const end3D = diveEndPos.clone().add(new THREE.Vector3(0, 1.25, 0));

          this._fireOnce('kg_launch', () => {
            this.onStatus?.('AFTERBURNERS! · 3D BLAZING PHOENIX DIVE!', '#ff6218');
            this.sfx.playBeam(true);
            this.sfx.playDash();
            this.vfx.spawnRing({ pos: start3D, color: '#ffe040', startR: 0.4, endR: 4.5, life: 0.45, vertical: true });
            this.vfx.spawnBeam({ start: start3D, end: end3D, radius: 0.72, color: '#ff5500', coreColor: '#fff288', life: 0.56 });
          });
          if (bp > 0.16) this._fireOnce('kg_trail1', () => {
            this.vfx.spawnRing({ pos: r.root.position.clone().add(new THREE.Vector3(0, 1.0, 0)), color: '#ff771c', startR: 0.35, endR: 3.4, life: 0.36, vertical: true });
            this.vfx.spawnAfterimage({ pos: r.root.position.clone(), yaw: diveYaw, color: '#ff7b14', life: 0.35 });
          });
          if (bp > 0.34) this._fireOnce('kg_blast', () => {
            this.sfx.playSlash(0.72, true);
            const impactPt = this.arenaMode
              ? diveEndPos.clone()
              : this.targetPos.clone();
            const impactMid = impactPt.clone().add(new THREE.Vector3(0, 1.25, 0));
            this.vfx.spawnSlashArc({ pos: impactMid, yaw: diveYaw, roll: 0.45, radius: 4.5, color: '#ff6218', coreColor: '#fff288', life: 0.44 });
            this.vfx.spawnSlashArc({ pos: impactMid, yaw: diveYaw, roll: -0.45, radius: 4.5, color: '#ffe040', coreColor: '#ffffff', life: 0.44 });
            this.vfx.spawnEnergyPillar({ pos: impactPt, radius: 2.5, height: 10.5, color: '#ff5514', coreColor: '#ffe078', life: 0.72 });
            this.vfx.spawnRing({ pos: impactPt.clone().add(new THREE.Vector3(0, 0.25, 0)), color: '#ff771c', startR: 0.5, endR: 6.5, life: 0.58 });
            this._hitTarget(ace.skillDmg[0], true, '#ff6218', {
              originPos: start3D.clone(),
              aimDir: this.lockedSkillDir.clone(),
              pushbackDir: new THREE.Vector3(hDX, 0, hDZ).normalize(),
              pushbackDist: 5.5,
              hitVolume: {
                type: 'capsule3d',
                start: start3D.clone(),
                end: end3D.clone(),
                radius: 2.55,
                endBlastPos: impactMid.clone(),
                endBlastRadius: 4.6
              }
            });
          });
        }
      } else if (ace.id === 'shizuku') {
        // SHIZUKU X-002 SKILL (3.40s): 3 Separately Aimable 3D Hex Cannon Beams!
        poseBlendSpeed = 11;
        const lift = p < 0.12 ? easeOutCubic(p / 0.12) : (p > 0.88 ? 1 - easeInOut((p - 0.88) / 0.12) : 1);
        targetRootPos.y = this.homePos.y + flyY + lift * 1.45 + Math.sin(t * 5.2) * 0.14;
        pose.hips = [-0.1, 0, 0];
        pose.torso = [-0.12 + aimPitch * 0.35, 0.12, 0];
        pose.rShoulder = [1.55 + aimPitch * 0.65, -0.08, 0.18];
        pose.rElbowX = 0.14;
        pose.lShoulder = [1.4 + aimPitch * 0.65, 0.28, -0.16];
        pose.lElbowX = 0.28;
        pose.lHipX = -0.18;
        pose.lKneeX = -0.58;
        pose.rHipX = -0.06;
        pose.rKneeX = -0.32;

        const shotNum = t < 0.96 ? 1 : (t < 1.79 ? 2 : 3);
        this.onStatus?.(`AEGIS FORTRESS · SHOT ${shotNum}/3 · HOLD SKILL TO AIM 3D`, '#38e8ff');

        this._fireOnce('ss_dome', () => {
          this.sfx.playTransform();
          this.vfx.spawnBarrierDome({ targetObj: r.root, color: '#38e8ff', life: 3.3 });
          this.vfx.spawnHexagonGround({ pos: r.root.position.clone().setY(0), radius: 2.6, startColor: '#2d7db8', endColor: '#38e8ff', life: 3.2 });
          const palmFront = r.root.position.clone().add(new THREE.Vector3(fwdX * 1.4, 1.45, fwdZ * 1.4));
          this.vfx.spawnRing({ pos: palmFront, color: '#38e8ff', startR: 0.3, endR: 2.8, life: 0.65, vertical: true });
        });

        const fireWave = (key, radius, lpDmg, heavy) => {
          this._fireOnce(key, () => {
            this.sfx.playBeam(heavy);
            const beamStart = r.root.position.clone().add(new THREE.Vector3(0, 1.45, 0));
            const shotDir = useAim ? aim3D.clone() : new THREE.Vector3().subVectors(targetMid, beamStart).normalize();
            const rawEnd = beamStart.clone().addScaledVector(shotDir, ace.skillRange);
            rawEnd.y = Math.max(0.25, rawEnd.y);
            const clippedEnd = this.resolveBeamEnd ? this.resolveBeamEnd(beamStart, shotDir, ace.skillRange, rawEnd) : rawEnd;

            const palmFront = r.root.position.clone().add(new THREE.Vector3(rightX * 0.45 + fwdX * 1.2, 1.45, rightZ * 0.45 + fwdZ * 1.2));
            this.vfx.spawnRing({ pos: palmFront, color: heavy ? '#e5b84b' : '#38e8ff', startR: 0.3, endR: heavy ? 3.2 : 2.1, life: 0.4, vertical: true });
            const emitters = [
              [0.45, 1.45, radius * 1.5, '#38e8ff'],
              [-0.45, 1.4, radius * 0.85, '#e5b84b'],
              [-1.35, 1.9, radius * 1.0, '#2d7db8'],
              [1.35, 1.9, radius * 1.0, '#2d7db8']
            ];
            emitters.forEach(([sx, sy, rad, col]) => {
              const st = r.root.position.clone().add(new THREE.Vector3(rightX * sx + fwdX * 0.6, sy, rightZ * sx + fwdZ * 0.6));
              this.vfx.spawnBeam({ start: st, end: clippedEnd, radius: rad, color: col, coreColor: '#ffffff', life: heavy ? 0.68 : 0.48 });
            });
            this.vfx.spawnRing({ pos: clippedEnd.clone(), color: '#38e8ff', startR: 0.4, endR: heavy ? 5.2 : 3.8, life: 0.52 });
            if (heavy) {
              this.vfx.spawnEnergyPillar({ pos: clippedEnd.clone().setY(Math.max(0, clippedEnd.y - 1.2)), radius: 2.2, height: 9.0, color: '#2d7db8', coreColor: '#e6fbff', life: 0.8 });
            }
            this._hitTarget(lpDmg, heavy, '#38e8ff', {
              originPos: beamStart.clone(),
              aimDir: shotDir,
              hitVolume: {
                type: 'beam3d',
                start: beamStart.clone(),
                end: clippedEnd.clone(),
                radius: heavy ? 2.65 : 2.25,
                endBlastRadius: heavy ? 3.8 : 2.8
              }
            });
            if (!this.holdingLiveSkillAim) {
              this.aimDir = null;
              this.manualAim = false;
            }
          });
        };
        if (t > 0.96) fireWave('ss_w1', 0.16, ace.skillDmg[0], false);
        if (t > 1.79) fireWave('ss_w2', 0.2, ace.skillDmg[1], false);
        if (t > 2.62) fireWave('ss_w3', 0.28, ace.skillDmg[2], true);
      } else if (ace.id === 'hayate') {
        // PICTURE 2: SKY STRIKER MANEUVER - VECTOR BLAST! (3.25s, 3 Separately Aimable 3D Mega-Cannon Shots!)
        const hGear = r.formGear.hayate;
        if (hGear) {
          hGear.weapons.forEach((w) => { w.visible = false; });
          if (hGear.vectorCannon) hGear.vectorCannon.visible = true;
          if (hGear.x004Ring) {
            hGear.x004Ring.visible = true;
            hGear.x004Ring.rotation.z += dt * (t < 1.25 ? 2.4 : 6.5);
          }
          if (hGear.vectorCards) {
            hGear.vectorCards.forEach((card, idx) => {
              const ang = card.userData.angle + this.time * (t < 1.25 ? 3.5 : 7.0);
              const rad = t < 1.25 ? (0.95 - (t / 1.25) * 0.22) : 1.05;
              card.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad, card.userData.z);
              card.rotation.z = ang;
              card.rotation.y = Math.sin(this.time * 4 + idx) * 0.4;
            });
          }
          if (hGear.muzzleCore) {
            const ms = t < 1.25 ? (0.5 + (t / 1.25) * 1.15) : (1.7 + Math.sin(t * 28) * 0.25);
            hGear.muzzleCore.scale.setScalar(ms);
          }
        }

        const chargeEnd = 1.25;
        const lift = p < 0.14 ? easeOutCubic(p / 0.14) : (p > 0.9 ? 1 - easeInOut((p - 0.9) / 0.1) : 1);
        targetRootPos.copy(this.homePos);
        targetRootPos.y = this.homePos.y + flyY + lift * 1.25 + Math.sin(t * 5.0) * 0.1;

        const beamRange = ace.skillRange || 19.0;
        const muzzlePos = r.root.position.clone().add(new THREE.Vector3(rightX * 0.34 + fwdX * 2.15, 1.48 + aim3D.y * 0.85, rightZ * 0.34 + fwdZ * 2.15));

        if (t < chargeEnd) {
          poseBlendSpeed = 13;
          const cp = t / chargeEnd;
          if (hGear?.vectorCannon) {
            const sc = easeOutCubic(Math.min(1, t / 0.28));
            hGear.vectorCannon.scale.setScalar(0.2 + sc * 0.8);
            hGear.vectorCannon.position.z = -0.35;
          }
          pose.hips = [-0.12, -0.18, 0.08];
          pose.torso = [-0.1 + aimPitch * 0.35, 0.15, -0.05];
          pose.head = [0.1, -0.08, 0];
          pose.rShoulder = [1.28 + aimPitch * 0.65, -0.25, 0.22];
          pose.rElbowX = 0.55;
          pose.lShoulder = [1.38 + aimPitch * 0.65, 0.52, -0.1];
          pose.lElbowX = 0.45;
          pose.lHipX = -0.28;
          pose.lKneeX = -0.78;
          pose.rHipX = 0.12;
          pose.rKneeX = -0.32;
          wingFlare = 0.85 + cp * 0.9;

          const rem = Math.max(0, chargeEnd - t).toFixed(2);
          this.onStatus?.(`VECTOR BLAST CHARGING · ${rem}s · HOLD SKILL TO AIM 3D`, '#a8ff3e');

          this._fireOnce('vb_chg', () => {
            this.sfx.playTransform();
            this.vfx.spawnChargeAura({ targetObj: r.root, color: '#a8ff3e', secondary: '#ffea38', life: chargeEnd });
            this.vfx.spawnRing({ pos: muzzlePos, color: '#a8ff3e', startR: 2.2, endR: 0.25, life: 0.55, vertical: true });
          });
          if (t > 0.65) this._fireOnce('vb_chg2', () => {
            this.sfx.playTransform();
            this.vfx.spawnRing({ pos: muzzlePos, color: '#ffea38', startR: 2.8, endR: 0.2, life: 0.48, vertical: true });
          });
        } else {
          poseBlendSpeed = 20;
          const bp = Math.min(1, (t - chargeEnd) / (this.stateDur - chargeEnd));
          const sinceShot = t < 1.97 ? (t - 1.25) : (t < 2.69 ? (t - 1.97) : (t - 2.69));
          const recoil = sinceShot < 0.28 ? Math.sin((sinceShot / 0.28) * Math.PI) * 0.4 : 0;
          targetRootPos.x -= fwdX * recoil * 0.7;
          targetRootPos.z -= fwdZ * recoil * 0.7;
          if (hGear?.vectorCannon) {
            hGear.vectorCannon.scale.setScalar(1.0);
            hGear.vectorCannon.position.z = -0.35 + recoil * 0.35;
          }

          pose.hips = [0.16 * recoil, -0.18, 0.08];
          pose.torso = [0.14 * recoil - 0.06 + aimPitch * 0.35, 0.15, -0.05];
          pose.rShoulder = [1.34 + aimPitch * 0.65, -0.22, 0.2];
          pose.rElbowX = 0.48;
          pose.lShoulder = [1.44 + aimPitch * 0.65, 0.48, -0.1];
          pose.lElbowX = 0.42;
          pose.lHipX = -0.32;
          pose.lKneeX = -0.82;
          pose.rHipX = 0.18;
          pose.rKneeX = -0.38;
          wingFlare = 1.95 * (1 - bp * 0.35);

          const shotIdx = t < 1.97 ? 2 : 3;
          if (t < 2.69) {
            this.onStatus?.(`VECTOR BLAST · AIM 3D SHOT ${shotIdx}/3!`, '#ffea38');
          }

          const fireVectorWave = (key, rad, lpDmg, heavy) => {
            this._fireOnce(key, () => {
              const beamOrigin = r.root.position.clone().add(new THREE.Vector3(0, 1.48, 0));
              const shotDir = useAim ? aim3D.clone() : new THREE.Vector3().subVectors(targetMid, beamOrigin).normalize();
              const rawEnd = beamOrigin.clone().addScaledVector(shotDir, beamRange);
              rawEnd.y = Math.max(0.25, rawEnd.y);
              const clippedEnd = this.resolveBeamEnd ? this.resolveBeamEnd(beamOrigin, shotDir, beamRange, rawEnd) : rawEnd;

              this.onStatus?.('VECTOR BLAST · 3D MEGA CANNON!', '#ffea38');
              this.sfx.playBeam(true);
              this.vfx.spawnRing({ pos: muzzlePos, color: '#ffea38', startR: 0.3, endR: heavy ? 4.4 : 3.0, life: 0.42, vertical: true });
              this.vfx.spawnRing({ pos: muzzlePos, color: '#a855ff', startR: 0.25, endR: heavy ? 3.5 : 2.3, life: 0.36, vertical: true });
              this.vfx.spawnBeam({ start: beamOrigin, end: clippedEnd, radius: rad, color: '#ffdd22', coreColor: '#ffffff', life: heavy ? 0.65 : 0.42 });
              this.vfx.spawnBeam({ start: beamOrigin, end: clippedEnd, radius: rad * 1.48, color: '#88ff2e', coreColor: '#fffaaa', life: heavy ? 0.58 : 0.36 });
              this.vfx.spawnRing({ pos: clippedEnd.clone(), color: '#ffdd22', startR: 0.5, endR: heavy ? 5.6 : 4.0, life: 0.52 });
              if (heavy) {
                this.vfx.spawnEnergyPillar({ pos: clippedEnd.clone().setY(Math.max(0, clippedEnd.y - 1.2)), radius: 2.5, height: 10.5, color: '#ffbe0b', coreColor: '#d4ff66', life: 0.78 });
              }
              this._hitTarget(lpDmg, heavy, '#ffdd22', {
                originPos: beamOrigin.clone(),
                aimDir: shotDir,
                hitVolume: {
                  type: 'beam3d',
                  start: beamOrigin.clone(),
                  end: clippedEnd.clone(),
                  radius: rad * 1.65 + 1.55,
                  endBlastRadius: heavy ? 4.2 : 3.0
                }
              });
              if (!this.holdingLiveSkillAim) {
                this.aimDir = null;
                this.manualAim = false;
              }
            });
          };
          fireVectorWave('vb_w1', 0.42, ace.skillDmg[0], false);
          if (t >= 1.97) fireVectorWave('vb_w2', 0.52, ace.skillDmg[1], false);
          if (t >= 2.69) fireVectorWave('vb_w3', 0.68, ace.skillDmg[2], true);
        }
      } else if (ace.id === 'kaina') {
        // KAINA SKILL (2.65s): Enlarged 5.6m Seismic Bastion Slam + 3.5s Chain Lockdown!
        const slamTime = 1.18;
        const holdEnd = 2.15;
        const stunDur = ace.chainStunDur || 3.5;
        const slamRad = ace.skillRadius || 5.6;
        const kDir = this.lockedSkillDir || new THREE.Vector3(fwdX, 0, fwdZ).normalize();
        const kLeap = this.arenaMode
          ? (useAim ? Math.min(ace.skillRange * 0.65, 7.8) : Math.min(Math.max(0, flatDist - 2.0), 7.6))
          : Math.max(0, flatDist - 2.4);
        const strikePos = this.lockedSkillTarget || new THREE.Vector3(
          this.kagariDiveStart.x + kDir.x * kLeap,
          0,
          this.kagariDiveStart.z + kDir.z * kLeap
        );

        if (t < slamTime) {
          poseBlendSpeed = 13;
          const lp = t / slamTime;
          targetRootPos.lerpVectors(this.kagariDiveStart, strikePos, easeOutCubic(lp));
          targetRootPos.y = Math.max(0, lerp(this.kagariDiveStart.y, 0, lp) + Math.sin(lp * Math.PI) * 3.1);
          pose.hips = [-0.22, 0, 0];
          pose.torso = [-0.24, 0, 0];
          pose.lShoulder = [2.35, 0.2, -0.25];
          pose.lElbowX = 0.45;
          pose.rShoulder = [2.35, -0.2, 0.25];
          pose.rElbowX = 0.45;
          pose.mechL = [1.05, 0.15, -0.15, -0.35, 0, 0, -0.95];
          pose.mechR = [1.05, -0.15, 0.15, -0.35, 0, 0, -0.95];
          this.onStatus?.('KAINA SLAM · HOLD SKILL TO AIM DIRECTION!', '#ffbb22');
          this._fireOnce('kas_ch', () => {
            this.sfx.playTransform();
            this.vfx.spawnRing({ pos: r.root.position.clone().add(new THREE.Vector3(0, 1.3, 0)), color: ace.secondary, startR: 2.2, endR: 0.3 });
          });
        } else if (t < holdEnd) {
          if (!this.lockedSkillDir) {
            this.lockedSkillDir = new THREE.Vector3(fwdX, 0, fwdZ).normalize();
            this.lockedSkillTarget = new THREE.Vector3(
              this.kagariDiveStart.x + this.lockedSkillDir.x * kLeap,
              0,
              this.kagariDiveStart.z + this.lockedSkillDir.z * kLeap
            );
          }
          const lockedDir = this.lockedSkillDir;
          const lockedStrike = this.lockedSkillTarget;
          targetRootYaw = Math.atan2(-lockedDir.x, -lockedDir.z);

          poseBlendSpeed = 20;
          targetRootPos.copy(lockedStrike);
          pose.hipsY = 0.72;
          pose.hips = [-0.26, 0, 0];
          pose.torso = [-0.56, 0, 0];
          pose.head = [0.32, 0, 0];
          pose.lHipX = 0.65;
          pose.lKneeX = -1.15;
          pose.rHipX = -0.35;
          pose.rKneeX = -0.65;
          pose.lShoulder = [1.05, 0.2, -0.2];
          pose.lElbowX = 0.35;
          pose.rShoulder = [1.05, -0.2, 0.2];
          pose.rElbowX = 0.35;
          pose.mechL = [-0.85, 0.12, -0.08, 0.35, 0, 0, -1.55];
          pose.mechR = [-0.85, -0.12, 0.08, 0.35, 0, 0, -1.55];

          this._fireOnce('kas_slam', () => {
            this.onStatus?.(`SEISMIC BASTION · CHAIN LOCKDOWN ${stunDur.toFixed(1)}s!`, '#ffbb22');
            this.sfx.playImpact(true);
            const cagePt = lockedStrike.clone().add(new THREE.Vector3(lockedDir.x * 2.1, 0, lockedDir.z * 2.1));
            // Enlarged 8-pillar golden cage + wide 7.4m shockwave matching the 5.6m hit radius!
            this.vfx.spawnPillarCage({ center: cagePt, radius: 4.1, count: 8, color: ace.primary, life: 1.85 });
            this.vfx.spawnRing({ pos: cagePt.clone().add(new THREE.Vector3(0, 0.2, 0)), color: ace.secondary, startR: 0.6, endR: 7.4, life: 0.72 });
            this._hitTarget(ace.skillDmg[0], true, ace.secondary, {
              originPos: this.kagariDiveStart.clone().add(new THREE.Vector3(0, 1.25, 0)),
              aimDir: lockedDir.clone(),
              chainRootDur: stunDur,
              hitVolume: {
                type: 'sphere3d',
                center: cagePt.clone().add(new THREE.Vector3(0, 1.2, 0)),
                radius: slamRad,
                maxHeightAboveCenter: 3.1
              }
            });
          });
        } else {
          poseBlendSpeed = 11;
          const lockedStrike = this.lockedSkillTarget || strikePos;
          const bp = (t - holdEnd) / (this.stateDur - holdEnd);
          targetRootPos.lerpVectors(lockedStrike, this.kagariDiveStart, easeInOut(bp));
        }
      } else {
        // =ZERO SKILL (3.55s): 3D Raye & Roze Split Assault (hits ground OR flying targets where slashes strike!)
        this._ensureSplitClones();
        const raye = this.rayeClone;
        const roze = this.rozeClone;

        const invColor = RED_COLOR.clone().lerp(WHITE_COLOR, easeInOut(p));
        if (r.invulnAura) {
          r.invulnAura.visible = true;
          r.invulnAura.rotation.y += dt * 3.4;
          r.invulnShellMat.color.copy(invColor);
          r.invulnRingMat.color.copy(invColor);
        }
        if (raye?.invulnRingMat && roze?.invulnRingMat) {
          raye.invulnRingMat.color.copy(invColor);
          roze.invulnRingMat.color.copy(invColor);
          raye.invulnRing.rotation.z += dt * 4.5;
          roze.invulnRing.rotation.z -= dt * 4.5;
        }

        const divideTime = 0.78;
        const flankEnd = 1.15;
        const strikeEnd = 1.88;
        const jumpStart = 2.50;
        const airMergeTime = 3.05;
        const airApexPos = this.homePos.clone().add(new THREE.Vector3(0, flyY + 3.65, 0));

        if (t < divideTime) {
          poseBlendSpeed = 13;
          targetRootPos.copy(this.homePos);
          targetRootPos.y = this.homePos.y + flyY;
          r.root.visible = true;
          pose.torso = [-0.12, 0, 0];
          pose.rShoulder = [2.15, -0.2, 0.35];
          pose.rElbowX = 0.25;
          pose.lShoulder = [1.15, 0.2, -0.6];
          pose.lElbowX = 0.45;
          this.onStatus?.('HEXAGON DIVIDE · HOLD SKILL TO AIM 3D!', '#ff1a35');
          this._fireOnce('zs_hex_start', () => {
            this.sfx.playTransform();
            this.vfx.spawnHexagonGround({
              pos: this.homePos.clone().setY(flyY),
              radius: 2.5,
              startColor: '#ff1a35',
              endColor: '#ffffff',
              life: divideTime + 0.08
            });
            this.vfx.spawnRing({ pos: r.root.position.clone().add(new THREE.Vector3(0, 1.25, 0)), color: '#ff1a35', startR: 0.3, endR: 3.2, life: 0.45 });
          });
        } else if (t < airMergeTime) {
          r.root.visible = false;

          if (t >= flankEnd && !this.lockedSkillDir) {
            this.lockedSkillDir = aim3D.clone().normalize();
            const strikeRange = useAim
              ? Math.min(ace.skillRange * 0.85, Math.max(6.5, flatDist))
              : Math.min(ace.skillRange, flatDist);
            const baseStart = new THREE.Vector3(this.homePos.x, this.homePos.y + flyY, this.homePos.z);
            this.lockedSkillTarget = useAim
              ? new THREE.Vector3(
                baseStart.x + this.lockedSkillDir.x * strikeRange,
                Math.max(0, Math.min(5.6, baseStart.y + this.lockedSkillDir.y * strikeRange)),
                baseStart.z + this.lockedSkillDir.z * strikeRange
              )
              : this.targetPos.clone();
          }
          const zDir = this.lockedSkillDir || aim3D.clone().normalize();
          const zhLen = Math.hypot(zDir.x, zDir.z) || 1;
          const zHX = zDir.x / zhLen;
          const zHZ = zDir.z / zhLen;
          const zRightX = -zHZ;
          const zRightZ = zHX;
          const zYaw = Math.atan2(-zHX, -zHZ);
          const zStrikeCenter = this.lockedSkillTarget || this.targetPos.clone();
          const baseOrigin = new THREE.Vector3(this.homePos.x, this.homePos.y + flyY, this.homePos.z);

          if (raye && roze) {
            raye.root.visible = true;
            roze.root.visible = true;

            this._fireOnce('zs_split_pop', () => {
              this.onStatus?.('INVULNERABLE · RAYE & ROZE 3D ASSAULT!', '#ff5a6e');
              this.sfx.playDash();
              this.vfx.spawnSparks({ pos: baseOrigin.clone().add(new THREE.Vector3(0, 1.2, 0)), color: '#ffffff', count: 16, speed: 9 });
              this.vfx.spawnSparks({ pos: baseOrigin.clone().add(new THREE.Vector3(0, 1.2, 0)), color: '#ff1a35', count: 16, speed: 9 });
            });

            const leftFlank = baseOrigin.clone().add(new THREE.Vector3(-zRightX * 2.1, 0, -zRightZ * 2.1));
            const rightFlank = baseOrigin.clone().add(new THREE.Vector3(zRightX * 2.1, 0, zRightZ * 2.1));
            const rayeStrike = zStrikeCenter.clone().add(new THREE.Vector3(-zRightX * 1.5 - zHX * 1.2, 0.2, -zRightZ * 1.5 - zHZ * 1.2));
            const rozeStrike = zStrikeCenter.clone().add(new THREE.Vector3(zRightX * 1.5 - zHX * 1.2, 0.2, zRightZ * 1.5 - zHZ * 1.2));
            const rayeCross = zStrikeCenter.clone().add(new THREE.Vector3(zRightX * 1.8 + zHX * 1.1, 0.45, zRightZ * 1.8 + zHZ * 1.1));
            const rozeCross = zStrikeCenter.clone().add(new THREE.Vector3(-zRightX * 1.8 + zHX * 1.1, 0.45, -zRightZ * 1.8 + zHZ * 1.1));

            if (t < flankEnd) {
              const p1 = easeOutCubic((t - divideTime) / (flankEnd - divideTime));
              raye.root.position.lerpVectors(baseOrigin, leftFlank, p1);
              roze.root.position.lerpVectors(baseOrigin, rightFlank, p1);
              this._poseCloneRunAndSlash(raye, 'run', 0, dt);
              this._poseCloneRunAndSlash(roze, 'run', 0, dt);
            } else if (t < strikeEnd) {
              const p2 = easeOutCubic((t - flankEnd) / (strikeEnd - flankEnd));
              raye.root.position.lerpVectors(leftFlank, rayeStrike, p2);
              roze.root.position.lerpVectors(rightFlank, rozeStrike, p2);
              this._poseCloneRunAndSlash(raye, 'slash', lerp(-1.1, 1.1, p2), dt);
              this._poseCloneRunAndSlash(roze, 'slash', lerp(1.1, -1.1, p2), dt);
            } else if (t < jumpStart) {
              const p3 = easeInOut((t - strikeEnd) / (jumpStart - strikeEnd));
              raye.root.position.lerpVectors(rayeStrike, rayeCross, p3);
              roze.root.position.lerpVectors(rozeStrike, rozeCross, p3);
              raye.root.position.y += Math.sin(p3 * Math.PI) * 1.05;
              roze.root.position.y += Math.sin(p3 * Math.PI) * 1.05;
              this._poseCloneRunAndSlash(raye, 'slash', lerp(-1.2, 1.3, p3), dt);
              this._poseCloneRunAndSlash(roze, 'slash', lerp(1.2, -1.3, p3), dt);
            } else {
              this._fireOnce('zs_air_jump', () => {
                this.onStatus?.('AIR-JUMP RECOMBINE · INVULNERABLE!', '#ffd4da');
                this.sfx.playDash();
                this.vfx.spawnRing({ pos: rayeCross.clone(), color: '#ffffff', startR: 0.2, endR: 1.8, life: 0.35 });
                this.vfx.spawnRing({ pos: rozeCross.clone(), color: '#ff1a35', startR: 0.2, endR: 1.8, life: 0.35 });
              });
              const jp = easeInOut((t - jumpStart) / (airMergeTime - jumpStart));
              raye.root.position.lerpVectors(rayeCross, airApexPos, jp);
              roze.root.position.lerpVectors(rozeCross, airApexPos, jp);
              const arcBoost = Math.sin(jp * Math.PI) * 1.5;
              raye.root.position.y += arcBoost;
              roze.root.position.y += arcBoost;
              this._poseCloneRunAndSlash(raye, 'jump', 0, dt);
              this._poseCloneRunAndSlash(roze, 'jump', 0, dt);
            }

            const aimClone = (clone, lookPt) => {
              const dx = lookPt.x - clone.root.position.x;
              const dz = lookPt.z - clone.root.position.z;
              clone.root.rotation.y = dampAngle(clone.root.rotation.y, Math.atan2(-dx, -dz), 14, dt);
            };
            const focusPt = t < jumpStart ? zStrikeCenter : airApexPos;
            aimClone(raye, focusPt);
            aimClone(roze, focusPt);
          }

          const tp = zStrikeCenter.clone().add(new THREE.Vector3(0, 1.25, 0));
          if (t > 1.40) this._fireOnce('zs_hit_raye', () => {
            this.sfx.playSlash(1.3);
            this.vfx.spawnSwordRibbon({ pos: tp, yaw: zYaw + 0.35, roll: 0.45, radius: 3.4, color: '#ffffff', secondary: '#a8dcff', coreColor: '#ffffff', life: 0.34, spinDir: 1 });
            this._hitTarget(ace.skillDmg[0], false, '#ffffff', {
              aimDir: zDir.clone(),
              hitVolume: { type: 'sphere3d', center: tp.clone(), radius: 4.1 }
            });
          });
          if (t > 1.70) this._fireOnce('zs_hit_roze', () => {
            this.sfx.playSlash(1.15);
            this.vfx.spawnSwordRibbon({ pos: tp, yaw: zYaw - 0.35, roll: -0.45, radius: 3.4, color: '#ff1a35', secondary: '#ffffff', coreColor: '#ffd4da', life: 0.34, spinDir: -1 });
            this._hitTarget(ace.skillDmg[1], false, '#ff1a35', {
              aimDir: zDir.clone(),
              hitVolume: { type: 'sphere3d', center: tp.clone(), radius: 4.1 }
            });
          });
          if (t > 2.15) this._fireOnce('zs_hit_dual', () => {
            this.onStatus?.('RAYE & ROZE DUAL FINISHER!', '#ff1a35');
            this.sfx.playSlash(0.78, true);
            this.sfx.playBeam(true);
            this.vfx.spawnSwordRibbon({ pos: tp, yaw: zYaw, roll: 0.78, radius: 4.4, color: '#ffffff', secondary: '#ff1a35', coreColor: '#ffffff', life: 0.46, spinDir: 1 });
            this.vfx.spawnSwordRibbon({ pos: tp, yaw: zYaw, roll: -0.78, radius: 4.4, color: '#ff1a35', secondary: '#ffffff', coreColor: '#ffffff', life: 0.46, spinDir: -1 });
            this.vfx.spawnEnergyPillar({ pos: zStrikeCenter.clone(), radius: 2.2, height: 10.5, color: '#ff1a35', coreColor: '#ffffff', life: 0.78 });
            this.vfx.spawnRing({ pos: zStrikeCenter.clone().add(new THREE.Vector3(0, 0.25, 0)), color: '#ffffff', startR: 0.4, endR: 6.4, life: 0.62 });
            this._hitTarget(ace.skillDmg[2], true, '#ff1a35', {
              aimDir: zDir.clone(),
              hitVolume: { type: 'sphere3d', center: tp.clone(), radius: 5.0 }
            });
          });
        } else {
          poseBlendSpeed = 12;
          this._fireOnce('zs_recombine', () => {
            if (raye) raye.root.visible = false;
            if (roze) roze.root.visible = false;
            r.root.visible = true;
            r.root.position.copy(airApexPos);
            this.onStatus?.('AIR MERGE COMPLETE · =ZERO (WHITE SHIELD)', '#ffffff');
            this.sfx.playTransform();
            this.vfx.spawnRing({ pos: airApexPos.clone().add(new THREE.Vector3(0, 1.1, 0)), color: '#ffffff', startR: 0.3, endR: 4.0, life: 0.5, vertical: true });
            this.vfx.spawnRing({ pos: airApexPos.clone().add(new THREE.Vector3(0, 1.1, 0)), color: '#ff1a35', startR: 0.3, endR: 3.2, life: 0.45 });
            this.vfx.spawnSparks({ pos: airApexPos.clone().add(new THREE.Vector3(0, 1.1, 0)), color: '#ffffff', count: 22, speed: 10, life: 0.45 });
          });
          r.root.visible = true;
          const lp = easeInOut((t - airMergeTime) / (this.stateDur - airMergeTime));
          targetRootPos.lerpVectors(airApexPos, this.homePos, lp);
          pose.hips = [-0.12 * (1 - lp), 0, 0];
          pose.rShoulder = [0.5, -0.2, 0.4];
          pose.rElbowX = 0.55;
          pose.lShoulder = [0.4, 0.2, -0.4];
          pose.lElbowX = 0.55;
          pose.lHipX = -0.2 * (1 - lp);
          pose.lKneeX = -0.5 * (1 - lp);
          pose.rHipX = 0.1 * (1 - lp);
          pose.rKneeX = -0.25 * (1 - lp);
        }
      }

      if (p >= 1) {
        this._hideSplitClones();
        this._enterState(this.isFlyingMode ? 'fly' : 'idle', 0, 0.22);
      }
    }

    // Apply silky-smooth exponential pose blending across ALL joints (zero abrupt pops!)
    this._applySmoothedPose(pose, dt, poseBlendSpeed);

    // Smoothly damp root world position & yaw
    const posAlpha = 1 - Math.exp(-posBlendSpeed * dt);
    r.root.position.lerp(targetRootPos, posAlpha);
    r.root.rotation.y = dampAngle(r.root.rotation.y, targetRootYaw, 12, dt);

    this._animateFunnelsAndWings(dt, wingFlare);
  }
}
