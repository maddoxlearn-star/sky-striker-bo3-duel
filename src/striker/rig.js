import * as THREE from 'three';
import { getAce } from './aces.js';

// Stylized 3D Anime Sky Striker Ace Character Rig
// Coordinate system: character faces -Z, right is +X, up is +Y.
// - Torso/hips lean FORWARD with negative rotation.x.
// - Hanging arms/legs swing FORWARD with positive rotation.x.
// - Elbows bend FORWARD with positive rotation.x; knees bend BACKWARD with negative rotation.x.
// - Swords attach along -Z in hand space so natural forward-bent arms hold blades cleanly in front/side!

export function createAceRig(initialAceId = 'kagari') {
  const root = new THREE.Group();

  const mats = {
    suit: new THREE.MeshStandardMaterial({ color: '#171d28', roughness: 0.46, metalness: 0.32 }),
    skin: new THREE.MeshStandardMaterial({ color: '#ffdfca', roughness: 0.65, metalness: 0.04 }),
    glove: new THREE.MeshStandardMaterial({ color: '#1e2533', roughness: 0.5, metalness: 0.2 }),
    hair: new THREE.MeshStandardMaterial({ color: '#f2d07a', roughness: 0.5, metalness: 0.12 }),
    primary: new THREE.MeshStandardMaterial({ color: '#ff6218', emissive: '#ff6218', emissiveIntensity: 0.22, roughness: 0.28, metalness: 0.48 }),
    secondary: new THREE.MeshStandardMaterial({ color: '#ffbb24', emissive: '#ffbb24', emissiveIntensity: 0.3, roughness: 0.25, metalness: 0.55 }),
    accentRed: new THREE.MeshStandardMaterial({ color: '#ff1f3a', emissive: '#ff1f3a', emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.4 }),
    accentWhite: new THREE.MeshStandardMaterial({ color: '#f5f8ff', emissive: '#ffffff', emissiveIntensity: 0.2, roughness: 0.22, metalness: 0.35 }),
    glow: new THREE.MeshBasicMaterial({ color: '#ff881a', transparent: true, opacity: 0.94 }),
    eyeL: new THREE.MeshBasicMaterial({ color: '#eef5ff' }), // Crisp silver-white left eye for =Zero (no green!)
    eyeR: new THREE.MeshBasicMaterial({ color: '#ff2244' }), // Crimson-red right eye for =Zero
    bladeCore: new THREE.MeshBasicMaterial({ color: '#fff2cc', transparent: true, opacity: 0.96, blending: THREE.AdditiveBlending, depthWrite: false }),
    bladeAura: new THREE.MeshBasicMaterial({ color: '#ff6218', transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    zeroBladeSolid: new THREE.MeshStandardMaterial({ color: '#e6122c', emissive: '#ff1e3c', emissiveIntensity: 1.15, roughness: 0.18, metalness: 0.65 })
  };

  // Pelvis / Hips root
  const hips = new THREE.Group();
  hips.position.set(0, 1.0, 0);
  root.add(hips);

  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.23, 0.24, 10), mats.suit);
  hips.add(waist);

  // Armored tactical skirt flaps (angled outward cleanly)
  const skirtGroup = new THREE.Group();
  skirtGroup.position.set(0, -0.08, 0);
  hips.add(skirtGroup);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const flapPivot = new THREE.Group();
    flapPivot.rotation.y = ang;
    const flap = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.32, 0.045),
      i % 2 === 0 ? mats.primary : mats.suit
    );
    flap.position.set(0, -0.12, 0.24);
    flap.rotation.x = -0.22;
    flapPivot.add(flap);
    skirtGroup.add(flapPivot);
  }

  // Torso / Chest
  const torso = new THREE.Group();
  torso.position.set(0, 0.12, 0);
  hips.add(torso);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.17, 0.48, 10), mats.suit);
  chest.position.set(0, 0.24, 0);
  torso.add(chest);

  const chestArmor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.28, 0.3), mats.primary);
  chestArmor.position.set(0, 0.32, 0);
  torso.add(chestArmor);

  const chestStripe = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.32), mats.secondary);
  chestStripe.position.set(0, 0.2, 0);
  torso.add(chestStripe);

  const coreGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), mats.glow);
  coreGem.position.set(0, 0.33, -0.17);
  torso.add(coreGem);

  // =Zero specific sleek WHITE & BLACK collar & lapel detail (NO green!)
  const zeroChestTrim = new THREE.Group();
  const zCollar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.09, 0.32), mats.suit);
  zCollar.position.set(0, 0.45, -0.01);
  const zLapelL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.19, 0.05), mats.suit);
  zLapelL.position.set(-0.1, 0.29, -0.165);
  const zLapelR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.19, 0.05), mats.suit);
  zLapelR.position.set(0.1, 0.29, -0.165);
  const zCenterTie = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.055), mats.accentRed);
  zCenterTie.position.set(0, 0.27, -0.17);
  zeroChestTrim.add(zCollar, zLapelL, zLapelR, zCenterTie);
  zeroChestTrim.visible = false;
  torso.add(zeroChestTrim);

  // Head + Stylized Anime Hair + Visor / Eyes
  const head = new THREE.Group();
  head.position.set(0, 0.56, 0);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.082, 0.12, 8), mats.skin);
  neck.position.set(0, 0.03, 0);
  head.add(neck);

  const face = new THREE.Mesh(new THREE.SphereGeometry(0.205, 14, 12), mats.skin);
  face.position.set(0, 0.21, 0);
  head.add(face);

  const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.222, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), mats.hair);
  hairTop.position.set(0, 0.24, 0.02);
  head.add(hairTop);

  const hairBack = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.44, 8), mats.hair);
  hairBack.position.set(0, 0.13, 0.18);
  hairBack.rotation.x = 0.45;
  head.add(hairBack);

  [-1, 1].forEach((s) => {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.28, 6), mats.hair);
    lock.position.set(s * 0.17, 0.12, -0.07);
    lock.rotation.x = Math.PI;
    lock.rotation.z = s * 0.15;
    head.add(lock);
  });

  // Standard Mecha Visor (Link-1 Aces)
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.075, 0.07), mats.glow);
  visor.position.set(0, 0.21, -0.18);
  head.add(visor);

  // =Zero White-Black Headband & Heterochromatic Silver-White + Crimson Eyes (NO green!)
  const zeroEyes = new THREE.Group();
  const zEyeL = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.055, 0.04), mats.eyeL);
  zEyeL.position.set(-0.075, 0.205, -0.19);
  const zEyeR = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.055, 0.04), mats.eyeR);
  zEyeR.position.set(0.075, 0.205, -0.19);
  const zBand = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.24), mats.suit);
  zBand.position.set(0, 0.34, -0.02);
  zeroEyes.add(zEyeL, zEyeR, zBand);
  zeroEyes.visible = false;
  head.add(zeroEyes);

  const earFinL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.14), mats.secondary);
  earFinL.position.set(-0.225, 0.26, 0);
  earFinL.rotation.z = 0.3;
  head.add(earFinL);

  const earFinR = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.14), mats.secondary);
  earFinR.position.set(0.225, 0.26, 0);
  earFinR.rotation.z = -0.3;
  head.add(earFinR);

  // Articulated Arms (Shoulder -> Upper Arm -> Elbow -> Forearm -> Clear Visible Hand!)
  function makeArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.34, 0.42, 0);
    torso.add(shoulder);

    const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.2), mats.primary);
    pauldron.position.set(side * 0.03, 0.02, 0);
    pauldron.rotation.z = -side * 0.2;
    shoulder.add(pauldron);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.22, 4, 8), mats.suit);
    upper.position.set(0, -0.15, 0);
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.30, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.064, 0.20, 4, 8), mats.primary);
    forearm.position.set(0, -0.13, 0);
    elbow.add(forearm);

    const hand = new THREE.Group();
    hand.position.set(0, -0.27, 0);
    elbow.add(hand);

    const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.048, 0.05, 8), mats.secondary);
    wrist.position.set(0, 0.02, 0);
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.105, 0.065), mats.glove);
    palm.position.set(0, -0.04, -0.01);
    const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.07, 0.05), mats.skin);
    fingers.position.set(0, -0.11, -0.015);
    const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.06, 0.045), mats.skin);
    thumb.position.set(-side * 0.055, -0.05, -0.025);
    hand.add(wrist, palm, fingers, thumb);

    return { shoulder, elbow, hand, pauldron };
  }

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Articulated Legs
  function makeLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.15, -0.05, 0);
    hips.add(hip);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.29, 4, 8), mats.suit);
    thigh.position.set(0, -0.21, 0);
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.44, 0);
    hip.add(knee);

    const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.105, 0.43, 8), mats.primary);
    greave.position.set(0, -0.22, 0);
    knee.add(greave);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.11, 0.27), mats.secondary);
    boot.position.set(0, -0.45, -0.05);
    knee.add(boot);

    const heelGlow = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.34, 6), mats.glow);
    heelGlow.rotation.x = Math.PI;
    heelGlow.position.set(0, -0.62, 0.04);
    heelGlow.visible = false;
    knee.add(heelGlow);

    return { hip, knee, heelGlow };
  }

  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  // ==============================================================
  // PERSISTENT PASSIVE & INVULNERABILITY AURAS ON RIG
  // ==============================================================

  // 1. Shizuku Passive Damage Reduction Shield (Picture 1 Accurate!):
  // Floating 3D cluster of beveled cyan-blue crystal hex shield plates with dark metallic frames + glowing hex rings!
  const shizukuBlueCircle = new THREE.Group();
  shizukuBlueCircle.visible = false;
  const sFrameMat = new THREE.MeshStandardMaterial({
    color: '#131d2d',
    roughness: 0.25,
    metalness: 0.78
  });
  const sCrystalMat = new THREE.MeshStandardMaterial({
    color: '#2eb8ff',
    emissive: '#00aaff',
    emissiveIntensity: 0.95,
    transparent: true,
    opacity: 0.84,
    roughness: 0.14,
    metalness: 0.25
  });
  const sCrystalInnerMat = new THREE.MeshBasicMaterial({
    color: '#b8f3ff',
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const sBlueMat1 = new THREE.MeshBasicMaterial({
    color: '#20b4ff',
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const sBlueMat2 = new THREE.MeshBasicMaterial({
    color: '#55ecff',
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const sArcWhiteMat = new THREE.MeshStandardMaterial({
    color: '#dce8f6',
    emissive: '#38c8ff',
    emissiveIntensity: 0.3,
    roughness: 0.25,
    metalness: 0.5
  });

  // 8 Floating Beveled Crystal Hex Shield Plates orbiting around Shizuku (Picture 1!)
  const shizukuShieldPlates = [];
  const plateConfigs = [
    { a: 0.25, r: 1.24, y: 1.38, s: 1.05, tilt: 0.22 },
    { a: 1.05, r: 1.32, y: 0.78, s: 0.98, tilt: -0.18 },
    { a: 1.85, r: 1.22, y: 1.62, s: 0.92, tilt: 0.28 },
    { a: 2.65, r: 1.34, y: 1.02, s: 1.08, tilt: -0.12 },
    { a: 3.45, r: 1.20, y: 0.56, s: 0.90, tilt: -0.32 },
    { a: 4.25, r: 1.30, y: 1.48, s: 1.02, tilt: 0.18 },
    { a: 5.05, r: 1.26, y: 0.86, s: 0.96, tilt: -0.22 },
    { a: 5.82, r: 1.18, y: 1.78, s: 0.88, tilt: 0.36 }
  ];
  const plateFrameGeo = new THREE.CylinderGeometry(0.28, 0.24, 0.055, 6);
  const plateGemGeo = new THREE.CylinderGeometry(0.21, 0.18, 0.075, 6);
  const plateCoreGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.085, 6);

  plateConfigs.forEach((cfg, i) => {
    const pGrp = new THREE.Group();
    const frame = new THREE.Mesh(plateFrameGeo, sFrameMat);
    frame.rotation.x = Math.PI / 2;
    const gem = new THREE.Mesh(plateGemGeo, sCrystalMat);
    gem.rotation.x = Math.PI / 2;
    const core = new THREE.Mesh(plateCoreGeo, sCrystalInnerMat);
    core.rotation.x = Math.PI / 2;
    pGrp.add(frame, gem, core);
    pGrp.scale.set(cfg.s, cfg.s * 1.18, 1);
    pGrp.position.set(Math.cos(cfg.a) * cfg.r, cfg.y, Math.sin(cfg.a) * cfg.r);
    pGrp.lookAt(0, cfg.y, 0);
    pGrp.rotateX(cfg.tilt);
    pGrp.userData = { baseY: cfg.y, angle: cfg.a, radius: cfg.r, phase: i * 0.85 };
    shizukuBlueCircle.add(pGrp);
    shizukuShieldPlates.push(pGrp);
  });

  // Glowing Cyan Hex-Grid Hologram Rings + White/Silver X-002 Curved Shield Arcs!
  const sOuterHex = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.032, 6, 6), sBlueMat1);
  sOuterHex.rotation.x = Math.PI / 2;
  sOuterHex.position.y = 1.08;
  const sInnerHex = new THREE.Mesh(new THREE.RingGeometry(1.06, 1.2, 6), sBlueMat2);
  sInnerHex.rotation.x = -Math.PI / 2;
  sInnerHex.position.y = 1.08;
  const sFloorHex = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.03, 6, 6), sBlueMat2);
  sFloorHex.rotation.x = Math.PI / 2;
  sFloorHex.position.y = 0.14;
  // Curved white-blue X-002 mechanical outer shield ring segments (Picture 1!)
  for (let i = 0; i < 3; i++) {
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.06, 6, 12, Math.PI * 0.34),
      sArcWhiteMat
    );
    arc.rotation.x = Math.PI / 2 + (i === 1 ? 0.32 : -0.25);
    arc.rotation.z = (i / 3) * Math.PI * 2;
    arc.position.y = 1.15;
    shizukuBlueCircle.add(arc);
  }
  shizukuBlueCircle.add(sOuterHex, sInnerHex, sFloorHex);
  root.add(shizukuBlueCircle);

  // 1b. Kagari 2.5s Charge 80% Damage Reduction Flame Barrier Aura!
  const kagariChargeShield = new THREE.Group();
  kagariChargeShield.visible = false;
  const kgShieldMat = new THREE.MeshBasicMaterial({
    color: '#ff881a',
    transparent: true,
    opacity: 0.32,
    wireframe: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const kgRingMat = new THREE.MeshBasicMaterial({
    color: '#ffdd44',
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const kgDome = new THREE.Mesh(new THREE.IcosahedronGeometry(1.38, 1), kgShieldMat);
  kgDome.position.y = 1.15;
  const kgRingA = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.05, 8, 28), kgRingMat);
  kgRingA.rotation.x = Math.PI / 2;
  kgRingA.position.y = 1.1;
  const kgRingB = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.04, 8, 28), kgRingMat);
  kgRingB.rotation.x = Math.PI / 2 + 0.55;
  kgRingB.position.y = 1.15;
  kagariChargeShield.add(kgDome, kgRingA, kgRingB);
  root.add(kagariChargeShield);

  // 2. =Zero Skill Invulnerability Aura (Starts RED, smoothly transitions to WHITE until skill ends!)
  const invulnAura = new THREE.Group();
  invulnAura.visible = false;
  const invulnShellMat = new THREE.MeshBasicMaterial({
    color: '#ff1a35',
    transparent: true,
    opacity: 0.24,
    wireframe: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const invulnRingMat = new THREE.MeshBasicMaterial({
    color: '#ff1a35',
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const invulnShell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.32, 1), invulnShellMat);
  invulnShell.position.y = 1.12;
  const invulnRing = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.045, 8, 32), invulnRingMat);
  invulnRing.rotation.x = Math.PI / 2;
  invulnRing.position.y = 1.1;
  invulnAura.add(invulnShell, invulnRing);
  root.add(invulnAura);

  // 3. =Zero Low-HP (<=25%) +30% ATK Overdrive Aura
  const overdriveAura = new THREE.Group();
  overdriveAura.visible = false;
  const odMat = new THREE.MeshBasicMaterial({
    color: '#ff2244',
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const odRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.04, 8, 28), odMat);
  odRing.rotation.x = Math.PI / 2;
  odRing.position.y = 0.12;
  const odRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.03, 8, 24), new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));
  odRing2.rotation.x = Math.PI / 2;
  odRing2.position.y = 0.26;
  overdriveAura.add(odRing, odRing2);
  root.add(overdriveAura);

  // ==============================================================
  // FORM-SPECIFIC BACK WINGS / MECHA ARMS / FUNNELS & WEAPONS
  // ==============================================================
  const backMount = new THREE.Group();
  backMount.position.set(0, 0.36, 0.22);
  torso.add(backMount);

  // Twin Back Jet Fuel Thruster Flames (visible while flying; colored per hero in setForm!)
  const jetFlames = new THREE.Group();
  jetFlames.visible = false;
  const jetOuterMat = new THREE.MeshBasicMaterial({
    color: '#ff7a18',
    transparent: true,
    opacity: 0.86,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const jetCoreMat = new THREE.MeshBasicMaterial({
    color: '#ffd480',
    transparent: true,
    opacity: 0.98,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const jetGlowRingMat = new THREE.MeshBasicMaterial({
    color: '#ff7a18',
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const jetCones = [];
  [-0.22, 0.22].forEach((sx) => {
    const pod = new THREE.Group();
    pod.position.set(sx, -0.06, 0.14);
    pod.rotation.x = 0.42; // Angle exhaust cleanly backward & down from the hero's back!

    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 0.14, 10), mats.suit);
    nozzle.position.y = 0.04;

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.022, 6, 14), jetGlowRingMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.03;

    // Outer jet flame plume (pointing along -Y in pod local space)
    const outerGeo = new THREE.ConeGeometry(0.145, 1.05, 12, 1, true);
    outerGeo.rotateX(Math.PI);
    outerGeo.translate(0, -0.525, 0);
    const outerFlame = new THREE.Mesh(outerGeo, jetOuterMat);

    // Bright inner plasma jet core
    const coreGeo = new THREE.ConeGeometry(0.072, 0.68, 10);
    coreGeo.rotateX(Math.PI);
    coreGeo.translate(0, -0.34, 0);
    const coreFlame = new THREE.Mesh(coreGeo, jetCoreMat);

    pod.add(nozzle, ring, outerFlame, coreFlame);
    jetFlames.add(pod);
    jetCones.push({ pod, outerFlame, coreFlame, ring });
  });
  backMount.add(jetFlames);

  const formGear = {};

  function makeKatana(len = 1.5, hiltMat = mats.suit, guardMat = mats.secondary, coreMat = mats.bladeCore, auraMat = mats.bladeAura) {
    const sword = new THREE.Group();
    sword.position.set(0, -0.06, -0.04);
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.28, 8), hiltMat);
    hilt.rotation.x = Math.PI / 2;
    hilt.position.set(0, 0, 0.02);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.045, 0.06), guardMat);
    guard.position.set(0, 0, -0.14);
    const bladeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.022, len), coreMat);
    bladeMesh.position.set(0, 0, -0.16 - len / 2);
    const auraMesh = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.014, len + 0.08), auraMat);
    auraMesh.position.set(0, 0, -0.16 - len / 2);
    sword.add(hilt, guard, bladeMesh, auraMesh);
    return sword;
  }

  // 1. KAGARI — Fiery Orange Flame Wing-Blades + Blazing Orange-Gold Katana + Picture 3 Afterburners Fan!
  {
    const back = new THREE.Group();
    const wL = new THREE.Group();
    const wR = new THREE.Group();
    const flameMat = new THREE.MeshBasicMaterial({
      color: '#ff7b14',
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    [-1, 1].forEach((s) => {
      const wg = s === -1 ? wL : wR;
      wg.position.set(s * 0.14, 0.08, 0.06);
      for (let i = 0; i < 3; i++) {
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.13, 1.2 - i * 0.16, 0.05),
          i === 0 ? mats.primary : mats.secondary
        );
        blade.position.set(s * (0.44 + i * 0.22), 0.26 - i * 0.16, 0.08 + i * 0.05);
        blade.rotation.z = -s * (0.85 + i * 0.22);
        wg.add(blade);

        const plume = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.9 - i * 0.12, 5), flameMat);
        plume.position.set(s * (0.62 + i * 0.24), 0.42 - i * 0.18, 0.1 + i * 0.05);
        plume.rotation.z = -s * (1.05 + i * 0.2);
        wg.add(plume);
      }
      back.add(wg);
    });

    // Picture 3: Giant Radiant Golden-Yellow Afterburners Flame Wing-Fan (ignites during Skill charge & dive!)
    const afterburnersFan = new THREE.Group();
    afterburnersFan.visible = false;
    const goldBladeMat = new THREE.MeshBasicMaterial({
      color: '#ffe640',
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const orangeAuraMat = new THREE.MeshBasicMaterial({
      color: '#ff5500',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    [-1, 1].forEach((s) => {
      for (let i = 0; i < 4; i++) {
        const fanBlade = new THREE.Group();
        const len = 2.65 - i * 0.22;
        const inner = new THREE.Mesh(new THREE.ConeGeometry(0.18, len, 4), goldBladeMat);
        inner.position.y = len * 0.5;
        const outer = new THREE.Mesh(new THREE.ConeGeometry(0.32, len * 1.15, 4), orangeAuraMat);
        outer.position.y = len * 0.55;
        fanBlade.add(outer, inner);
        fanBlade.position.set(s * 0.18, 0.12 - i * 0.05, 0.16);
        fanBlade.rotation.z = -s * (0.45 + i * 0.36);
        fanBlade.rotation.x = 0.28 + i * 0.08;
        afterburnersFan.add(fanBlade);
      }
    });
    back.add(afterburnersFan);
    backMount.add(back);

    const sword = makeKatana(1.52);
    // Blazing Afterburners flame-lance cone around Kagari's sword during her dive!
    const lanceGlow = new THREE.Group();
    lanceGlow.visible = false;
    const lanceCore = new THREE.Mesh(new THREE.ConeGeometry(0.32, 3.2, 8), goldBladeMat);
    lanceCore.rotation.x = -Math.PI / 2;
    lanceCore.position.set(0, 0, -1.75);
    const lanceOuter = new THREE.Mesh(new THREE.ConeGeometry(0.62, 3.8, 10, 1, true), orangeAuraMat);
    lanceOuter.rotation.x = -Math.PI / 2;
    lanceOuter.position.set(0, 0, -1.6);
    lanceGlow.add(lanceOuter, lanceCore);
    sword.add(lanceGlow);
    rightArm.hand.add(sword);

    formGear.kagari = { back, weapons: [sword], wL, wR, afterburnersFan, lanceGlow, funnels: [] };
  }

  // 2. SHIZUKU (X-002 — Picture 1 Accurate Remake!)
  // - Tall twin upward shoulder stabilizer pylons
  // - Massive twin white-silver & steel-blue Aegis Shield-Wings with glowing cyan hex cores
  // - Giant asymmetric RIGHT mecha Aegis gauntlet & 5-fingered black mecha palm + 3 floating cyan hex emitters
  // - LEFT arm tactical dark-gunmetal & cyan-tipped plasma carbine blaster
  // - Pointed steel-blue & gold forward mecha knee-guards!
  {
    const silverMat = new THREE.MeshStandardMaterial({ color: '#dce6f2', roughness: 0.28, metalness: 0.45 });
    const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#1b222e', roughness: 0.36, metalness: 0.6 });
    const hexGlowMat = new THREE.MeshBasicMaterial({ color: '#38e8ff', transparent: true, opacity: 0.94, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });

    const back = new THREE.Group();

    // Tall Twin Shoulder Stabilizer Pylons rising sharply above/behind shoulders
    [-1, 1].forEach((s) => {
      const pylon = new THREE.Group();
      pylon.position.set(s * 0.46, 0.24, -0.02);
      pylon.rotation.z = -s * 0.2;
      pylon.rotation.x = 0.14;
      const mainFin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.92, 0.28), mats.primary);
      mainFin.position.y = 0.34;
      const darkTrim = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 0.12), darkMetalMat);
      darkTrim.position.set(0, 0.36, -0.1);
      const goldVent = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.08), mats.secondary);
      goldVent.position.set(s * 0.06, 0.62, -0.08);
      pylon.add(mainFin, darkTrim, goldVent);
      back.add(pylon);
    });

    // TWO MASSIVE X-002 AEGIS SHIELD-WING BINDERS (hinged to flare open or swing forward into a fortress!)
    const shieldWingL = new THREE.Group();
    const shieldWingR = new THREE.Group();
    [-1, 1].forEach((s) => {
      const wg = s === -1 ? shieldWingL : shieldWingR;
      wg.position.set(s * 0.28, 0.02, 0.12);

      // Articulated support strut
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.16), darkMetalMat);
      strut.position.set(s * 0.24, 0.04, 0.08);
      wg.add(strut);

      // Huge Upper Aegis Shield Plate (white-silver outer frame + steel-blue inner armor + glowing cyan core!)
      const upperBinder = new THREE.Group();
      upperBinder.position.set(s * 0.92, 0.22, 0.16);
      upperBinder.rotation.z = -s * 0.26;
      upperBinder.rotation.y = -s * 0.34;
      const uFrame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.38, 0.14), silverMat);
      const uBlue = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.18, 0.18), mats.primary);
      const uCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.21, 6), hexGlowMat);
      uCore.rotation.x = Math.PI / 2;
      uCore.position.set(0, 0.18, 0);
      const uGold = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.08, 0.16), mats.secondary);
      uGold.position.set(0, -0.45, 0);
      upperBinder.add(uFrame, uBlue, uCore, uGold);
      wg.add(upperBinder);

      // Huge Lower Trailing X-002 Shield-Wing Plate sweeping down behind thighs/legs!
      const lowerBinder = new THREE.Group();
      lowerBinder.position.set(s * 0.88, -0.78, 0.24);
      lowerBinder.rotation.z = -s * 0.52;
      lowerBinder.rotation.y = -s * 0.22;
      const lFrame = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.32, 0.12), silverMat);
      const lBlue = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.12, 0.15), mats.primary);
      const lCore = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 6), hexGlowMat);
      lCore.rotation.x = Math.PI / 2;
      lCore.position.set(0, 0.15, 0);
      lowerBinder.add(lFrame, lBlue, lCore);
      wg.add(lowerBinder);

      back.add(wg);
    });
    backMount.add(back);

    // RIGHT ARM: MASSIVE ASYMMETRIC MECHA AEGIS GAUNTLET + OPEN 5-FINGER PALM + 3 FLOATING CYAN HEX EMITTERS!
    const rightGauntlet = new THREE.Group();
    rightGauntlet.position.set(0.02, -0.02, -0.02);
    // Heavy oversized forearm cuff (silver + steel blue + gold trim)
    const cuffBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.36), darkMetalMat);
    cuffBase.position.set(0, 0.1, 0);
    const cuffPlateL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.38), mats.primary);
    cuffPlateL.position.set(-0.18, 0.12, -0.02);
    const cuffPlateR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.36, 0.4), silverMat);
    cuffPlateR.position.set(0.18, 0.12, -0.02);
    const cuffGold = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.4), mats.secondary);
    cuffGold.position.set(0, 0.26, 0);
    const wristCore = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 6), hexGlowMat);
    wristCore.position.set(0, 0.02, -0.2);
    wristCore.rotation.x = Math.PI / 2;
    rightGauntlet.add(cuffBase, cuffPlateL, cuffPlateR, cuffGold, wristCore);

    // Giant Black Articulated Mechanical Hand (palm + 4 fingers + thumb pointing forward along -Z!)
    const giantHand = new THREE.Group();
    giantHand.position.set(0, -0.06, -0.22);
    const gPalm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.34), darkMetalMat);
    const gPalmEmitter = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 6), hexGlowMat);
    gPalmEmitter.position.set(0, -0.06, -0.02);
    giantHand.add(gPalm, gPalmEmitter);
    for (let f = 0; f < 4; f++) {
      const fx = -0.115 + f * 0.076;
      const fLen = f === 1 || f === 2 ? 0.28 : 0.23;
      const finger = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.07, fLen), darkMetalMat);
      finger.position.set(fx, -0.01, -0.18 - fLen * 0.45);
      finger.rotation.x = 0.08;
      giantHand.add(finger);
    }
    const gThumb = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.2), darkMetalMat);
    gThumb.position.set(-0.2, -0.02, -0.06);
    gThumb.rotation.y = 0.55;
    giantHand.add(gThumb);
    rightGauntlet.add(giantHand);

    // 3 Floating Glowing Cyan Hex-Shield Emitters hovering around the Giant Right Gauntlet!
    const hexBits = [];
    for (let i = 0; i < 3; i++) {
      const bit = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 6), hexGlowMat);
      bit.rotation.x = Math.PI / 2;
      const bx = (i - 1) * 0.26;
      const by = 0.22 + (i === 1 ? 0.14 : 0);
      const bz = -0.14 - (i === 1 ? 0.1 : 0);
      bit.position.set(bx, by, bz);
      bit.userData.base = new THREE.Vector3(bx, by, bz);
      rightGauntlet.add(bit);
      hexBits.push(bit);
    }
    rightArm.hand.add(rightGauntlet);

    // LEFT ARM: Tactical Gunmetal & Cyan-Tipped Plasma Blaster / Short Blade Carbine!
    const leftBlaster = new THREE.Group();
    leftBlaster.position.set(-0.02, -0.05, -0.04);
    const bBody = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.16, 0.62), darkMetalMat);
    bBody.position.set(0, 0, -0.24);
    const bCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 10), mats.secondary);
    bCollar.rotation.x = Math.PI / 2;
    bCollar.position.set(0, 0, 0.02);
    const bRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.54), mats.primary);
    bRail.position.set(0, 0.09, -0.26);
    const bTip = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.42, 4), hexGlowMat);
    bTip.rotation.x = -Math.PI / 2;
    bTip.position.set(0, 0.02, -0.74);
    leftBlaster.add(bBody, bCollar, bRail, bTip);
    leftArm.hand.add(leftBlaster);

    // Pointed Forward Mecha Knee-Guards (Picture 1 signature!)
    const kneeGuards = [];
    [leftLeg, rightLeg].forEach((leg) => {
      const kg = new THREE.Group();
      kg.position.set(0, 0.02, -0.12);
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 4), mats.primary);
      spike.rotation.x = -Math.PI * 0.35;
      spike.position.set(0, 0.08, -0.1);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.12, 4), mats.secondary);
      tip.rotation.x = -Math.PI * 0.35;
      tip.position.set(0, 0.24, -0.22);
      kg.add(spike, tip);
      leg.knee.add(kg);
      kneeGuards.push(kg);
    });

    formGear.shizuku = {
      back,
      weapons: [rightGauntlet, leftBlaster, ...kneeGuards],
      shieldWingL,
      shieldWingR,
      hexBits,
      funnels: []
    };
  }

  // 3. HAYATE — Aerodynamic Twin Jet-Wings + Dual Emerald Ninja Blades + Picture 2 Giant Vector Blast Cannon (X-004)!
  {
    const back = new THREE.Group();
    const wL = new THREE.Group();
    const wR = new THREE.Group();
    [-1, 1].forEach((s) => {
      const wg = s === -1 ? wL : wR;
      wg.position.set(s * 0.14, 0.08, 0.08);
      const jetPod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.65, 8), mats.suit);
      jetPod.rotation.x = 0.5;
      jetPod.position.set(s * 0.25, 0.08, 0.14);
      const wingMain = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.24, 0.05), mats.primary);
      wingMain.position.set(s * 0.78, 0.24, 0.14);
      wingMain.rotation.z = s * 0.28;
      wingMain.rotation.y = -s * 0.24;
      const wingEdge = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 0.04), mats.bladeCore);
      wingEdge.position.set(s * 0.78, 0.36, 0.14);
      wingEdge.rotation.z = s * 0.28;
      wingEdge.rotation.y = -s * 0.24;
      wg.add(jetPod, wingMain, wingEdge);
      back.add(wg);
    });

    // Picture 2: X-004 Circular Thruster Halo Ring behind Hayate (flares out during Vector Blast!)
    const x004Ring = new THREE.Group();
    x004Ring.position.set(0, -0.04, 0.26);
    x004Ring.visible = false;
    const xDarkMat = new THREE.MeshStandardMaterial({ color: '#1b2229', roughness: 0.32, metalness: 0.72 });
    const xGoldMat = new THREE.MeshStandardMaterial({ color: '#f2c438', emissive: '#b8860b', emissiveIntensity: 0.4, roughness: 0.24, metalness: 0.65 });
    const xLimeMat = new THREE.MeshBasicMaterial({ color: '#a8ff2e', transparent: true, opacity: 0.94, blending: THREE.AdditiveBlending, depthWrite: false });
    const xMuzzleMat = new THREE.MeshBasicMaterial({ color: '#ffea38', transparent: true, opacity: 0.96, blending: THREE.AdditiveBlending, depthWrite: false });

    const ringRim = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.12, 8, 28), xDarkMat);
    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.045, 8, 20), xLimeMat);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.035, 0.035), xLimeMat);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.9, 0.035), xLimeMat);
    x004Ring.add(ringRim, ringInner, crossH, crossV);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.06), i % 2 === 0 ? xLimeMat : xGoldMat);
      fin.position.set(Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0);
      fin.rotation.z = a - Math.PI / 2;
      x004Ring.add(fin);
    }
    back.add(x004Ring);
    backMount.add(back);

    // Picture 2: MASSIVE GIANT VECTOR BLAST CANNON (held forward across Hayate's right side during Skill!)
    const vectorCannon = new THREE.Group();
    vectorCannon.position.set(0.32, 0.22, -0.35);
    vectorCannon.visible = false;

    // Rear receiver + main glowing lime-green cylindrical energy chambers
    const rearCore = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.95, 14), xDarkMat);
    rearCore.rotation.x = Math.PI / 2;
    rearCore.position.set(0, 0, 0.18);
    const limeChamber = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.32, 1.35, 16), xLimeMat);
    limeChamber.rotation.x = Math.PI / 2;
    limeChamber.position.set(0, 0, -0.85);
    // Heavy black & gold armored top/bottom shrouds
    const topShroud = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 1.85), xDarkMat);
    topShroud.position.set(0, 0.34, -0.78);
    const botShroud = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 1.65), xDarkMat);
    botShroud.position.set(0, -0.34, -0.72);
    const goldBand1 = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.055, 8, 20), xGoldMat);
    goldBand1.position.set(0, 0, -0.45);
    const goldBand2 = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.06, 8, 20), xGoldMat);
    goldBand2.position.set(0, 0, -1.25);

    // 4 Long Cross-Stabilizer Needle Fins jutting out around the collar (Picture 2 iconic silhouette!)
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const needle = new THREE.Mesh(new THREE.ConeGeometry(0.065, 1.35, 4), xGoldMat);
      needle.position.set(Math.cos(ang) * 0.72, Math.sin(ang) * 0.72, -1.18);
      needle.rotation.z = ang - Math.PI / 2;
      vectorCannon.add(needle);
    }

    // Wide Golden-Rimmed Front Muzzle Barrel & Blazing Yellow Aperture!
    const muzzleBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.68, 16), xDarkMat);
    muzzleBarrel.rotation.x = Math.PI / 2;
    muzzleBarrel.position.set(0, 0, -1.82);
    const muzzleRim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.065, 10, 20), xGoldMat);
    muzzleRim.position.set(0, 0, -2.16);
    const muzzleCore = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), xMuzzleMat);
    muzzleCore.position.set(0, 0, -2.14);

    // 3 Orbiting Translucent Iridescent Spell Energy Cards/Panels (Picture 2!)
    const vectorCards = [];
    const cardMat = new THREE.MeshBasicMaterial({
      color: '#a855ff',
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const cardEdgeMat = new THREE.MeshBasicMaterial({
      color: '#d4ff44',
      transparent: true,
      opacity: 0.9,
      wireframe: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    for (let i = 0; i < 3; i++) {
      const card = new THREE.Group();
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.68), cardMat);
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.49, 0.71), cardEdgeMat);
      card.add(pane, edge);
      const a = (i / 3) * Math.PI * 2;
      card.position.set(Math.cos(a) * 0.88, Math.sin(a) * 0.88, -0.95 - i * 0.2);
      card.userData = { angle: a, z: -0.95 - i * 0.2 };
      vectorCannon.add(card);
      vectorCards.push(card);
    }

    vectorCannon.add(rearCore, limeChamber, topShroud, botShroud, goldBand1, goldBand2, muzzleBarrel, muzzleRim, muzzleCore);
    torso.add(vectorCannon);

    const bladeL = makeKatana(1.08);
    leftArm.hand.add(bladeL);
    const bladeR = makeKatana(1.08);
    rightArm.hand.add(bladeR);

    formGear.hayate = {
      back,
      weapons: [bladeL, bladeR],
      wL,
      wR,
      x004Ring,
      vectorCannon,
      vectorCards,
      muzzleCore,
      funnels: []
    };
  }

  // 4. KAINA (X-005 — Picture 2 Accurate!): Sleek Visible Human Hands + 4 MASSIVE ARTICULATED MACHINE ARMS!
  {
    const back = new THREE.Group();
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.48, 0.28), mats.primary);
    pack.position.set(0, 0.04, 0.08);
    back.add(pack);

    // Lower hip-mounted X-005 stabilizer bar for the 2 lower mechanical arms
    const lowerMountBar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.2, 0.24), mats.suit);
    lowerMountBar.position.set(0, -0.44, 0.08);
    back.add(lowerMountBar);

    [-1, 1].forEach((s) => {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.16), mats.secondary);
      fin.position.set(s * 0.36, 0.32, 0.12);
      fin.rotation.z = -s * 0.35;
      back.add(fin);
    });

    function makeMechArm(side, tier = 'upper') {
      const isUpper = tier === 'upper';
      const basePivot = new THREE.Group();
      // Upper pair mounts high above shoulders; lower pair mounts from hip X-005 rig!
      basePivot.position.set(side * (isUpper ? 0.44 : 0.48), isUpper ? 0.24 : -0.44, 0.06);
      back.add(basePivot);

      const jointRing = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.18, 10), mats.suit);
      jointRing.rotation.z = Math.PI / 2;
      basePivot.add(jointRing);

      const boomY = isUpper ? 0.22 : -0.22;
      const boomAng = isUpper ? -side * 0.52 : side * 0.56;
      const upperBoom = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.64, 0.2), mats.suit);
      upperBoom.position.set(side * 0.26, boomY, -0.02);
      upperBoom.rotation.z = boomAng;
      basePivot.add(upperBoom);

      const upperArmor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.54, 0.26), mats.primary);
      upperArmor.position.set(side * 0.29, boomY * 1.15, -0.02);
      upperArmor.rotation.z = boomAng;
      basePivot.add(upperArmor);

      const elbowPivot = new THREE.Group();
      elbowPivot.position.set(side * (isUpper ? 0.54 : 0.6), isUpper ? 0.44 : -0.42, -0.04);
      basePivot.add(elbowPivot);

      const elbowCore = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), mats.glow);
      elbowPivot.add(elbowCore);

      const forearmArmor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, isUpper ? 0.78 : 0.72), isUpper ? mats.suit : mats.primary);
      forearmArmor.position.set(0, -0.04, -0.42);
      elbowPivot.add(forearmArmor);

      const forearmPlate = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, isUpper ? 0.68 : 0.62), isUpper ? mats.primary : mats.suit);
      forearmPlate.position.set(0, 0.08, -0.42);
      elbowPivot.add(forearmPlate);

      const hydraulicPiston = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.64, 8), mats.secondary);
      hydraulicPiston.rotation.x = Math.PI / 2;
      hydraulicPiston.position.set(side * 0.14, 0.09, -0.4);
      elbowPivot.add(hydraulicPiston);

      const fist = new THREE.Group();
      fist.position.set(0, -0.04, isUpper ? -0.9 : -0.84);
      elbowPivot.add(fist);

      const palmBlock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.36, 0.36), isUpper ? mats.suit : mats.secondary);
      // Glowing hexagonal yellow-gold emitter on palm/knuckle (Picture 2!)
      const hexCore = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 6), mats.glow);
      hexCore.rotation.x = Math.PI / 2;
      hexCore.position.set(0, 0, -0.19);
      for (let f = -1; f <= 1; f++) {
        const finger = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.13, 0.24), isUpper ? mats.secondary : mats.suit);
        finger.position.set(f * 0.12, -0.1, -0.22);
        finger.rotation.x = 0.25;
        fist.add(finger);
      }
      const thumbClaw = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.22), mats.primary);
      thumbClaw.position.set(-side * 0.22, -0.02, -0.12);
      thumbClaw.rotation.y = side * 0.45;
      fist.add(palmBlock, hexCore, thumbClaw);

      return { basePivot, elbowPivot, fist };
    }

    // 4 Articulated Giant Machine Arms: 2 Upper + 2 Lower!
    const mechArmL = makeMechArm(-1, 'upper');
    const mechArmR = makeMechArm(1, 'upper');
    const mechArmLowerL = makeMechArm(-1, 'lower');
    const mechArmLowerR = makeMechArm(1, 'lower');
    backMount.add(back);

    formGear.kaina = {
      back,
      weapons: [],
      mechArmL,
      mechArmR,
      mechArmLowerL,
      mechArmLowerR,
      funnels: []
    };
  }

  // 5. =ZERO — STRICTLY WHITE & BLACK Wing Funnels + White Halo + SINGLE CRIMSON-RED SWORD (NO GREEN!)
  {
    const back = new THREE.Group();
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.03, 8, 28), mats.glow);
    halo.position.set(0, 0.32, 0.26);
    back.add(halo);

    // 6 Sleek White & Black Wing Funnels (crisp contrast, zero green!)
    const funnels = [];
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const idx = i % 3;
      const f = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.18 - idx * 0.14, 0.06),
        idx % 2 === 0 ? mats.primary : mats.suit
      );
      const edge = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 1.2 - idx * 0.14, 0.045),
        idx % 2 === 0 ? mats.suit : mats.accentWhite
      );
      edge.position.set(side * 0.068, 0, 0);
      f.add(body, edge);
      const bx = side * (0.62 + idx * 0.34);
      const by = 0.65 - idx * 0.34;
      const bz = 0.18 + idx * 0.06;
      f.position.set(bx, by, bz);
      f.rotation.z = -side * (0.45 + idx * 0.22);
      f.userData.base = new THREE.Vector3(bx, by, bz);
      back.add(f);
      funnels.push(f);
    }
    backMount.add(back);

    // =Zero's Iconic CRIMSON-RED Sword in right hand!
    const zRedSword = new THREE.Group();
    zRedSword.position.set(0, -0.06, -0.04);
    const zHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8), mats.suit);
    zHilt.rotation.x = Math.PI / 2;
    zHilt.position.set(0, 0, 0.02);
    const zGuard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.08), mats.primary);
    zGuard.position.set(0, 0, -0.14);
    const zBladeSolid = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.024, 1.58), mats.zeroBladeSolid);
    zBladeSolid.position.set(0, 0, -0.96);
    const zBladeGlow = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.016, 1.66), mats.bladeAura);
    zBladeGlow.position.set(0, 0, -0.96);
    zRedSword.add(zHilt, zGuard, zBladeSolid, zBladeGlow);
    rightArm.hand.add(zRedSword);

    formGear.zero = { back, weapons: [zRedSword], funnels, halo };
  }

  let currentAceId = initialAceId;

  function setForm(aceId) {
    const ace = getAce(aceId);
    currentAceId = ace.id;
    const isZero = ace.id === 'zero';

    mats.primary.color.set(ace.primary);
    mats.primary.emissive.set(isZero ? '#ffffff' : ace.primary);
    mats.primary.emissiveIntensity = isZero ? 0.08 : 0.26;
    mats.secondary.color.set(ace.secondary);
    mats.secondary.emissive.set(isZero ? '#0a0c10' : ace.secondary);
    mats.secondary.emissiveIntensity = isZero ? 0.04 : 0.3;
    mats.glow.color.set(ace.glow);
    mats.bladeCore.color.set(ace.bladeCore || ace.accent);
    mats.bladeAura.color.set(ace.bladeColor || ace.primary);
    mats.suit.color.set(ace.suitColor || '#171d28');
    mats.hair.color.set(ace.hairColor || '#f2d07a');
    jetOuterMat.color.set(ace.jetFlameColor || ace.primary);
    jetCoreMat.color.set(ace.jetCoreColor || '#ffffff');
    jetGlowRingMat.color.set(ace.jetFlameColor || ace.primary);

    visor.visible = !isZero;
    zeroEyes.visible = isZero;
    zeroChestTrim.visible = isZero;

    for (const [id, gear] of Object.entries(formGear)) {
      const show = id === ace.id;
      gear.back.visible = show;
      gear.weapons.forEach((w) => { w.visible = show; });
      if (gear.vectorCannon) gear.vectorCannon.visible = false;
      if (gear.x004Ring) gear.x004Ring.visible = false;
      if (gear.afterburnersFan) gear.afterburnersFan.visible = false;
      if (gear.lanceGlow) gear.lanceGlow.visible = false;
    }
    kagariChargeShield.visible = false;
  }

  setForm(initialAceId);

  return {
    root,
    hips,
    torso,
    head,
    skirtGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    backMount,
    jetFlames,
    jetCones,
    jetOuterMat,
    jetCoreMat,
    formGear,
    mats,
    shizukuBlueCircle,
    shizukuShieldPlates,
    kagariChargeShield,
    invulnAura,
    invulnShellMat,
    invulnRingMat,
    overdriveAura,
    setForm,
    getAceId: () => currentAceId
  };
}

// =========================================================================
// SKY STRIKER ACE - RAYE & ROZE CLONE RIGS (For =Zero's Split-Attack Skill!)
// =========================================================================
export function createPilotClone(who = 'raye') {
  const isRaye = who === 'raye';
  const root = new THREE.Group();

  const suitMat = new THREE.MeshStandardMaterial({
    color: isRaye ? '#1c2a42' : '#111319',
    roughness: 0.45,
    metalness: 0.3
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: isRaye ? '#f0f5ff' : '#1b1f29',
    emissive: isRaye ? '#3366aa' : '#2a0810',
    emissiveIntensity: 0.2,
    roughness: 0.3,
    metalness: 0.45
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: '#ff1f3a',
    emissive: '#ff1f3a',
    emissiveIntensity: 0.4,
    roughness: 0.3
  });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#ffdfca', roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({
    color: isRaye ? '#f4d276' : '#d2d7e2',
    roughness: 0.48
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: isRaye ? '#88ddff' : '#ff2244' });
  const bladeMat = new THREE.MeshStandardMaterial({
    color: isRaye ? '#e8f4ff' : '#ff1938',
    emissive: isRaye ? '#44aaff' : '#ff1133',
    emissiveIntensity: 1.25,
    roughness: 0.2
  });
  const auraMat = new THREE.MeshBasicMaterial({
    color: isRaye ? '#66ccff' : '#ff2244',
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const hips = new THREE.Group();
  hips.position.set(0, 1.0, 0);
  root.add(hips);

  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.22, 10), suitMat);
  hips.add(waist);

  const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.34, 10, 1, true), trimMat);
  skirt.position.set(0, -0.18, 0);
  hips.add(skirt);

  const torso = new THREE.Group();
  torso.position.set(0, 0.12, 0);
  hips.add(torso);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.46, 10), suitMat);
  chest.position.set(0, 0.23, 0);
  torso.add(chest);

  const jacket = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.28), trimMat);
  jacket.position.set(0, 0.31, 0);
  torso.add(jacket);

  const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.06), accentMat);
  scarf.position.set(0, 0.34, -0.16);
  torso.add(scarf);

  const head = new THREE.Group();
  head.position.set(0, 0.55, 0);
  torso.add(head);

  const face = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), skinMat);
  face.position.set(0, 0.2, 0);
  head.add(face);

  const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.215, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
  hairTop.position.set(0, 0.23, 0.02);
  head.add(hairTop);

  const hairBack = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.42, 8), hairMat);
  hairBack.position.set(0, 0.12, 0.17);
  hairBack.rotation.x = 0.45;
  head.add(hairBack);

  const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.04), eyeMat);
  eyes.position.set(0, 0.2, -0.185);
  head.add(eyes);

  function makeCloneArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.31, 0.4, 0);
    torso.add(shoulder);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.22, 4, 8), suitMat);
    upper.position.set(0, -0.15, 0);
    shoulder.add(upper);
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.29, 0);
    shoulder.add(elbow);
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.2, 4, 8), trimMat);
    forearm.position.set(0, -0.12, 0);
    elbow.add(forearm);
    const hand = new THREE.Group();
    hand.position.set(0, -0.25, 0);
    elbow.add(hand);
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.06), skinMat);
    palm.position.set(0, -0.04, 0);
    hand.add(palm);
    return { shoulder, elbow, hand };
  }

  const leftArm = makeCloneArm(-1);
  const rightArm = makeCloneArm(1);

  const sword = new THREE.Group();
  sword.position.set(0, -0.05, -0.04);
  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.26, 8), suitMat);
  hilt.rotation.x = Math.PI / 2;
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.07), accentMat);
  guard.position.set(0, 0, -0.14);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.022, 1.48), bladeMat);
  blade.position.set(0, 0, -0.9);
  const aura = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.015, 1.54), auraMat);
  aura.position.set(0, 0, -0.9);
  sword.add(hilt, guard, blade, aura);
  rightArm.hand.add(sword);

  function makeCloneLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.14, -0.05, 0);
    hips.add(hip);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.28, 4, 8), suitMat);
    thigh.position.set(0, -0.2, 0);
    hip.add(thigh);
    const knee = new THREE.Group();
    knee.position.set(0, -0.43, 0);
    hip.add(knee);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.42, 8), trimMat);
    shin.position.set(0, -0.21, 0);
    knee.add(shin);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.24), suitMat);
    boot.position.set(0, -0.43, -0.04);
    knee.add(boot);
    return { hip, knee };
  }

  const leftLeg = makeCloneLeg(-1);
  const rightLeg = makeCloneLeg(1);

  // Red -> White Invulnerability Ring around each split clone during =Zero's skill!
  const invulnRingMat = new THREE.MeshBasicMaterial({
    color: '#ff1a35',
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const invulnRing = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.04, 8, 28), invulnRingMat);
  invulnRing.rotation.x = Math.PI / 2;
  invulnRing.position.y = 1.05;
  root.add(invulnRing);

  root.visible = false;

  return {
    root,
    hips,
    torso,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    invulnRing,
    invulnRingMat,
    who
  };
}
