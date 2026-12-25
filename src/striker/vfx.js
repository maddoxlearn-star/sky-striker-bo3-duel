import * as THREE from 'three';

// Crisp 3D anime combat VFX system
// Includes slash arcs, laser beams, flame pillars, cryo rings, seismic pillars,
// glowing chain lockdown, ground hexagon divide circuit, ninja smoke poofs,
// charge auras, heal pulses, shield breaks, afterimages, and link circuits.

export class VFXManager {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.shakeTime = 0;
    this.shakeAmp = 0;
    this.hitStopTimer = 0;
  }

  triggerShake(amp = 0.22, dur = 0.16) {
    this.shakeAmp = Math.max(this.shakeAmp, amp);
    this.shakeTime = Math.max(this.shakeTime, dur);
  }

  triggerHitStop(dur = 0.045) {
    this.hitStopTimer = Math.max(this.hitStopTimer, dur);
  }

  // Sweeping glowing crescent sword slash arc
  spawnSlashArc({ pos, yaw = 0, roll = 0, pitch = 0, radius = 2.4, color = '#ff6218', coreColor = '#fff2d0', life = 0.24 }) {
    const grp = new THREE.Group();
    grp.position.copy(pos);
    grp.rotation.order = 'YXZ';
    grp.rotation.set(pitch, yaw, roll);

    const outerGeo = new THREE.RingGeometry(radius * 0.56, radius, 24, 1, -Math.PI * 0.52, Math.PI * 1.04);
    const outerMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const outer = new THREE.Mesh(outerGeo, outerMat);
    outer.rotation.x = -Math.PI / 2;

    const innerGeo = new THREE.RingGeometry(radius * 0.78, radius * 0.96, 24, 1, -Math.PI * 0.45, Math.PI * 0.9);
    const innerMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.rotation.x = -Math.PI / 2;
    inner.position.y = 0.02;

    grp.add(outer, inner);
    this.scene.add(grp);

    this.items.push({
      obj: grp,
      mats: [outerMat, innerMat],
      geos: [outerGeo, innerGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        grp.scale.setScalar(0.85 + p * 0.55);
        grp.rotateY(dt * 4.5);
        outerMat.opacity = (1 - p) * 0.9;
        innerMat.opacity = (1 - p) * 0.98;
      }
    });
  }

  // Fancy Multi-Layer Sword Color Ribbon Trace (Kagari Orange-Flame, Hayate Emerald-Wind, =Zero Crimson-White!)
  spawnSwordRibbon({
    pos,
    yaw = 0,
    roll = 0,
    pitch = 0,
    radius = 2.9,
    arcSpan = Math.PI * 1.28,
    color = '#ff6218',
    secondary = '#ffbb24',
    coreColor = '#ffffff',
    life = 0.36,
    spinDir = 1
  }) {
    const grp = new THREE.Group();
    grp.position.copy(pos);
    grp.rotation.order = 'YXZ';
    grp.rotation.set(pitch, yaw, roll);

    const startAng = -arcSpan * 0.5;
    // Wide outer glowing color trace
    const wideGeo = new THREE.RingGeometry(radius * 0.36, radius * 1.12, 32, 1, startAng, arcSpan);
    const wideMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const wideMesh = new THREE.Mesh(wideGeo, wideMat);
    wideMesh.rotation.x = -Math.PI / 2;

    // Saturated secondary gradient ribbon band
    const midGeo = new THREE.RingGeometry(radius * 0.62, radius * 1.04, 32, 1, startAng + 0.08, arcSpan * 0.88);
    const midMat = new THREE.MeshBasicMaterial({
      color: secondary,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const midMesh = new THREE.Mesh(midGeo, midMat);
    midMesh.rotation.x = -Math.PI / 2;
    midMesh.position.y = 0.025;

    // Razor-sharp glowing cutting edge core
    const edgeGeo = new THREE.RingGeometry(radius * 0.9, radius * 1.03, 32, 1, startAng + 0.14, arcSpan * 0.78);
    const edgeMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.98,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
    edgeMesh.rotation.x = -Math.PI / 2;
    edgeMesh.position.y = 0.045;

    // Subtle 3D tilted energy wake ribbon for volumetric depth from every TPS camera angle!
    const wakeGeo = new THREE.RingGeometry(radius * 0.68, radius * 1.02, 24, 1, startAng + 0.1, arcSpan * 0.84);
    const wakeMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const wakeMesh = new THREE.Mesh(wakeGeo, wakeMat);
    wakeMesh.rotation.x = -Math.PI / 2 + 0.28;
    wakeMesh.position.y = 0.06;

    grp.add(wideMesh, midMesh, edgeMesh, wakeMesh);
    this.scene.add(grp);

    // Trailing energy streaks along the outer sword arc!
    const streakGeo = new THREE.OctahedronGeometry(0.085, 0);
    const streakMat = new THREE.MeshBasicMaterial({
      color: secondary,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const streaks = [];
    for (let i = 0; i < 9; i++) {
      const a = startAng + (i / 8) * arcSpan;
      const m = new THREE.Mesh(streakGeo, streakMat);
      const rPos = radius * (0.86 + (i % 3) * 0.09);
      m.position.set(Math.cos(a) * rPos, (Math.random() - 0.5) * 0.18, -Math.sin(a) * rPos);
      m.scale.set(1.6, 0.7, 0.7);
      grp.add(m);
      streaks.push({ mesh: m, ang: a, speed: 1.4 + Math.random() * 1.6 });
    }

    this.items.push({
      obj: grp,
      mats: [wideMat, midMat, edgeMat, wakeMat, streakMat],
      geos: [wideGeo, midGeo, edgeGeo, wakeGeo, streakGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        const sc = 0.8 + Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.5) * 0.45 + p * 0.18;
        grp.scale.setScalar(sc);
        grp.rotateY(dt * 6.2 * spinDir);
        const fade = Math.pow(1 - p, 1.35);
        wideMat.opacity = fade * 0.78;
        midMat.opacity = fade * 0.92;
        edgeMat.opacity = Math.max(0, (1 - p * 1.15)) * 0.98;
        wakeMat.opacity = fade * 0.55;
        streakMat.opacity = fade * 0.95;
        streaks.forEach((st) => {
          st.mesh.position.x += Math.cos(st.ang) * st.speed * dt;
          st.mesh.position.z -= Math.sin(st.ang) * st.speed * dt;
        });
      }
    });
  }

  // Colored Jet Fuel Exhaust Trail Particles behind flying heroes
  spawnJetExhaustPuff({ pos, vel, color = '#ff7a18', coreColor = '#ffffff', size = 0.17, life = 0.26 }) {
    const grp = new THREE.Group();
    grp.position.copy(pos);

    const outerGeo = new THREE.SphereGeometry(size, 7, 7);
    const outerMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const coreGeo = new THREE.SphereGeometry(size * 0.48, 6, 6);
    const coreMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    grp.add(new THREE.Mesh(outerGeo, outerMat), new THREE.Mesh(coreGeo, coreMat));
    this.scene.add(grp);

    const v = vel ? vel.clone() : new THREE.Vector3(0, -1.6, 0);
    this.items.push({
      obj: grp,
      mats: [outerMat, coreMat],
      geos: [outerGeo, coreGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        grp.position.addScaledVector(v, dt);
        grp.scale.setScalar(1 + p * 0.95);
        outerMat.opacity = (1 - p) * 0.78;
        coreMat.opacity = (1 - p) * 0.92;
      }
    });
  }

  // Expanding or contracting shockwave / magic ring
  spawnRing({ pos, color = '#00e5ff', startR = 0.4, endR = 4.2, life = 0.38, vertical = false }) {
    const geo = new THREE.TorusGeometry(1, 0.08, 8, 28);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    if (!vertical) mesh.rotation.x = Math.PI / 2;
    mesh.scale.setScalar(startR);
    this.scene.add(mesh);

    this.items.push({
      obj: mesh,
      mats: [mat],
      geos: [geo],
      life,
      maxLife: life,
      update: (p) => {
        const ease = 1 - Math.pow(1 - p, 3);
        mesh.scale.setScalar(startR + (endR - startR) * ease);
        mat.opacity = (1 - p) * 0.88;
      }
    });
  }

  // Glowing 3D Hexagon Ground Circuit (=Zero Skill Activation until she divides!)
  spawnHexagonGround({ pos, radius = 2.45, startColor = '#ff1a35', endColor = '#ffffff', life = 0.58 }) {
    const grp = new THREE.Group();
    grp.position.set(pos.x, pos.y + 0.08, pos.z);

    const cStart = new THREE.Color(startColor);
    const cEnd = new THREE.Color(endColor);

    const outerGeo = new THREE.RingGeometry(radius * 0.86, radius, 6);
    const outerMat = new THREE.MeshBasicMaterial({
      color: startColor,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const outer = new THREE.Mesh(outerGeo, outerMat);
    outer.rotation.x = -Math.PI / 2;

    const innerGeo = new THREE.RingGeometry(radius * 0.52, radius * 0.62, 6);
    const innerMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.rotation.x = -Math.PI / 2;
    inner.position.y = 0.02;

    const borderGeo = new THREE.TorusGeometry(radius * 0.94, 0.05, 6, 6);
    const borderMat = new THREE.MeshBasicMaterial({
      color: startColor,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const border = new THREE.Mesh(borderGeo, borderMat);
    border.rotation.x = Math.PI / 2;
    border.position.y = 0.03;

    // 6 glowing radial hex vertices pillars rising subtly from each corner
    const spokeGeo = new THREE.BoxGeometry(0.06, 0.04, radius * 0.88);
    const spokeMat = new THREE.MeshBasicMaterial({
      color: startColor,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spoke = new THREE.Mesh(spokeGeo, spokeMat);
      spoke.rotation.y = a;
      spoke.position.set(Math.sin(a) * radius * 0.44, 0.02, Math.cos(a) * radius * 0.44);
      grp.add(spoke);
    }

    grp.add(outer, inner, border);
    this.scene.add(grp);

    this.items.push({
      obj: grp,
      mats: [outerMat, innerMat, borderMat, spokeMat],
      geos: [outerGeo, innerGeo, borderGeo, spokeGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        const grow = p < 0.2 ? (0.35 + (p / 0.2) * 0.65) : (1.0 + p * 0.14);
        grp.scale.setScalar(grow);
        outer.rotation.z += dt * 2.2;
        border.rotation.z += dt * 2.2;
        inner.rotation.z -= dt * 3.4;
        const curColor = cStart.clone().lerp(cEnd, p * 0.55);
        outerMat.color.copy(curColor);
        borderMat.color.copy(curColor);
        spokeMat.color.copy(curColor);
        const fade = p > 0.82 ? (1 - p) / 0.18 : 1;
        outerMat.opacity = fade * 0.95;
        innerMat.opacity = fade * 0.88;
        borderMat.opacity = fade * 0.95;
        spokeMat.opacity = fade * 0.78;
      }
    });
  }

  // Glowing 3D energy laser beam
  spawnBeam({ start, end, radius = 0.16, color = '#00e5ff', coreColor = '#ffffff', life = 0.28 }) {
    const dir = new THREE.Vector3().subVectors(end, start);
    const dist = Math.max(0.2, dir.length());
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

    const grp = new THREE.Group();
    grp.position.copy(mid);
    grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());

    const outerGeo = new THREE.CylinderGeometry(radius, radius * 1.15, dist, 12, 1, true);
    const outerMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const coreGeo = new THREE.CylinderGeometry(radius * 0.42, radius * 0.42, dist, 10);
    const coreMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    grp.add(new THREE.Mesh(outerGeo, outerMat), new THREE.Mesh(coreGeo, coreMat));
    this.scene.add(grp);

    this.items.push({
      obj: grp,
      mats: [outerMat, coreMat],
      geos: [outerGeo, coreGeo],
      life,
      maxLife: life,
      update: (p) => {
        const w = p < 0.2 ? (0.4 + p * 3) : (1 - (p - 0.2) / 0.8);
        grp.scale.set(Math.max(0.05, w), 1, Math.max(0.05, w));
        outerMat.opacity = Math.max(0, (1 - p) * 0.82);
        coreMat.opacity = Math.max(0, (1 - p) * 0.98);
      }
    });
  }

  // Rising Flame Pillar / Wind Vortex / Light Burst Column
  spawnEnergyPillar({ pos, radius = 1.6, height = 8, color = '#ff6218', coreColor = '#ffdd66', life = 0.65 }) {
    const grp = new THREE.Group();
    grp.position.copy(pos);

    const outerGeo = new THREE.CylinderGeometry(radius * 0.7, radius * 1.25, height, 14, 1, true);
    outerGeo.translate(0, height / 2, 0);
    const outerMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const coreGeo = new THREE.CylinderGeometry(radius * 0.35, radius * 0.6, height * 0.92, 10, 1, true);
    coreGeo.translate(0, height * 0.46, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    grp.add(new THREE.Mesh(outerGeo, outerMat), new THREE.Mesh(coreGeo, coreMat));
    this.scene.add(grp);

    this.items.push({
      obj: grp,
      mats: [outerMat, coreMat],
      geos: [outerGeo, coreGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        grp.rotation.y += dt * 7;
        const grow = p < 0.25 ? (p / 0.25) : 1;
        const shrink = p > 0.65 ? (1 - (p - 0.65) / 0.35) : 1;
        grp.scale.set(0.6 + grow * 0.5, Math.max(0.05, grow * shrink), 0.6 + grow * 0.5);
        outerMat.opacity = Math.max(0, (1 - p) * 0.8);
        coreMat.opacity = Math.max(0, (1 - p) * 0.95);
      }
    });
  }

  // Rising Golden Seismic Pillars Cage (Kaina Skill)
  spawnPillarCage({ center, radius = 2.6, count = 6, color = '#ffbb22', life = 1.15 }) {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      const geo = new THREE.BoxGeometry(0.5, 4.2, 0.5);
      geo.translate(0, 2.1, 0);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: '#ff8800',
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.92,
        roughness: 0.25
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(center.x + Math.cos(ang) * radius, center.y, center.z + Math.sin(ang) * radius);
      mesh.rotation.y = -ang;
      mesh.rotation.z = -0.18;
      this.scene.add(mesh);

      this.items.push({
        obj: mesh,
        mats: [mat],
        geos: [geo],
        life,
        maxLife: life,
        update: (p) => {
          const rise = p < 0.16 ? (p / 0.16) : 1;
          const fade = p > 0.72 ? (1 - (p - 0.72) / 0.28) : 1;
          mesh.scale.set(1, Math.max(0.05, rise), 1);
          mat.opacity = Math.max(0, fade * 0.92);
        }
      });
    }
  }

  // Glowing 3D Restraining Chains Wrapping the Immobilized Opponent (Kaina Skill 1.0s Root!)
  spawnChainBind({ targetObj, color = '#ffbb22', life = 1.0 }) {
    const grp = new THREE.Group();
    grp.position.set(0, 0, 0);

    const linkGeo = new THREE.TorusGeometry(0.11, 0.032, 6, 10);
    const chainMat = new THREE.MeshStandardMaterial({
      color,
      emissive: '#ff9900',
      emissiveIntensity: 1.25,
      roughness: 0.25,
      metalness: 0.75,
      transparent: true,
      opacity: 0.96
    });
    const ringGeo = new THREE.TorusGeometry(0.82, 0.04, 8, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#ffe57a',
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const coils = [
      { y: 0.72, rx: 0.28, rz: 0.22, r: 0.66 },
      { y: 1.18, rx: -0.32, rz: -0.25, r: 0.72 },
      { y: 1.56, rx: 0.18, rz: -0.18, r: 0.62 }
    ];
    coils.forEach((c) => {
      const coil = new THREE.Group();
      coil.position.y = c.y;
      coil.rotation.set(c.rx, 0, c.rz);
      const numLinks = 14;
      for (let i = 0; i < numLinks; i++) {
        const a = (i / numLinks) * Math.PI * 2;
        const link = new THREE.Mesh(linkGeo, chainMat);
        link.position.set(Math.cos(a) * c.r, 0, Math.sin(a) * c.r);
        link.rotation.y = -a;
        if (i % 2 === 0) link.rotation.x = Math.PI / 2;
        coil.add(link);
      }
      grp.add(coil);
    });

    const anchorGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.55, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const anchor = new THREE.Mesh(anchorGeo, chainMat);
      anchor.position.set(Math.cos(a) * 0.92, 0.62, Math.sin(a) * 0.92);
      anchor.rotation.z = Math.cos(a) * 0.45;
      anchor.rotation.x = -Math.sin(a) * 0.45;
      grp.add(anchor);
    }

    const baseSeal = new THREE.Mesh(ringGeo, ringMat);
    baseSeal.rotation.x = Math.PI / 2;
    baseSeal.position.y = 0.08;
    grp.add(baseSeal);

    targetObj.add(grp);

    this.items.push({
      obj: grp,
      parent: targetObj,
      mats: [chainMat, ringMat],
      geos: [linkGeo, ringGeo, anchorGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        const snap = p < 0.12 ? (1.35 - (p / 0.12) * 0.35) : 1.0;
        grp.scale.setScalar(snap);
        baseSeal.rotation.z += dt * 3.2;
        if (p > 0.85) {
          const fade = (1 - p) / 0.15;
          chainMat.opacity = fade * 0.96;
          ringMat.opacity = fade * 0.85;
        }
      }
    });
  }

  // Stationary Charge / Seal Aura (Kagari Fire Charge & Hayate 1.25s Ninja Seal!)
  spawnChargeAura({ targetObj, color = '#ff6218', secondary = '#ffbb24', life = 2.0 }) {
    const grp = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(1.35, 0.055, 8, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const innerGeo = new THREE.TorusGeometry(0.9, 0.04, 8, 24);
    const innerMat = new THREE.MeshBasicMaterial({
      color: secondary,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const coneGeo = new THREE.CylinderGeometry(1.15, 0.4, 2.3, 12, 1, true);
    coneGeo.translate(0, 1.15, 0);
    const coneMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const outer = new THREE.Mesh(ringGeo, ringMat);
    outer.rotation.x = Math.PI / 2;
    outer.position.y = 0.12;
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.rotation.x = Math.PI / 2;
    inner.position.y = 0.25;
    const cone = new THREE.Mesh(coneGeo, coneMat);

    grp.add(outer, inner, cone);
    targetObj.add(grp);

    this.items.push({
      obj: grp,
      parent: targetObj,
      mats: [ringMat, innerMat, coneMat],
      geos: [ringGeo, innerGeo, coneGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        outer.rotation.z += dt * (2.5 + p * 6.5);
        inner.rotation.z -= dt * (4.0 + p * 8.0);
        cone.rotation.y += dt * (3.5 + p * 7.0);
        const pulse = 1 + Math.sin(p * Math.PI * 10) * 0.08 + p * 0.25;
        outer.scale.setScalar(pulse);
        inner.scale.setScalar(1.25 - p * 0.45);
        cone.scale.set(0.75 + p * 0.45, 0.7 + p * 0.6, 0.75 + p * 0.45);
        coneMat.opacity = 0.2 + p * 0.35;
      }
    });
  }

  // Soft rising Heal Pulse (Kaina passive HP regen)
  spawnHealPulse({ targetObj, color = '#5cff9d', life = 0.75 }) {
    const geo = new THREE.TorusGeometry(0.92, 0.04, 8, 28);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const ring = new THREE.Mesh(geo, mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.15;
    targetObj.add(ring);

    this.items.push({
      obj: ring,
      parent: targetObj,
      mats: [mat],
      geos: [geo],
      life,
      maxLife: life,
      update: (p) => {
        ring.position.y = 0.15 + p * 1.95;
        ring.scale.setScalar(0.85 + Math.sin(p * Math.PI) * 0.25);
        mat.opacity = (1 - p) * 0.85;
      }
    });
  }

  // Signature Elemental Death VFX per Link Ace
  spawnDeathBurst({ pos, aceId = 'kagari' }) {
    const mid = pos.clone().add(new THREE.Vector3(0, 1.1, 0));
    const ground = pos.clone().add(new THREE.Vector3(0, 0.18, 0));
    if (aceId === 'kagari') {
      // Rising fiery orange embers & fading inferno ring
      this.spawnRing({ pos: ground, color: '#ff6218', startR: 0.4, endR: 3.6, life: 0.75 });
      this.spawnSparks({ pos: mid, color: '#ff7b14', count: 24, speed: 6.5, life: 0.85 });
      this.spawnSparks({ pos: mid, color: '#ffbb24', count: 14, speed: 4.5, life: 0.95 });
    } else if (aceId === 'shizuku') {
      // Crystalline blue cryo-barrier shatter
      this.spawnRing({ pos: mid, color: '#38d9ff', startR: 0.6, endR: 3.4, life: 0.65, vertical: true });
      this.spawnRing({ pos: ground, color: '#1e90ff', startR: 0.3, endR: 3.8, life: 0.75 });
      this.spawnSparks({ pos: mid, color: '#88f0ff', count: 28, speed: 7.5, life: 0.75 });
    } else if (aceId === 'hayate') {
      // Ninja smoke dissolve + emerald wind spiral
      this.spawnSmokePoof({ pos, color: '#9effd2', count: 14, life: 0.75 });
      this.spawnRing({ pos: ground, color: '#16d97a', startR: 0.3, endR: 3.5, life: 0.6 });
      this.spawnSparks({ pos: mid, color: '#a8ff3e', count: 18, speed: 8.0, life: 0.65 });
    } else if (aceId === 'kaina') {
      // Heavy mechanical ground crash dust & amber overload sparks
      this.spawnRing({ pos: ground, color: '#f5a616', startR: 0.5, endR: 4.6, life: 0.65 });
      this.spawnSmokePoof({ pos, color: '#e6cf9c', count: 10, life: 0.6 });
      this.spawnSparks({ pos: mid, color: '#ffe055', count: 20, speed: 7.0, life: 0.7 });
    } else {
      // =Zero Link-2 White & Crimson Radiant Desync
      this.spawnRing({ pos: mid, color: '#ffffff', startR: 0.3, endR: 4.2, life: 0.8, vertical: true });
      this.spawnRing({ pos: ground, color: '#ff1a35', startR: 0.4, endR: 4.0, life: 0.85 });
      this.spawnSparks({ pos: mid, color: '#ffffff', count: 22, speed: 6.5, life: 0.9 });
      this.spawnSparks({ pos: mid, color: '#ff1a35', count: 16, speed: 5.5, life: 0.85 });
    }
  }

  // Exploding 3D Crystal Shards when a destructible obstacle breaks!
  spawnObstacleShatter({ pos, color = '#ffaa22', life = 0.65 }) {
    const mid = pos.clone().add(new THREE.Vector3(0, 1.5, 0));
    this.spawnRing({ pos: pos.clone().add(new THREE.Vector3(0, 0.2, 0)), color, startR: 0.5, endR: 4.5, life: 0.5 });
    this.spawnSparks({ pos: mid, color, count: 20, speed: 9.5, life: 0.55 });
    const shardGeo = new THREE.OctahedronGeometry(0.32, 0);
    for (let i = 0; i < 12; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.95,
        roughness: 0.25
      });
      const m = new THREE.Mesh(shardGeo, mat);
      m.position.copy(mid);
      const a = (i / 12) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 4 + Math.random() * 6;
      const vx = Math.cos(a) * spd;
      let vy = 3.5 + Math.random() * 5.5;
      const vz = Math.sin(a) * spd;
      this.scene.add(m);
      this.items.push({
        obj: m,
        mats: [mat],
        geos: [],
        life: life * (0.75 + Math.random() * 0.4),
        maxLife: life,
        update: (p, dt) => {
          vy -= 14 * dt;
          m.position.x += vx * dt;
          m.position.y = Math.max(0.1, m.position.y + vy * dt);
          m.position.z += vz * dt;
          m.rotation.x += dt * 7;
          m.rotation.y += dt * 5;
          m.scale.setScalar(Math.max(0.05, 1 - p));
          mat.opacity = 1 - p;
        }
      });
    }
  }

  // Ninja Smoke Poof (Hayate 1.25s Seal -> Shadow Blitz!)
  spawnSmokePoof({ pos, color = '#b4ffe0', count = 10, life = 0.44 }) {
    const geo = new THREE.DodecahedronGeometry(0.32, 0);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
      });
      const m = new THREE.Mesh(geo, mat);
      const a = (i / count) * Math.PI * 2;
      m.position.set(pos.x + Math.cos(a) * 0.35, pos.y + 0.65 + (Math.random() - 0.5) * 0.7, pos.z + Math.sin(a) * 0.35);
      const vx = Math.cos(a) * (2.4 + Math.random() * 1.8);
      const vy = 0.8 + Math.random() * 2.2;
      const vz = Math.sin(a) * (2.4 + Math.random() * 1.8);
      this.scene.add(m);

      this.items.push({
        obj: m,
        mats: [mat],
        geos: [],
        life: life * (0.8 + Math.random() * 0.35),
        maxLife: life,
        update: (p, dt) => {
          m.position.x += vx * dt;
          m.position.y += vy * dt;
          m.position.z += vz * dt;
          m.scale.setScalar(0.6 + p * 1.5);
          mat.opacity = (1 - p) * 0.72;
        }
      });
    }
  }

  // Translucent Anime Afterimage Silhouette (Hayate Ninja Blitz & Dodge)
  spawnAfterimage({ pos, yaw = 0, color = '#22e58a', life = 0.35 }) {
    const grp = new THREE.Group();
    grp.position.copy(pos);
    grp.rotation.y = yaw;
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const bodyGeo = new THREE.CapsuleGeometry(0.32, 0.95, 4, 8);
    const wingGeo = new THREE.ConeGeometry(0.45, 1.35, 4);
    const body = new THREE.Mesh(bodyGeo, mat);
    body.position.y = 1.05;
    const wl = new THREE.Mesh(wingGeo, mat);
    wl.position.set(-0.55, 1.25, 0.3);
    wl.rotation.z = 1.1;
    const wr = new THREE.Mesh(wingGeo, mat);
    wr.position.set(0.55, 1.25, 0.3);
    wr.rotation.z = -1.1;
    grp.add(body, wl, wr);
    this.scene.add(grp);

    this.items.push({
      obj: grp,
      mats: [mat],
      geos: [bodyGeo, wingGeo],
      life,
      maxLife: life,
      update: (p) => {
        mat.opacity = (1 - p) * 0.55;
        grp.scale.setScalar(1 + p * 0.15);
      }
    });
  }

  // Sky Striker Link-Summon Transformation Circuit Column!
  spawnLinkTransform({ pos, color = '#ff6218', secondary = '#ffbb24', life = 0.55 }) {
    this.spawnRing({ pos: pos.clone().add(new THREE.Vector3(0, 0.15, 0)), color, startR: 0.3, endR: 2.8, life: 0.45 });
    this.spawnRing({ pos: pos.clone().add(new THREE.Vector3(0, 1.4, 0)), color: secondary, startR: 0.2, endR: 2.1, life: 0.4 });
    this.spawnEnergyPillar({ pos, radius: 1.15, height: 4.5, color, coreColor: '#ffffff', life });
    this.spawnSparks({ pos: pos.clone().add(new THREE.Vector3(0, 1.2, 0)), color: secondary, count: 16, speed: 7, life: 0.42 });
  }

  // Crisp Anime Impact Sparks
  spawnSparks({ pos, color = '#ffbb24', count = 12, speed = 8.5, life = 0.32 }) {
    const geo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.copy(pos);
      const vx = (Math.random() - 0.5) * speed * 2;
      const vy = (Math.random() - 0.2) * speed * 1.6;
      const vz = (Math.random() - 0.5) * speed * 2;
      this.scene.add(m);

      this.items.push({
        obj: m,
        mats: [mat],
        geos: [],
        life: life * (0.7 + Math.random() * 0.5),
        maxLife: life,
        update: (p, dt) => {
          m.position.x += vx * dt;
          m.position.y += vy * dt;
          m.position.z += vz * dt;
          m.scale.setScalar(Math.max(0.05, 1 - p));
          mat.opacity = 1 - p;
        }
      });
    }
  }

  // Protective Hex Shield Dome (Shizuku Skill)
  spawnBarrierDome({ targetObj, color = '#00e5ff', life = 2.4 }) {
    const geo = new THREE.IcosahedronGeometry(1.55, 1);
    const mat = new THREE.MeshBasicMaterial({
      color,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 1.15, 0);
    targetObj.add(mesh);

    this.items.push({
      obj: mesh,
      parent: targetObj,
      mats: [mat],
      geos: [geo],
      life,
      maxLife: life,
      update: (p, dt) => {
        mesh.rotation.y += dt * 2.2;
        mesh.rotation.x += dt * 0.9;
        mat.opacity = p > 0.85 ? ((1 - p) / 0.15) * 0.72 : 0.72;
      }
    });
  }

  // Small Electromagnetic Explosion (Shizuku Railgun 1st & 3rd hit on ground / obstacle / wall / target!)
  spawnSmallExplosion({ pos, color = '#38e8ff', coreColor = '#ffffff', radius = 1.9, life = 0.42 }) {
    const grp = new THREE.Group();
    grp.position.copy(pos);

    const sphereGeo = new THREE.SphereGeometry(0.42, 12, 10);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const shellGeo = new THREE.IcosahedronGeometry(0.58, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.72,
      wireframe: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    grp.add(new THREE.Mesh(sphereGeo, sphereMat), new THREE.Mesh(shellGeo, shellMat));
    this.scene.add(grp);

    this.spawnRing({ pos: pos.clone(), color, startR: 0.25, endR: radius * 1.45, life: life * 0.95 });
    this.spawnRing({ pos: pos.clone(), color: coreColor, startR: 0.2, endR: radius * 1.15, life: life * 0.8, vertical: true });
    this.spawnSparks({ pos: pos.clone(), color, count: 14, speed: 7.5, life: life * 0.95 });

    this.items.push({
      obj: grp,
      mats: [sphereMat, shellMat],
      geos: [sphereGeo, shellGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        const s = 0.65 + (1 - Math.pow(1 - p, 3)) * radius;
        grp.scale.setScalar(s);
        grp.rotation.y += dt * 6;
        sphereMat.opacity = Math.max(0, (1 - p) * 0.95);
        shellMat.opacity = Math.max(0, (1 - p) * 0.72);
      }
    });
  }

  // Picture 1 Shizuku Crystal Hex Shield Deflection Burst (-30% DMG Trigger!)
  spawnShizukuDeflect({ pos, color = '#2eb8ff', life = 0.56 }) {
    this.spawnRing({ pos: pos.clone(), color, startR: 0.9, endR: 3.2, life: 0.44 });
    this.spawnRing({ pos: pos.clone(), color: '#b8f3ff', startR: 0.6, endR: 2.5, life: 0.36, vertical: true });
    this.spawnSparks({ pos: pos.clone(), color: '#55ecff', count: 18, speed: 8.5, life: 0.45 });
    this.spawnSparks({ pos: pos.clone(), color: '#ff4466', count: 8, speed: 10.5, life: 0.32 });

    const plateGeo = new THREE.CylinderGeometry(0.24, 0.2, 0.05, 6);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? '#38d9ff' : '#b8f3ff',
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const m = new THREE.Mesh(plateGeo, mat);
      const a = (i / 6) * Math.PI * 2;
      m.position.set(pos.x + Math.cos(a) * 0.9, pos.y + (Math.random() - 0.5) * 0.5, pos.z + Math.sin(a) * 0.9);
      m.rotation.set(Math.PI / 2, a, 0);
      const vx = Math.cos(a) * 4.5;
      const vy = 1.2 + Math.random() * 2.2;
      const vz = Math.sin(a) * 4.5;
      this.scene.add(m);
      this.items.push({
        obj: m,
        mats: [mat],
        geos: [],
        life,
        maxLife: life,
        update: (p, dt) => {
          m.position.x += vx * dt;
          m.position.y += vy * dt;
          m.position.z += vz * dt;
          m.rotation.z += dt * 5;
          m.scale.setScalar(Math.max(0.05, 1 - p));
          mat.opacity = (1 - p) * 0.92;
        }
      });
    }
  }

  // 0.5s Electromagnetic Cannon Charge-Up Orb & Contracting Hex Coil (Shizuku 1st & 3rd Attack!)
  spawnRailgunCharge({ targetObj, offset = new THREE.Vector3(0, 1.4, -0.8), color = '#38e8ff', life = 0.5 }) {
    const grp = new THREE.Group();
    grp.position.copy(offset);

    const orbGeo = new THREE.SphereGeometry(0.22, 10, 8);
    const orbMat = new THREE.MeshBasicMaterial({
      color: '#e6fbff',
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const ringGeo = new THREE.TorusGeometry(0.58, 0.04, 6, 6);
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    const ring = new THREE.Mesh(ringGeo, ringMat);
    grp.add(orb, ring);
    targetObj.add(grp);

    this.items.push({
      obj: grp,
      parent: targetObj,
      mats: [orbMat, ringMat],
      geos: [orbGeo, ringGeo],
      life,
      maxLife: life,
      update: (p, dt) => {
        orb.scale.setScalar(0.35 + p * 1.15);
        ring.scale.setScalar(1.45 - p * 0.95);
        ring.rotation.z += dt * 10;
        orbMat.opacity = 0.45 + p * 0.55;
      }
    });
  }

  // Slower Traveling 3D Electromagnetic Cannon Projectile (Explodes on ground/obstacles/walls/target!)
  spawnRailgunProjectile({
    start,
    velocity,
    radius = 0.24,
    color = '#38e8ff',
    coreColor = '#ffffff',
    maxLife = 1.65,
    onStep = null
  }) {
    const grp = new THREE.Group();
    grp.position.copy(start);
    const dir = velocity.clone().normalize();
    grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    const boltGeo = new THREE.CylinderGeometry(radius * 0.55, radius * 1.15, radius * 5.2, 10);
    const boltMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const auraGeo = new THREE.CylinderGeometry(radius * 1.25, radius * 1.6, radius * 6.4, 10, 1, true);
    const auraMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const haloGeo = new THREE.TorusGeometry(radius * 1.55, 0.045, 6, 6);
    const haloMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2;

    grp.add(new THREE.Mesh(boltGeo, boltMat), new THREE.Mesh(auraGeo, auraMat), halo);
    this.scene.add(grp);

    const prevPos = start.clone();
    const item = {
      obj: grp,
      mats: [boltMat, auraMat, haloMat],
      geos: [boltGeo, auraGeo, haloGeo],
      life: maxLife,
      maxLife,
      update: (p, dt) => {
        prevPos.copy(grp.position);
        grp.position.addScaledVector(velocity, dt);
        halo.rotation.z += dt * 12;
        if (onStep) {
          const hit = onStep(grp.position, prevPos, dt);
          if (hit) {
            item.life = 0; // Terminate cleanly on impact (explosion spawned by callback!)
          }
        }
      }
    };
    this.items.push(item);
  }

  update(dt) {
    if (this.hitStopTimer > 0) {
      this.hitStopTimer = Math.max(0, this.hitStopTimer - dt);
    }
    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
      if (this.shakeTime <= 0) this.shakeAmp = 0;
    }

    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.life -= dt;
      if (it.life <= 0) {
        if (it.parent) it.parent.remove(it.obj);
        else this.scene.remove(it.obj);
        it.mats.forEach((m) => m.dispose());
        it.geos.forEach((g) => g.dispose());
        this.items.splice(i, 1);
      } else {
        const p = Math.min(1, 1 - it.life / it.maxLife);
        it.update(p, dt);
      }
    }
  }

  getShakeOffset(out) {
    if (this.shakeTime <= 0) return out.set(0, 0, 0);
    const s = this.shakeAmp;
    return out.set((Math.random() - 0.5) * s, (Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
  }
}
