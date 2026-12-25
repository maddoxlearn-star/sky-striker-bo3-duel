import * as THREE from 'three';
import { ACES, ACE_ORDER, MAX_LP, SKILL_HITS_REQUIRED, getAce, getAttackZoneSpec, isSwordAce } from './aces.js';
import { createAceRig } from './rig.js';
import { VFXManager } from './vfx.js';
import { AceAnimator } from './animator.js';
import { ActionSFX } from './sfx.js';
import { createDuelNetClient } from './duelNet.js';

window.__skyLoader?.setProgress(58, 'Initializing 3D arena…');

// =========================================================================
// IPAD SAFARI ANTI-ZOOM & GESTURE GUARDS (Prevents accidental pinch / double-tap zoom)
// =========================================================================
(function installTouchZoomGuards() {
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
    window.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
  });

  // Block iOS Safari rapid double-tap zoom on gameplay controls & canvas while keeping pan-y scrolling & room code input intact
  let lastTouchEndAt = 0;
  document.addEventListener('touchend', (e) => {
    if (e.target?.closest?.('.hero-guide-scroll, .mp-lobby-scroll, input, textarea, button, a')) return;
    const now = performance.now();
    if (now - lastTouchEndAt <= 320) {
      e.preventDefault();
    }
    lastTouchEndAt = now;
  }, { passive: false });

  document.addEventListener('dblclick', (e) => {
    if (!e.target?.closest?.('.hero-guide-scroll, .mp-lobby-scroll, input, textarea')) {
      e.preventDefault();
    }
  }, { passive: false });

  // Prevent 2-finger pinch-zoom on non-scrollable document surface while preserving independent PointerEvents on joystick + buttons
  document.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    } else if (!e.target?.closest?.('.hero-guide-scroll, .mp-lobby-scroll')) {
      e.preventDefault();
    }
  }, { passive: false });

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      if (window.scrollX !== 0 || window.scrollY !== 0) {
        window.scrollTo(0, 0);
      }
    });
  }
})();

// =========================================================================
// SKY STRIKER ACE — BO3 3D REAL-TIME ACTION DUEL (v2)
// - Larger 36m Arena with Indestructible & Destructible Obstacles
// - Higher Flight (4.6m), +20% Faster Movement, 0s Dash Cooldown
// - 3000 LP (+200% HP), 8 Damaging Hits to Unlock Skill
// - Long-Press Manual Aiming on Attack & Skill + Imperfect Quick-Tap Auto-Aim
// - Basic Attacks Do NOT Stun (Only Skills Stun / CC)
// - BO3 Format: Pick 3 Heroes Before Match (1 Hero Per Round)
// =========================================================================

const ARENA_RADIUS = 36.0;
const BASE_MOVE_SPEED = 7.8 * 1.2; // +20% faster movement speed for every Ace (9.36 m/s)!
const FLY_ALTITUDE = 4.6;
const DESTRUCTIBLE_OBSTACLE_LP = 400;

const AI_PRESETS = {
  easy: {
    label: 'EASY',
    thinkInterval: 0.72,
    attackChance: 0.48,
    skillChance: 0.35,
    dodgeTelegraphChance: 0.18,
    flyChance: 0.16,
    aimJitter: 0.34,
    moveScale: 0.82
  },
  medium: {
    label: 'MEDIUM',
    thinkInterval: 0.42,
    attackChance: 0.72,
    skillChance: 0.62,
    dodgeTelegraphChance: 0.48,
    flyChance: 0.32,
    aimJitter: 0.2,
    moveScale: 0.96
  },
  hard: {
    label: 'HARD',
    thinkInterval: 0.22,
    attackChance: 0.88,
    skillChance: 0.85,
    dodgeTelegraphChance: 0.74,
    flyChance: 0.48,
    aimJitter: 0.08,
    moveScale: 1.05
  }
};

// Renderer & Stylized Anime Sky-Circuit Scene
const canvas = document.getElementById('stage-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#091324');
scene.fog = new THREE.FogExp2('#091324', 0.0058);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 320);

scene.add(new THREE.HemisphereLight('#b2e2ff', '#1b2b44', 1.22));
const keyLight = new THREE.DirectionalLight('#fff8ee', 1.38);
keyLight.position.set(22, 38, 24);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight('#38d9ff', 0.88);
rimLight.position.set(-22, 18, -24);
scene.add(rimLight);

// =========================================================================
// LARGE 36m ARENA + INDESTRUCTIBLE & DESTRUCTIBLE OBSTACLES
// =========================================================================
const obstacles = [];
const obstacleGroup = new THREE.Group();
scene.add(obstacleGroup);

function buildLargeDuelArena() {
  const stage = new THREE.Group();

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0d1a2f';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(0, 229, 255, 0.24)';
  ctx.lineWidth = 2.5;
  [52, 108, 168, 224, 248].forEach((r) => {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * 52, 256 + Math.sin(a) * 52);
    ctx.lineTo(256 + Math.cos(a) * 248, 256 + Math.sin(a) * 248);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);

  const deck = new THREE.Mesh(
    new THREE.CylinderGeometry(ARENA_RADIUS + 1.4, ARENA_RADIUS + 3.2, 1.5, 56),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.45 })
  );
  deck.position.y = -0.75;
  stage.add(deck);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(ARENA_RADIUS + 1.1, 0.22, 10, 64),
    new THREE.MeshBasicMaterial({ color: '#00e5ff' })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.08;
  stage.add(rim);

  // Outer perimeter beacons (strictly outside ARENA_RADIUS) — individual mats so blocking beacons fade to 20% opacity!
  const beaconOccluders = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bx = Math.cos(a) * (ARENA_RADIUS + 1.8);
    const bz = Math.sin(a) * (ARENA_RADIUS + 1.8);
    const g = new THREE.Group();
    g.position.set(bx, 0, bz);
    g.rotation.y = -a;
    const bMat = new THREE.MeshStandardMaterial({ color: '#1b2d4a', roughness: 0.3, metalness: 0.65, transparent: true, opacity: 1 });
    bMat.userData.baseOpacity = 1;
    const sMat = new THREE.MeshBasicMaterial({ color: '#00e5ff', transparent: true, opacity: 1 });
    sMat.userData.baseOpacity = 1;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.4, 0.95), bMat);
    base.position.y = 2.7;
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.8, 1.02), sMat);
    strip.position.y = 2.75;
    g.add(base, strip);
    stage.add(g);
    beaconOccluders.push({ x: bx, z: bz, radius: 1.2, height: 5.4, destroyed: false, mats: [bMat, sMat], viewOpacity: 1.0 });
  }

  const skyRing = new THREE.Mesh(
    new THREE.TorusGeometry(62, 0.32, 8, 72),
    new THREE.MeshBasicMaterial({ color: '#1f5e88', transparent: true, opacity: 0.42 })
  );
  skyRing.rotation.x = Math.PI * 0.46;
  skyRing.position.set(0, 18, 0);
  stage.add(skyRing);

  const skyRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(82, 0.26, 8, 72),
    new THREE.MeshBasicMaterial({ color: '#ffae2b', transparent: true, opacity: 0.26 })
  );
  skyRing2.rotation.x = Math.PI * 0.56;
  skyRing2.rotation.y = 0.25;
  skyRing2.position.set(0, 26, 0);
  stage.add(skyRing2);

  scene.add(stage);
  return { skyRing, skyRing2, beaconOccluders };
}

function rebuildArenaObstacles() {
  // Clean existing obstacle meshes
  while (obstacleGroup.children.length > 0) {
    const ch = obstacleGroup.children.pop();
    ch.traverse((n) => {
      if (n.geometry) n.geometry.dispose();
      if (n.material) n.material.dispose();
    });
  }
  obstacles.length = 0;

  // 4 Tall Indestructible Titanium Bastion Pillars (height 6.0m -> blocks ground & aerial attacks!)
  const indestructibleSpots = [
    { x: -13.5, z: -11.5 },
    { x: 13.5, z: -11.5 },
    { x: -13.5, z: 11.5 },
    { x: 13.5, z: 11.5 }
  ];
  indestructibleSpots.forEach((pt) => {
    const g = new THREE.Group();
    g.position.set(pt.x, 0, pt.z);
    const bodyMat = new THREE.MeshStandardMaterial({ color: '#1b2b44', roughness: 0.35, metalness: 0.7, transparent: true, opacity: 1 });
    bodyMat.userData.baseOpacity = 1;
    const bandMat1 = new THREE.MeshBasicMaterial({ color: '#00e5ff', transparent: true, opacity: 1 });
    bandMat1.userData.baseOpacity = 1;
    const bandMat2 = new THREE.MeshBasicMaterial({ color: '#00e5ff', transparent: true, opacity: 1 });
    bandMat2.userData.baseOpacity = 1;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.55, 6.0, 6), bodyMat);
    body.position.y = 3.0;
    const band1 = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.35, 0.32, 6), bandMat1);
    band1.position.y = 1.6;
    const band2 = new THREE.Mesh(new THREE.CylinderGeometry(2.22, 2.22, 0.32, 6), bandMat2);
    band2.position.y = 4.6;
    g.add(body, band1, band2);
    obstacleGroup.add(g);
    obstacles.push({
      mesh: g,
      mats: [bodyMat, bandMat1, bandMat2],
      viewOpacity: 1.0,
      x: pt.x,
      z: pt.z,
      radius: 2.55,
      height: 6.0,
      destructible: false,
      hp: Infinity,
      maxHp: Infinity,
      destroyed: false
    });
  });

  // 6 Destructible Amber-Crystal Barriers (height 3.4m, 400 LP -> blocks attacks, can be broken by attacking OR flown over at 4.6m!)
  const destructibleSpots = [
    { x: 0, z: -9.5 },
    { x: 0, z: 9.5 },
    { x: -9.0, z: 0 },
    { x: 9.0, z: 0 },
    { x: -21.0, z: 0 },
    { x: 21.0, z: 0 }
  ];
  destructibleSpots.forEach((pt) => {
    const g = new THREE.Group();
    g.position.set(pt.x, 0, pt.z);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: '#ff9624',
      emissive: '#ff5e14',
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.35,
      transparent: true,
      opacity: 1
    });
    bodyMat.userData.baseOpacity = 1;
    const capMat = new THREE.MeshBasicMaterial({ color: '#ffd966', wireframe: true, transparent: true, opacity: 0.75 });
    capMat.userData.baseOpacity = 0.75;
    const ringMat = new THREE.MeshBasicMaterial({ color: '#ffbb24', transparent: true, opacity: 1 });
    ringMat.userData.baseOpacity = 1;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.95, 3.4, 6), bodyMat);
    core.position.y = 1.7;
    const crystalCap = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), capMat);
    crystalCap.position.y = 3.2;
    const baseRing = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.08, 6, 6), ringMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.1;
    g.add(core, crystalCap, baseRing);
    obstacleGroup.add(g);
    obstacles.push({
      mesh: g,
      bodyMat,
      mats: [bodyMat, capMat, ringMat],
      viewOpacity: 1.0,
      x: pt.x,
      z: pt.z,
      radius: 2.05,
      height: 3.4,
      destructible: true,
      hp: DESTRUCTIBLE_OBSTACLE_LP,
      maxHp: DESTRUCTIBLE_OBSTACLE_LP,
      destroyed: false,
      shakeTimer: 0
    });
  });
}

const stageProps = buildLargeDuelArena();
rebuildArenaObstacles();

// Smoothly fade any obstacle or wall blocking the TPS camera-to-player line of sight down to 20% opacity!
function updateCameraOcclusion(dt) {
  const camX = camera.position.x;
  const camY = camera.position.y;
  const camZ = camera.position.z;
  const pPos = player.rig.root.position;
  const px = pPos.x;
  const py = pPos.y + 1.35;
  const pz = pPos.z;
  const segX = px - camX;
  const segZ = pz - camZ;
  const segLenSq = segX * segX + segZ * segZ;
  const activeTps = gamePhase === 'fight' || gamePhase === 'test';
  const blend = 1 - Math.exp(-12 * Math.max(0, dt));

  const allOccluders = [...obstacles, ...(stageProps.beaconOccluders || [])];
  for (const obs of allOccluders) {
    if (obs.destroyed || !obs.mats) continue;
    let blocking = false;
    if (activeTps && segLenSq > 0.25) {
      const t = ((obs.x - camX) * segX + (obs.z - camZ) * segZ) / segLenSq;
      if (t > 0.02 && t < 0.96) {
        const closestX = camX + segX * t;
        const closestZ = camZ + segZ * t;
        const distHoriz = Math.hypot(obs.x - closestX, obs.z - closestZ);
        const rayY = camY + (py - camY) * t;
        if (distHoriz <= obs.radius + 1.15 && rayY <= obs.height + 0.9) {
          blocking = true;
        }
      }
    }
    const targetOp = blocking ? 0.20 : 1.0;
    obs.viewOpacity += (targetOp - obs.viewOpacity) * blend;
    for (const m of obs.mats) {
      const baseOp = m.userData.baseOpacity ?? 1.0;
      m.opacity = baseOp * obs.viewOpacity;
      m.depthWrite = obs.viewOpacity > 0.65;
    }
  }
}

const vfx = new VFXManager(scene);
const sfx = new ActionSFX();

// =========================================================================
// TRUE 3D MULTI-ZONE AIMING TELEGRAPH (Center 100% Core + Left/Right 50% Wedges)
// Purely visual translucent 3D geometry & crisp edge lines (no text/numbers).
// Matches each Ace's exact real hitbox angle, range, and weapon class!
// =========================================================================
function build3DWedgeGeometry(a0, a1, range, halfH, segs = 8, curvedFront = true) {
  const positions = [];
  const edgePts = [];
  const pushTri = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz);
  };
  const pushEdge = (ax, ay, az, bx, by, bz) => {
    edgePts.push(ax, ay, az, bx, by, bz);
  };

  // Sample outer boundary points from angle a0 to a1 along -Z
  const pts = [];
  const rMid0 = Math.cos(a0);
  const rMid1 = Math.cos(a1);
  for (let i = 0; i <= segs; i++) {
    const f = i / segs;
    const ang = a0 + (a1 - a0) * f;
    let x, z;
    if (curvedFront) {
      x = Math.sin(ang) * range;
      z = -Math.cos(ang) * range;
    } else {
      // Faceted/blunt shockwave front for Kaina's mecha-arm impact fan
      const p0x = Math.sin(a0) * range;
      const p0z = -rMid0 * range;
      const p1x = Math.sin(a1) * range;
      const p1z = -rMid1 * range;
      x = p0x + (p1x - p0x) * f;
      z = p0z + (p1z - p0z) * f;
    }
    pts.push([x, z]);
  }

  // Slight origin taper so apex stays crisp at character chest
  const h0 = halfH * 0.28;
  const h1 = halfH;

  for (let i = 0; i < segs; i++) {
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[i + 1];
    // Top & bottom translucent fan faces
    pushTri(0, h0, 0, x0, h1, z0, x1, h1, z1);
    pushTri(0, -h0, 0, x1, -h1, z1, x0, -h1, z0);
    // Front vertical rim face
    pushTri(x0, h1, z0, x0, -h1, z0, x1, h1, z1);
    pushTri(x1, h1, z1, x0, -h1, z0, x1, -h1, z1);
    // Crisp top & bottom front arc edge lines
    pushEdge(x0, h1, z0, x1, h1, z1);
    pushEdge(x0, -h1, z0, x1, -h1, z1);
  }

  // Side flanking walls at a0 and a1 + crisp radial boundary edge rails
  const [sx0, sz0] = pts[0];
  const [sx1, sz1] = pts[segs];
  pushTri(0, h0, 0, 0, -h0, 0, sx0, h1, sz0);
  pushTri(sx0, h1, sz0, 0, -h0, 0, sx0, -h1, sz0);
  pushTri(0, h0, 0, sx1, h1, sz1, 0, -h0, 0);
  pushTri(sx1, h1, sz1, sx1, -h1, sz1, 0, -h0, 0);

  // Clean crisp 3D wireframe edge rails along left/right flanks & vertical corner posts
  pushEdge(0, h0, 0, sx0, h1, sz0);
  pushEdge(0, -h0, 0, sx0, -h1, sz0);
  pushEdge(sx0, -h1, sz0, sx0, h1, sz0);
  pushEdge(0, h0, 0, sx1, h1, sz1);
  pushEdge(0, -h0, 0, sx1, -h1, sz1);
  pushEdge(sx1, -h1, sz1, sx1, h1, sz1);

  const meshGeo = new THREE.BufferGeometry();
  meshGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  meshGeo.computeVertexNormals();

  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePts, 3));
  return { meshGeo, edgeGeo };
}

function createAimIndicator() {
  const grp = new THREE.Group();
  grp.visible = false;

  const lineMat = new THREE.MeshBasicMaterial({
    color: '#fff6d8',
    transparent: true,
    opacity: 0.90,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const centerFillMat = new THREE.MeshBasicMaterial({
    color: '#ffaa33',
    transparent: true,
    opacity: 0.30,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const centerEdgeMat = new THREE.LineBasicMaterial({
    color: '#fff4cc',
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const sideFillMat = new THREE.MeshBasicMaterial({
    color: '#ff6622',
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const sideEdgeMat = new THREE.LineBasicMaterial({
    color: '#ff9944',
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  // Narrow bright inner center beam + tip arrowhead (100% direct-hit spine!)
  const stripGeo = new THREE.CylinderGeometry(0.08, 0.14, 1.0, 10, 1, true);
  stripGeo.rotateX(Math.PI / 2);
  const strip = new THREE.Mesh(stripGeo, lineMat);
  strip.position.set(0, 0, -0.5);

  const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 8), lineMat);
  arrowHead.rotation.x = -Math.PI / 2;
  arrowHead.position.set(0, 0, -1.05);

  // Clean subtle single-beam cone for non-sword characters (Shizuku, Kaina), skills, and dodge
  const singleConeMat = new THREE.MeshBasicMaterial({
    color: '#00e5ff',
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const singleConeGeo = new THREE.ConeGeometry(0.24, 1.0, 14, 1, true);
  singleConeGeo.rotateX(Math.PI / 2);
  singleConeGeo.translate(0, 0, -0.5);
  const singleCone = new THREE.Mesh(singleConeGeo, singleConeMat);

  // Sword-only 3D multi-zone fan container (rebuilt only when Ace or attack type changes)
  const zoneGroup = new THREE.Group();
  grp.add(strip, arrowHead, singleCone, zoneGroup);
  scene.add(grp);

  const ind = {
    grp,
    strip,
    arrowHead,
    singleCone,
    singleConeMat,
    zoneGroup,
    lineMat,
    centerFillMat,
    centerEdgeMat,
    sideFillMat,
    sideEdgeMat,
    builtKey: '',
    rebuildZones(aceId, type) {
      const key = `${aceId}:${type}`;
      if (this.builtKey === key) return;
      this.builtKey = key;

      while (this.zoneGroup.children.length) {
        const ch = this.zoneGroup.children.pop();
        ch.geometry?.dispose?.();
      }
      if (type === 'dodge') return;

      const spec = getAttackZoneSpec(aceId, type);
      if (!spec.multiZone) return;

      const halfH = (spec.slabH || 0.45) * 0.5;

      // 1. Center 100% Direct-Hit 3D Wedge + Crisp Inner Boundary Rails (matches annotated sword diagram)
      const cGeo = build3DWedgeGeometry(-spec.centerHalf, spec.centerHalf, spec.range, halfH, 6, true);
      this.zoneGroup.add(new THREE.Mesh(cGeo.meshGeo, this.centerFillMat));
      this.zoneGroup.add(new THREE.LineSegments(cGeo.edgeGeo, this.centerEdgeMat));

      // 2. Left Flanking 50% Outer 3D Wedge + Clean Crisp Outer Edge Lines
      const lGeo = build3DWedgeGeometry(-spec.outerHalf, -spec.centerHalf, spec.range, halfH * 0.84, 7, true);
      this.zoneGroup.add(new THREE.Mesh(lGeo.meshGeo, this.sideFillMat));
      this.zoneGroup.add(new THREE.LineSegments(lGeo.edgeGeo, this.sideEdgeMat));

      // 3. Right Flanking 50% Outer 3D Wedge + Clean Crisp Outer Edge Lines
      const rGeo = build3DWedgeGeometry(spec.centerHalf, spec.outerHalf, spec.range, halfH * 0.84, 7, true);
      this.zoneGroup.add(new THREE.Mesh(rGeo.meshGeo, this.sideFillMat));
      this.zoneGroup.add(new THREE.LineSegments(rGeo.edgeGeo, this.sideEdgeMat));
    }
  };
  return ind;
}
const aimIndicator = createAimIndicator();

// =========================================================================
// FIGHTER FACTORY (Balanced Per-Hero LP, 8-Hit Skill Charge, All 5 Passives!)
// =========================================================================
const DODGE_COOLDOWN = 1.0; // 1.0-second cooldown for dodging

function createFighter(side, initialAceId, spawnX, spawnZ) {
  const rig = createAceRig(initialAceId);
  const ace = getAce(initialAceId);
  const maxHp = ace.maxLp || MAX_LP;
  rig.root.position.set(spawnX, 0, spawnZ);
  scene.add(rig.root);

  return {
    side,
    rig,
    anim: null,
    hp: maxHp,
    maxHp,
    skillHits: 0,        // Needs 8 damaging hits on opponent to unlock Skill!
    dodgeCd: 0,          // 1.0s dodge countdown timer
    clashImmuneTimer: 0, // Brief post-clash immunity so simultaneous weapon collision deals 0 damage!
    // All 5 Approved Passives
    kagariTime: 0,       // +3% ATK over 30s (max +10%)
    shizukuShieldCd: 0,  // 0 = Blue Circle READY (-30% DMG on 1st hit), else 30s CD
    kainaHealPulseCd: 0,
    // Stats
    damageDealt: 0
  };
}

const player = createFighter('player', 'kagari', 0, 16);
const rival = createFighter('rival', 'zero', 0, -16);
window.__skyLoader?.setProgress(76, 'Preparing 5 Sky Striker Aces…');

// DOM references
const dmgLayer = document.getElementById('dmg-layer');
const ui = {
  // BO3 Draft Menu
  menuOverlay: document.getElementById('menu-overlay'),
  slotBtns: document.querySelectorAll('.slot-btn'),
  menuAceBtns: document.querySelectorAll('.menu-ace-btn'),
  menuDiffBtns: document.querySelectorAll('.diff-btn'),
  menuAceName: document.getElementById('menu-ace-name'),
  menuAceRole: document.getElementById('menu-ace-role'),
  menuAcePassive: document.getElementById('menu-ace-passive'),
  btnStartMatch: document.getElementById('btn-start-match'),
  // Hero Introduction Modal
  btnHeroGuide: document.getElementById('btn-hero-guide'),
  heroGuideOverlay: document.getElementById('hero-guide-overlay'),
  btnCloseHeroGuide: document.getElementById('btn-close-hero-guide'),
  guideSelectBtns: document.querySelectorAll('.hg-select-btn'),
  // 5s Intro & START slam
  introOverlay: document.getElementById('vs-intro'),
  introRoundTag: document.getElementById('intro-round-tag'),
  introPName: document.getElementById('intro-p-name'),
  introPSub: document.getElementById('intro-p-sub'),
  introRName: document.getElementById('intro-r-name'),
  introRSub: document.getElementById('intro-r-sub'),
  introCount: document.getElementById('intro-count'),
  introProgress: document.getElementById('intro-progress'),
  btnSkipIntro: document.getElementById('btn-skip-intro'),
  startBanner: document.getElementById('start-banner'),
  // Combat HUD
  duelHud: document.getElementById('duel-hud'),
  pName: document.getElementById('p-name'),
  pHpFill: document.getElementById('p-hp-fill'),
  pHpText: document.getElementById('p-hp-text'),
  pPassive: document.getElementById('p-passive'),
  rName: document.getElementById('r-name'),
  rHpFill: document.getElementById('r-hp-fill'),
  rHpText: document.getElementById('r-hp-text'),
  rPassive: document.getElementById('r-passive'),
  rSkillCharge: document.getElementById('r-skill-charge'),
  roundBadge: document.getElementById('round-badge'),
  pPips: document.querySelectorAll('.p-pip'),
  rPips: document.querySelectorAll('.r-pip'),
  matchTimer: document.getElementById('match-timer'),
  moveBanner: document.getElementById('move-banner'),
  btnLockCam: document.getElementById('btn-lock-cam'),
  btnMenu: document.getElementById('btn-to-menu'),
  // Touch Controls
  joyZone: document.getElementById('joy-zone'),
  joyStick: document.getElementById('joy-stick'),
  btnAttack: document.getElementById('btn-attack'),
  btnSkill: document.getElementById('btn-skill'),
  skillChargeLabel: document.getElementById('skill-charge-label'),
  skillChargeBar: document.getElementById('skill-charge-bar'),
  btnFly: document.getElementById('btn-fly'),
  flyFuelLabel: document.getElementById('fly-fuel-label'),
  flyFuelBar: document.getElementById('fly-fuel-bar'),
  btnDodge: document.getElementById('btn-dodge'),
  dodgeCdLabel: document.getElementById('dodge-cd-label'),
  dodgeCdBar: document.getElementById('dodge-cd-bar'),
  aimHint: document.getElementById('aim-hint'),
  // Testing Section UI (Front page corner button + live free-move test bar, hidden during BO3 matches!)
  btnTestingSection: document.getElementById('btn-testing-section'),
  testToolbar: document.getElementById('test-toolbar'),
  testAceBtns: document.querySelectorAll('.test-ace-btn'),
  testDistReadout: document.getElementById('test-dist-readout'),
  btnTestSkill: document.getElementById('btn-test-skill'),
  btnTestHit: document.getElementById('btn-test-hit'),
  btnTestAi: document.getElementById('btn-test-ai'),
  btnTestSwapRival: document.getElementById('btn-test-swap-rival'),
  btnTestReset: document.getElementById('btn-test-reset'),
  btnTestExit: document.getElementById('btn-test-exit'),
  // Result Overlay
  resultOverlay: document.getElementById('result-overlay'),
  resultTitle: document.getElementById('result-title'),
  resultSub: document.getElementById('result-sub'),
  resultScore: document.getElementById('result-score'),
  resultDmg: document.getElementById('result-dmg'),
  resultTime: document.getElementById('result-time'),
  btnRematch: document.getElementById('btn-rematch'),
  btnChangeAce: document.getElementById('btn-change-ace'),
  // Online Room-Code Multiplayer Lobby & Status UI
  btnOnlineLobby: document.getElementById('btn-online-lobby'),
  menuMpStatusDot: document.getElementById('menu-mp-status-dot'),
  menuMpStatusText: document.getElementById('menu-mp-status-text'),
  mpLobbyOverlay: document.getElementById('mp-lobby-overlay'),
  btnCloseMpLobby: document.getElementById('btn-close-mp-lobby'),
  mpStatusDot: document.getElementById('mp-status-dot'),
  mpStatusText: document.getElementById('mp-status-text'),
  mpYourLineup: document.getElementById('mp-your-lineup'),
  mpPeerLineup: document.getElementById('mp-peer-lineup'),
  btnMpCreate: document.getElementById('btn-mp-create'),
  mpRoomPanel: document.getElementById('mp-room-panel'),
  mpRoomCode: document.getElementById('mp-room-code'),
  mpRoleNote: document.getElementById('mp-role-note'),
  btnMpCopyInvite: document.getElementById('btn-mp-copy-invite'),
  btnMpLeave: document.getElementById('btn-mp-leave'),
  btnMpStartMatch: document.getElementById('btn-mp-start-match'),
  mpJoinSection: document.getElementById('mp-join-section'),
  inputMpCode: document.getElementById('input-mp-code'),
  btnMpJoin: document.getElementById('btn-mp-join'),
  mpLobbyError: document.getElementById('mp-lobby-error'),
  btnMpPlaySolo: document.getElementById('btn-mp-play-solo'),
  hudMpPill: document.getElementById('hud-mp-pill'),
  hudMpDot: document.getElementById('hud-mp-dot'),
  hudMpText: document.getElementById('hud-mp-text')
};

// BO3 Match & Free-Move Testing Section State
let gamePhase = 'menu'; // menu | intro | fight | roundend | gameover | test
let playerLineup = ['kagari', 'hayate', 'zero']; // 3 chosen heroes for BO3 (1 per round!)
let rivalLineup = ['shizuku', 'kaina', 'zero'];
let activeDraftSlot = 0;
let difficulty = 'medium';

let currentRound = 0; // 0, 1, 2
let playerWins = 0;
let rivalWins = 0;
let totalPlayerDamage = 0;
let totalMatchTime = 0;

let introElapsed = 0;
let introLastSec = 6;
let startBannerTimer = 0;
let moveBannerTimer = 0;
let roundEndTimer = 0;
let lastRoundWinner = null;
let autoLockCam = true;

// Testing Section state (Free-move 3D arena with all obstacles, heroes, dummy/AI toggle & instant skill refill!)
let testAiEnabled = false;
let testRivalIdx = 3; // starts as 4-arm Kaina dummy
let testRevivePlayer = 0;
let testReviveRival = 0;

// Online Room-Code 1v1 Multiplayer State (Host = Authoritative Source of Truth!)
const mpSession = {
  active: false,
  syncAccum: 0
};
const MP_SYNC_INTERVAL = 0.04; // 25 updates/sec

const remoteRival = {
  hasData: false,
  x: 0,
  y: 0,
  z: -16,
  yaw: 0,
  isFlying: false,
  flyFuel: 5,
  loco: 'idle'
};

let duelNet = null;

function isOnlineFight() {
  return Boolean(mpSession.active && gamePhase !== 'test' && duelNet && duelNet.isOnline());
}

function isAuthoritative() {
  return !isOnlineFight() || duelNet.isHost();
}

function sendLocalAction(act, data = {}) {
  if (!isOnlineFight()) return;
  duelNet.sendRelay({ t: 'act', a: act, ...data });
}

function sendAuthEvent(type, data = {}) {
  if (!isOnlineFight() || !duelNet.isHost()) return;
  duelNet.sendRelay({ t: type, ...data });
}

function isActiveArena() {
  return gamePhase === 'fight' || gamePhase === 'test';
}

function showBanner(text, color = '#00e5ff', dur = 1.45) {
  ui.moveBanner.textContent = text;
  ui.moveBanner.style.color = color;
  ui.moveBanner.classList.add('visible');
  moveBannerTimer = dur;
}

function spawnFloatingTag(worldPos, text, color = '#ffffff', heavy = false) {
  const proj = worldPos.clone().project(camera);
  if (proj.z > 1) return;
  const sx = (proj.x * 0.5 + 0.5) * window.innerWidth;
  const sy = (-proj.y * 0.5 + 0.5) * window.innerHeight;
  const el = document.createElement('div');
  el.className = `dmg-pop ${heavy ? 'dmg-heavy' : ''}`;
  el.textContent = text;
  el.style.color = color;
  el.style.left = `${sx + (Math.random() - 0.5) * 26}px`;
  el.style.top = `${sy + (Math.random() - 0.5) * 18}px`;
  dmgLayer.appendChild(el);
  setTimeout(() => el.remove(), 840);
}

// =========================================================================
// OBSTACLE COLLISION & LINE-OF-SIGHT BLOCKING / DESTRUCTION
// =========================================================================
function resolveObstacleCollisions(fighter) {
  const fY = fighter.rig.root.position.y;
  let x = fighter.anim.homePos.x;
  let z = fighter.anim.homePos.z;
  const charRadius = 0.65;

  for (const obs of obstacles) {
    if (obs.destroyed) continue;
    // If flying cleanly ABOVE a shorter destructible crystal barrier (e.g. 4.6m > 3.4m), soar right over it!
    if (fY > obs.height + 0.35) continue;

    const dx = x - obs.x;
    const dz = z - obs.z;
    const d = Math.hypot(dx, dz);
    const minDist = obs.radius * 0.92 + charRadius;
    if (d < minDist) {
      if (d < 0.001) {
        x += minDist;
      } else {
        const push = minDist - d;
        x += (dx / d) * push;
        z += (dz / d) * push;
      }
    }
  }
  fighter.anim.setHomePos(x, z);
}

// Slim, accurate core-pillar ray-circle intersection so attacks near obstacles/walls are NEVER eaten by invisible padding!
function findBlockingObstacle(originPos, aimDir, maxDist) {
  let closestObs = null;
  let closestT = maxDist;
  const ox = originPos.x;
  const oz = originPos.z;
  const dx = aimDir.x;
  const dz = aimDir.z;

  for (const obs of obstacles) {
    if (obs.destroyed) continue;
    // High-altitude flyers (y >= 4.6m) shoot cleanly over shorter 3.4m crystal barriers!
    if (originPos.y > obs.height + 0.45) continue;

    const fx = obs.x - ox;
    const fz = obs.z - oz;
    const proj = fx * dx + fz * dz;
    const hitR = obs.radius * 0.76; // Slim solid core radius (prevents side-grazing near obstacles!)
    const distSq = fx * fx + fz * fz;
    const perpSq = distSq - proj * proj;
    if (perpSq > hitR * hitR) continue;

    const halfChord = Math.sqrt(Math.max(0, hitR * hitR - perpSq));
    const tEnter = proj - halfChord;
    const tExit = proj + halfChord;

    // Ignore obstacles behind the ray or that the ray is only skimming as it exits near origin
    if (tExit <= 0.45 || tEnter >= closestT) continue;
    // If attacker is right beside the pillar and aiming away/past it, don't let the pillar swallow the shot!
    if (tEnter < 0.15 && proj < 0.25) continue;

    const hitT = Math.max(0.25, tEnter);
    if (hitT < closestT) {
      closestT = hitT;
      closestObs = obs;
    }
  }
  return closestObs ? { obs: closestObs, dist: closestT } : null;
}

// Checks whether a solid obstacle core genuinely sits directly BETWEEN attacker and defender
function findObstacleBetween(originPos, defenderPos) {
  const dx = defenderPos.x - originPos.x;
  const dz = defenderPos.z - originPos.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 2.6) return null; // Point-blank combat beside an obstacle/wall never gets swallowed!
  const dir = new THREE.Vector3(dx / dist, 0, dz / dist);
  const hit = findBlockingObstacle(originPos, dir, dist - 0.65);
  return hit;
}

// Clips Shizuku / Hayate 3D visual beams right onto any solid blocking cover (respecting 3D height!)
function resolveArenaBeamEnd(originPos, aimDir, maxRange, rawEnd) {
  const horizLen = Math.hypot(aimDir.x, aimDir.z);
  if (horizLen < 0.001) return rawEnd;
  const hDir = new THREE.Vector3(aimDir.x / horizLen, 0, aimDir.z / horizLen);
  const hit = findBlockingObstacle(originPos, hDir, maxRange * horizLen);
  if (!hit) return rawEnd;
  const t3d = hit.dist / horizLen;
  const hitY = originPos.y + aimDir.y * t3d;
  // If the 3D beam passes cleanly OVER the obstacle top, do NOT clip it!
  if (hitY > hit.obs.height + 0.35) return rawEnd;
  return new THREE.Vector3(
    originPos.x + aimDir.x * t3d,
    Math.max(0.25, hitY),
    originPos.z + aimDir.z * t3d
  );
}

// Exact 3D distance from point P to 3D line segment A -> B (used for 3D height-aware WYSIWYG beam & dive hitboxes!)
function pointToSegmentDist3D(p, a, b) {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const abz = b.z - a.z;
  const abLenSq = abx * abx + aby * aby + abz * abz;
  if (abLenSq < 0.0001) return p.distanceTo(a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby + (p.z - a.z) * abz) / abLenSq));
  const cx = a.x + abx * t;
  const cy = a.y + aby * t;
  const cz = a.z + abz * t;
  return Math.hypot(p.x - cx, p.y - cy, p.z - cz);
}

function hitObstacle(obs, lpDamage, fromAuth = false) {
  if (!obs) return;
  if (isOnlineFight() && !isAuthoritative() && !fromAuth) return;
  const hitPos = new THREE.Vector3(obs.x, Math.min(obs.height * 0.65, 2.0), obs.z);
  sfx.playImpact(false);
  vfx.spawnSparks({ pos: hitPos, color: obs.destructible ? '#ffaa22' : '#00e5ff', count: 14, speed: 7.5 });

  if (!obs.destructible) {
    spawnFloatingTag(hitPos, 'BLOCKED!', '#00e5ff', false);
    if (isOnlineFight() && isAuthoritative()) {
      sendAuthEvent('auth_obs', { idx: obstacles.indexOf(obs), dmg: Math.round(lpDamage), destroyed: false, indestructible: true });
    }
    return;
  }

  obs.hp = Math.max(0, obs.hp - lpDamage);
  obs.shakeTimer = 0.22;
  const hpRatio = obs.hp / obs.maxHp;
  if (obs.bodyMat) {
    obs.bodyMat.color.set(hpRatio < 0.45 ? '#ff3a1f' : '#ff7b18');
    obs.bodyMat.emissiveIntensity = 0.45 + (1 - hpRatio) * 0.9;
  }
  spawnFloatingTag(hitPos, `-${Math.round(lpDamage)} COVER`, '#ffbb24', false);

  if (obs.hp <= 0) {
    obs.destroyed = true;
    obs.mesh.visible = false;
    sfx.playImpact(true);
    vfx.triggerShake(0.25, 0.18);
    vfx.spawnObstacleShatter({ pos: new THREE.Vector3(obs.x, 0, obs.z), color: '#ffaa22' });
    spawnFloatingTag(hitPos, 'DESTROYED!', '#ff6218', true);
  }

  if (isOnlineFight() && isAuthoritative()) {
    sendAuthEvent('auth_obs', { idx: obstacles.indexOf(obs), hp: obs.hp, dmg: Math.round(lpDamage), destroyed: obs.destroyed });
  }
}

// =========================================================================
// 3D HEIGHT-AWARE COMBAT HIT RESOLUTION
// - Matches every hero's actual 3D light-effect volume (beam3d, capsule3d, sphere3d, arc3d)!
// - Flying vs Ground height differences strictly respect the 3D light volume!
// - Immediately syncs HUD on every hit so 0 LP displays simultaneously on KO!
// =========================================================================
function computeLpDamage(payload) {
  if (typeof payload.lpDamage === 'number' && payload.lpDamage > 0) {
    return Math.round(payload.lpDamage);
  }
  if (payload.isSkill) {
    return Math.round((payload.damagePct / 100) * MAX_LP);
  }
  return Math.round(payload.damagePct * 10);
}

function applyDirectFighterDamage(attacker, defender, { lpDamage, pos, heavy = false, isSkill = false, pushbackDir = null, pushbackDist = null, chainRootDur = null }) {
  if (!isActiveArena() || defender.hp <= 0) return false;
  // In online 1v1, ONLY Host computes authoritative HP damage & KO (Guest receives auth_dmg packet)!
  if (isOnlineFight() && !isAuthoritative()) return false;

  // 1. =Zero Skill Invulnerability (0 DMG until skill ends!)
  if (defender.anim.isInvulnerable()) {
    const p = defender.rig.root.position.clone().add(new THREE.Vector3(0, 1.5, 0));
    vfx.spawnRing({ pos: p, color: '#ffffff', startR: 0.3, endR: 2.2, life: 0.3, vertical: true });
    spawnFloatingTag(p, 'IMMUNE!', '#ffffff', true);
    return false;
  }

  // 2. Dash / Dodge I-Frames (Disabled — dodging relies on longer 8.8m dash distance!)
  if (defender.anim.isDodgeInvuln()) {
    const p = defender.rig.root.position.clone().add(new THREE.Vector3(0, 1.5, 0));
    spawnFloatingTag(p, 'DODGED!', '#2eff9b', false);
    return false;
  }

  let finalDmg = lpDamage;
  const defId = defender.rig.getAceId();
  let shieldTriggered = false;
  let kagariChargeDR = false;

  // 3. Kagari Skill Charge: 80% Damage Reduction during her 1.0s charge!
  if (defender.anim.isKagariCharging()) {
    finalDmg = Math.max(1, Math.round(finalDmg * 0.2));
    kagariChargeDR = true;
    vfx.spawnRing({ pos: defender.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0)), color: '#ffbb24', startR: 0.6, endR: 2.4, life: 0.32, vertical: true });
  }

  // 4. Shizuku Passive (Picture 1 Crystal Hex Shield): -30% DMG on 1st hit taken (30s CD!)
  if (defId === 'shizuku' && defender.shizukuShieldCd <= 0) {
    finalDmg = Math.round(finalDmg * 0.7);
    defender.shizukuShieldCd = 30.0;
    defender.rig.shizukuBlueCircle.visible = false;
    shieldTriggered = true;
    vfx.spawnShizukuDeflect({ pos: defender.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0)) });
  }

  defender.hp = Math.max(0, defender.hp - finalDmg);
  if (attacker) {
    attacker.damageDealt += finalDmg;
    if (attacker.side === 'player') totalPlayerDamage += finalDmg;

    // 5. 8-Hit Skill Charge: ONLY basic attacks that deal damage to the opponent charge Skill (+1 / 8)!
    if (!isSkill && finalDmg > 0 && attacker.skillHits < SKILL_HITS_REQUIRED) {
      attacker.skillHits = Math.min(SKILL_HITS_REQUIRED, attacker.skillHits + 1);
      if (attacker.side === 'player' && attacker.skillHits === SKILL_HITS_REQUIRED) {
        showBanner('SKILL READY! (8/8 HITS — PRESS THEN HOLD TO AIM)', '#00e5ff', 1.8);
        sfx.playCountdownTick(true);
      }
    }
  }

  const tagColor = kagariChargeDR
    ? '#ffaa22'
    : (shieldTriggered
      ? '#38d9ff'
      : (defender.side === 'rival' ? (heavy ? '#ffbe0b' : '#ffffff') : '#ff4d5e'));
  const tagText = kagariChargeDR
    ? `-${finalDmg} (-80%)`
    : (shieldTriggered
      ? `-${finalDmg} (-30%)`
      : (heavy ? `-${finalDmg}!` : `-${finalDmg}`));
  spawnFloatingTag(pos, tagText, tagColor, heavy || shieldTriggered || kagariChargeDR);

  if (defender.hp <= 0) {
    // KO -> Full elemental Death Animation!
    defender.anim.triggerDeath();
    if (gamePhase === 'test') {
      if (defender.side === 'player') testRevivePlayer = 2.6;
      else testReviveRival = 2.6;
      showBanner(`${getAce(defId).name} KO · AUTO-REVIVING...`, '#ff4458', 2.0);
    } else {
      lastRoundWinner = attacker ? attacker.side : (defender.side === 'player' ? 'rival' : 'player');
      if (lastRoundWinner === 'player') playerWins++;
      else rivalWins++;
      gamePhase = 'roundend';
      roundEndTimer = 2.65;
      const isMatchWin = playerWins >= 2 || rivalWins >= 2;
      const title = isMatchWin
        ? (playerWins >= 2 ? 'MATCH VICTORY!' : 'MATCH DEFEAT')
        : (lastRoundWinner === 'player' ? `ROUND ${currentRound + 1} WON!` : `ROUND ${currentRound + 1} LOST`);
      showBanner(title, lastRoundWinner === 'player' ? '#ffbe0b' : '#ff3348', 2.5);
    }
  } else if (isSkill && !kagariChargeDR) {
    // ONLY SKILLS stun / apply CC (and Kagari has super-armor while charging)! Basic attacks NEVER stun!
    if (chainRootDur) {
      defender.anim.triggerChainRoot(chainRootDur);
      spawnFloatingTag(defender.rig.root.position.clone().add(new THREE.Vector3(0, 2.2, 0)), `CHAINED ${chainRootDur.toFixed(1)}s!`, '#ffbb22', true);
    } else if (pushbackDir) {
      defender.anim.triggerPushback(pushbackDir, pushbackDist || 6.8);
      spawnFloatingTag(defender.rig.root.position.clone().add(new THREE.Vector3(0, 2.2, 0)), 'PUSHBACK!', '#ff6218', true);
    } else {
      defender.anim.triggerHitReact(true);
    }
  }

  if (defender.hp > 0 && defId === 'zero' && defender.hp <= defender.maxHp * 0.25 && defender.side === 'player') {
    showBanner('=ZERO OVERDRIVE · +30% ATK!', '#ff2244', 1.4);
  }

  if (isOnlineFight() && isAuthoritative()) {
    sendAuthEvent('auth_dmg', {
      target: defender.side === 'player' ? 'host' : 'guest',
      finalDmg,
      newHp: defender.hp,
      atkSkillHits: attacker ? attacker.skillHits : 0,
      pos: [pos.x, pos.y, pos.z],
      heavy,
      isSkill,
      shieldTriggered,
      kagariChargeDR,
      pushbackDir: pushbackDir ? [pushbackDir.x, pushbackDir.y, pushbackDir.z] : null,
      pushbackDist: pushbackDist || null,
      chainRootDur: chainRootDur || null,
      hostWins: playerWins,
      guestWins: rivalWins
    });
  }

  // Immediately update HUD on the exact frame damage lands so 0 LP displays simultaneously on KO!
  updateDuelHUD();
  return true;
}

// Angle threshold for showing near-miss "MISS!" / "ESCAPED!" popups (~49° -> cos(49°) ≈ 0.65).
const NEAR_MISS_DOT_THRESHOLD = 0.65;

// =========================================================================
// WEAPON CLASH SYSTEM: Simultaneous weapon collisions deal 0 DMG & show "BLOCKED!"
// =========================================================================
function triggerWeaponClash(f1, f2, fromAuth = false) {
  if (!f1 || !f2) return;
  if (isOnlineFight() && !isAuthoritative() && !fromAuth) return;
  if (f1.clashImmuneTimer > 0 && f2.clashImmuneTimer > 0) return;

  f1.clashImmuneTimer = 0.34;
  f2.clashImmuneTimer = 0.34;
  f1.anim?.markClashed?.();
  f2.anim?.markClashed?.();

  const p1 = f1.rig.root.position;
  const p2 = f2.rig.root.position;
  const clashPt = new THREE.Vector3(
    (p1.x + p2.x) * 0.5,
    (p1.y + p2.y) * 0.5 + 1.38,
    (p1.z + p2.z) * 0.5
  );

  // Subtle weapon-parry recoil pushback so both fighters feel the metallic clash!
  const sep = new THREE.Vector3(p1.x - p2.x, 0, p1.z - p2.z);
  if (sep.lengthSq() < 0.001) sep.set(0, 0, 1);
  sep.normalize();
  f1.anim.setHomePos(f1.anim.homePos.x + sep.x * 0.85, f1.anim.homePos.z + sep.z * 0.85);
  f2.anim.setHomePos(f2.anim.homePos.x - sep.x * 0.85, f2.anim.homePos.z - sep.z * 0.85);

  sfx.playClash();
  vfx.spawnRing({ pos: clashPt, color: '#ffe875', startR: 0.25, endR: 3.4, life: 0.36, vertical: true });
  vfx.spawnRing({ pos: clashPt, color: '#ffffff', startR: 0.15, endR: 2.3, life: 0.28 });
  vfx.spawnSparks({ pos: clashPt, color: '#ffe875', count: 26, speed: 10.5 });
  vfx.triggerShake(0.18, 0.14);
  vfx.triggerHitStop(0.055);
  spawnFloatingTag(clashPt.clone().add(new THREE.Vector3(0, 0.55, 0)), 'BLOCKED!', '#ffe46b', true);

  if (isOnlineFight() && isAuthoritative()) {
    sendAuthEvent('auth_clash', {});
  }
}

function checkRealtimeWeaponClash() {
  if (!isActiveArena() || player.hp <= 0 || rival.hp <= 0) return;
  if (player.clashImmuneTimer > 0 || rival.clashImmuneTimer > 0) return;
  if (!player.anim.isWeaponSwinging() || !rival.anim.isWeaponSwinging()) return;

  const pPos = player.rig.root.position;
  const rPos = rival.rig.root.position;
  const dy = Math.abs(pPos.y - rPos.y);
  const horizDist = Math.hypot(pPos.x - rPos.x, pPos.z - rPos.z);
  if (dy <= 2.25 && horizDist <= 4.4) {
    triggerWeaponClash(player, rival);
  }
}

// Compute exact damage multiplier for sword-wielding Aces' 3D multi-zone sword fan:
// Center inner beam = 100% damage (1.0), Left/Right flanking wedges = 50% damage (0.5).
// Non-sword Aces (Shizuku, Kaina) and all Skills deal full 100% damage.
function computeZoneDamageMult(origin, aimDir, defMid, aceId, isSkill) {
  if (isSkill || !isSwordAce(aceId)) return 1.0;
  const spec = getAttackZoneSpec(aceId, 'basic');
  if (!spec.multiZone) return 1.0;
  const toDef = new THREE.Vector3().subVectors(defMid, origin);
  const dist3D = toDef.length();
  if (dist3D < 1.85) return 1.0; // Point-blank center hit
  const dirN = aimDir.clone().normalize();
  const cosAng = Math.max(-1, Math.min(1, toDef.dot(dirN) / dist3D));
  const ang = Math.acos(cosAng);
  if (ang <= spec.centerHalf) return 1.0;
  return 0.5;
}

function handleFighterHit(attacker, defender, payload) {
  if (!isActiveArena() || defender.hp <= 0) return false;

  const ace = getAce(payload.aceId);
  const maxRange = payload.isSkill ? ace.skillRange : ace.basicRange;
  const rawLpDamage = computeLpDamage(payload);

  const origin = payload.originPos || attacker.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0));
  const defPos = defender.rig.root.position;
  const defMid = new THREE.Vector3(defPos.x, defPos.y + 1.25, defPos.z);
  const toDef3D = new THREE.Vector3().subVectors(defMid, origin);
  const dist3D = toDef3D.length() || 0.001;
  const curDist = Math.hypot(toDef3D.x, toDef3D.z);
  const aimDir = payload.aimDir || new THREE.Vector3(0, 0, -1);
  const dot3D = (toDef3D.x * aimDir.x + toDef3D.y * aimDir.y + toDef3D.z * aimDir.z) / dist3D;
  const hv = payload.hitVolume;

  // WEAPON CLASH CHECK: If both fighters' close weapons collide within the short impact window, deal 0 DMG & show "BLOCKED!"
  if (!payload.isSkill) {
    const isCloseWeaponHit = hv && (hv.type === 'arc3d' || hv.type === 'sphere3d' || (payload.aceId === 'shizuku' && hv.type === 'beam3d'));
    if (isCloseWeaponHit) {
      if (attacker.clashImmuneTimer > 0 || defender.clashImmuneTimer > 0) {
        return false;
      }
      if (defender.anim.isWeaponSwinging() && dist3D <= 4.8 && Math.abs(defMid.y - origin.y) <= 2.25) {
        triggerWeaponClash(attacker, defender);
        return false;
      }
    }
  }

  const dealHit = (zoneMult = 1.0) => {
    const finalLp = Math.max(1, Math.round(rawLpDamage * zoneMult));
    return applyDirectFighterDamage(attacker, defender, {
      lpDamage: finalLp,
      pos: defMid.clone(),
      heavy: payload.heavy && zoneMult >= 0.95,
      isSkill: payload.isSkill,
      pushbackDir: payload.pushbackDir,
      pushbackDist: payload.pushbackDist,
      chainRootDur: payload.chainRootDur
    });
  };

  // =========================================================================
  // 1. TRUE 3D BEAM CORRIDOR (Shizuku Hit 2 Palm, Shizuku Skill, Hayate Skill)
  // =========================================================================
  if (hv && hv.type === 'beam3d') {
    const segDist3D = pointToSegmentDist3D(defMid, hv.start, hv.end);
    const endDist3D = hv.endBlastRadius ? defMid.distanceTo(hv.end) : Infinity;
    if (segDist3D <= hv.radius || endDist3D <= (hv.endBlastRadius || 0)) {
      return dealHit(1.0);
    }
    const hLen = Math.hypot(aimDir.x, aimDir.z);
    if (hLen > 0.01) {
      const coverHit = findBlockingObstacle(hv.start, new THREE.Vector3(aimDir.x / hLen, 0, aimDir.z / hLen), maxRange);
      if (coverHit && (hv.start.y + aimDir.y * (coverHit.dist / hLen)) <= coverHit.obs.height + 0.35) {
        hitObstacle(coverHit.obs, rawLpDamage);
        return false;
      }
    }
    if (dot3D >= NEAR_MISS_DOT_THRESHOLD) {
      spawnFloatingTag(defPos.clone().add(new THREE.Vector3(0, 1.85, 0)), payload.isSkill ? 'ESCAPED!' : 'MISS!', payload.isSkill ? '#2eff9b' : '#8ea9c4', false);
    }
    return false;
  }

  // =========================================================================
  // 2. TRUE 3D CAPSULE + IMPACT BLAST (Kagari 3D Afterburners Phoenix Dive!)
  // =========================================================================
  if (hv && hv.type === 'capsule3d') {
    const lineDist3D = pointToSegmentDist3D(defMid, hv.start, hv.end);
    const blastDist3D = hv.endBlastPos ? defMid.distanceTo(hv.endBlastPos) : Infinity;
    if (lineDist3D <= hv.radius || blastDist3D <= (hv.endBlastRadius || 0)) {
      return dealHit(1.0);
    }
    const hLen = Math.hypot(aimDir.x, aimDir.z);
    if (hLen > 0.01) {
      const coverHit = findBlockingObstacle(hv.start, new THREE.Vector3(aimDir.x / hLen, 0, aimDir.z / hLen), maxRange);
      if (coverHit) {
        hitObstacle(coverHit.obs, rawLpDamage);
        return false;
      }
    }
    if (dot3D >= NEAR_MISS_DOT_THRESHOLD) {
      spawnFloatingTag(defPos.clone().add(new THREE.Vector3(0, 1.85, 0)), 'ESCAPED!', '#2eff9b', false);
    }
    return false;
  }

  // =========================================================================
  // 3. TRUE 3D SPHERE / DOME (Kaina Wide Seismic Slam & =Zero 3D Split Assault!)
  // =========================================================================
  if (hv && hv.type === 'sphere3d') {
    const horizDist = Math.hypot(defMid.x - hv.center.x, defMid.z - hv.center.z);
    const dy = defMid.y - hv.center.y;
    const hitBySphere = hv.maxHeightAboveCenter !== undefined
      ? (horizDist <= hv.radius && dy >= -2.2 && dy <= hv.maxHeightAboveCenter)
      : (defMid.distanceTo(hv.center) <= hv.radius);
    if (hitBySphere) {
      return dealHit(1.0);
    }
    const hLen = Math.hypot(aimDir.x, aimDir.z);
    if (hLen > 0.01) {
      const coverHit = findBlockingObstacle(origin, new THREE.Vector3(aimDir.x / hLen, 0, aimDir.z / hLen), maxRange);
      if (coverHit) {
        hitObstacle(coverHit.obs, rawLpDamage);
        return false;
      }
    }
    if (dot3D >= NEAR_MISS_DOT_THRESHOLD) {
      spawnFloatingTag(defPos.clone().add(new THREE.Vector3(0, 1.85, 0)), payload.isSkill ? 'ESCAPED!' : 'MISS!', payload.isSkill ? '#2eff9b' : '#8ea9c4', false);
    }
    return false;
  }

  // =========================================================================
  // 4. TRUE 3D SWORD FAN (Kagari, Hayate, =Zero: 100% Center / 50% Side Wedges)
  //    & MECHA-ARM ARC (Kaina: full 100% impact!)
  // =========================================================================
  if (hv && hv.type === 'arc3d') {
    const betweenHit = findObstacleBetween(origin, defPos);
    if (betweenHit && Math.max(origin.y, defMid.y) <= betweenHit.obs.height + 0.45) {
      hitObstacle(betweenHit.obs, rawLpDamage);
      return false;
    }
    const spec = getAttackZoneSpec(payload.aceId, 'basic');
    const dy = Math.abs(defMid.y - hv.center.y);
    const distFromSlash = Math.hypot(defMid.x - hv.center.x, defMid.z - hv.center.z);
    const horizFromAttacker = Math.hypot(defMid.x - origin.x, defMid.z - origin.z);
    const inHeight = dy <= (hv.halfHeight || 2.25);
    const inTelegraphFan = spec.multiZone
      ? ((dist3D <= spec.range + 0.72) && (dot3D >= Math.cos(spec.outerHalf + 0.08) || dist3D < 1.85))
      : (horizFromAttacker <= hv.radius * 0.88 && dot3D >= 0.15);
    const inRibbon = distFromSlash <= hv.radius || inTelegraphFan;
    if (inHeight && inRibbon) {
      const zMult = computeZoneDamageMult(origin, aimDir, defMid, payload.aceId, false);
      return dealHit(zMult);
    }
    const hLen = Math.hypot(aimDir.x, aimDir.z);
    if (hLen > 0.01) {
      const coverHit = findBlockingObstacle(origin, new THREE.Vector3(aimDir.x / hLen, 0, aimDir.z / hLen), maxRange);
      if (coverHit) {
        hitObstacle(coverHit.obs, rawLpDamage);
        return false;
      }
    }
    if (dot3D >= NEAR_MISS_DOT_THRESHOLD && inHeight) {
      spawnFloatingTag(defPos.clone().add(new THREE.Vector3(0, 1.9, 0)), 'MISS!', '#8ea9c4', false);
    }
    return false;
  }

  // Fallback legacy check (height-aware 3D)
  if (curDist <= maxRange && Math.abs(defMid.y - origin.y) <= 2.4 && dot3D >= 0.65) {
    return dealHit(computeZoneDamageMult(origin, aimDir, defMid, payload.aceId, payload.isSkill));
  }
  return false;
}

// Shizuku's Faster (+25%), Larger-Blast (+50%) 3D Electromagnetic Cannon (電磁砲) Projectiles:
// Swept 3D segment collision (prevPos -> pos) prevents tunneling; explodes on hit/ground/wall/obstacle/max-range
// and deals guaranteed 3D splash damage whenever the opponent is inside the visible explosion sphere!
function spawnArenaRailgunProjectile(attacker, defender, spec) {
  const lpDamage = typeof spec.lpDamage === 'number' ? spec.lpDamage : Math.round(spec.damagePct * 10);
  const blastRad = spec.blastRadius || (spec.heavy ? 3.30 : 2.48);
  const maxDist = spec.maxRange || 20.5;
  let exploded = false;

  const tryExplosionSplash = (blastPos, radius) => {
    if (!isActiveArena() || defender.hp <= 0) return;
    const defMid = defender.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0));
    const splashDist = blastPos.distanceTo(defMid);
    if (splashDist <= radius + 0.75) {
      const landed = applyDirectFighterDamage(attacker, defender, {
        lpDamage,
        pos: defMid,
        heavy: spec.heavy,
        isSkill: false
      });
      if (landed) {
        sfx.playImpact(spec.heavy);
        vfx.triggerShake(spec.heavy ? 0.26 : 0.16, 0.15);
      }
    }
  };

  vfx.spawnRailgunProjectile({
    start: spec.start,
    velocity: spec.velocity,
    radius: spec.radius,
    color: spec.color,
    coreColor: '#ffffff',
    maxLife: 2.0,
    onStep: (pos, prevPos) => {
      if (exploded) return true;
      const segStart = prevPos || pos;

      // 1. Direct Swept 3D Hit on Defender Fighter (100% center beam damage!)
      if (isActiveArena() && defender.hp > 0) {
        const defMid = defender.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0));
        const sweptDist = pointToSegmentDist3D(defMid, segStart, pos);
        if (sweptDist <= (spec.heavy ? 1.65 : 1.38)) {
          exploded = true;
          vfx.spawnSmallExplosion({ pos: pos.clone(), color: spec.color, radius: blastRad });
          const landed = applyDirectFighterDamage(attacker, defender, {
            lpDamage,
            pos: defMid,
            heavy: spec.heavy,
            isSkill: false
          });
          if (landed) {
            sfx.playImpact(spec.heavy);
            vfx.triggerShake(spec.heavy ? 0.28 : 0.16, 0.16);
          }
          return true;
        }
      }

      // 2. Hit Ground -> Large Electromagnetic Explosion (+ 3D splash!)
      if (pos.y <= 0.16) {
        exploded = true;
        const bPos = pos.clone().setY(0.2);
        sfx.playImpact(false);
        vfx.spawnSmallExplosion({ pos: bPos, color: spec.color, radius: blastRad });
        tryExplosionSplash(bPos, blastRad);
        return true;
      }

      // 3. Hit Arena Boundary Wall OR Max Range -> Detonate with full 3D splash!
      if (Math.hypot(pos.x, pos.z) >= ARENA_RADIUS + 0.6 || pos.distanceTo(spec.start) >= maxDist) {
        exploded = true;
        sfx.playImpact(false);
        vfx.spawnSmallExplosion({ pos: pos.clone(), color: spec.color, radius: blastRad });
        tryExplosionSplash(pos, blastRad);
        return true;
      }

      // 4. Hit Obstacle Core -> Explosion + Cover Damage (+ 3D splash if rival is near cover!)
      for (const obs of obstacles) {
        if (obs.destroyed) continue;
        if (pos.y > obs.height + 0.35) continue;
        const d = Math.hypot(pos.x - obs.x, pos.z - obs.z);
        if (d <= obs.radius * 0.80 + spec.radius) {
          exploded = true;
          vfx.spawnSmallExplosion({ pos: pos.clone(), color: spec.color, radius: blastRad });
          hitObstacle(obs, lpDamage);
          tryExplosionSplash(pos, blastRad);
          return true;
        }
      }
      return false;
    }
  });
}

// Wire Animators
player.anim = new AceAnimator(
  player.rig,
  vfx,
  sfx,
  (payload) => handleFighterHit(player, rival, payload),
  (text, color) => { if (isActiveArena()) showBanner(text, color, 0.38); }
);
player.anim.arenaMode = true;
player.anim.arenaRadius = ARENA_RADIUS;
player.anim.flyAltitude = FLY_ALTITUDE;
player.anim.onSpawnProjectile = (spec) => spawnArenaRailgunProjectile(player, rival, spec);
player.anim.resolveBeamEnd = resolveArenaBeamEnd;

rival.anim = new AceAnimator(
  rival.rig,
  vfx,
  sfx,
  (payload) => handleFighterHit(rival, player, payload),
  (text, color) => {
    if (isActiveArena() && (text.includes('VECTOR') || text.includes('CHARGING') || text.includes('CHARGE') || text.includes('HEXAGON'))) {
      showBanner(`RIVAL · ${text}`, color, 0.38);
    }
  }
);
rival.anim.arenaMode = true;
rival.anim.arenaRadius = ARENA_RADIUS;
rival.anim.flyAltitude = FLY_ALTITUDE;
rival.anim.onSpawnProjectile = (spec) => spawnArenaRailgunProjectile(rival, player, spec);
rival.anim.resolveBeamEnd = resolveArenaBeamEnd;

// =========================================================================
// PASSIVE ENGINE (Symmetric for Both Fighters!)
// =========================================================================
function getFighterAtkMult(f) {
  const id = f.rig.getAceId();
  if (id === 'kagari') {
    const boost = Math.min(10, (f.kagariTime / 30) * 3);
    return 1 + boost / 100;
  }
  if (id === 'zero' && f.hp <= f.maxHp * 0.25) {
    return 1.3;
  }
  return 1.0;
}

function tickFighterPassives(f, dt) {
  const id = f.rig.getAceId();
  if (f.shizukuShieldCd > 0) f.shizukuShieldCd = Math.max(0, f.shizukuShieldCd - dt);
  if (f.dodgeCd > 0) f.dodgeCd = Math.max(0, f.dodgeCd - dt);
  if (f.clashImmuneTimer > 0) f.clashImmuneTimer = Math.max(0, f.clashImmuneTimer - dt);

  if (id === 'kagari' && f.hp > 0) {
    f.kagariTime = Math.min(100, f.kagariTime + dt);
  }
  if (id === 'kaina' && f.hp > 0 && f.hp < f.maxHp) {
    // Heal 10% of Max LP over 20s!
    f.hp = Math.min(f.maxHp, f.hp + ((f.maxHp * 0.10) / 20) * dt);
    f.kainaHealPulseCd -= dt;
    if (f.kainaHealPulseCd <= 0) {
      f.kainaHealPulseCd = 2.4;
      vfx.spawnHealPulse({ targetObj: f.rig.root, color: '#5cff9d', life: 0.72 });
    }
  }

  f.anim.setAttackMultiplier(getFighterAtkMult(f));
  f.rig.shizukuBlueCircle.visible = id === 'shizuku' && f.shizukuShieldCd <= 0 && f.hp > 0;
  f.rig.overdriveAura.visible = id === 'zero' && f.hp > 0 && f.hp <= f.maxHp * 0.25 && !f.anim.isInvulnerable();
}

function formatPassiveBadge(f) {
  const id = f.rig.getAceId();
  if (f.anim.state === 'chained') return { text: 'CHAINED!', color: '#ffbb22' };
  if (f.anim.isInvulnerable()) return { text: 'INVULNERABLE', color: '#ffffff' };
  if (f.anim.isKagariCharging()) return { text: 'CHARGE SHIELD (-80% DMG)', color: '#ffbb24' };
  if (id === 'kagari') {
    const pct = Math.min(10, (f.kagariTime / 30) * 3);
    return { text: `ATK +${pct.toFixed(1)}% / 10%`, color: '#ff881a' };
  }
  if (id === 'shizuku') {
    return f.shizukuShieldCd <= 0
      ? { text: 'CRYSTAL SHIELD READY (-30%)', color: '#38d9ff' }
      : { text: `SHIELD CD ${f.shizukuShieldCd.toFixed(0)}s`, color: '#8ea9c4' };
  }
  if (id === 'hayate') return { text: 'SPEED +15%', color: '#2eff9b' };
  if (id === 'kaina') return { text: f.hp < f.maxHp ? 'HEALING +10%/20s' : 'HEAL READY (+10%/20s)', color: '#5cff9d' };
  return f.hp <= f.maxHp * 0.25
    ? { text: 'OVERDRIVE +30% ATK!', color: '#ff2244' }
    : { text: '+30% ATK AT ≤25% LP', color: '#b8c4d6' };
}

function updateDuelHUD() {
  const pAce = getAce(player.rig.getAceId());
  const rAce = getAce(rival.rig.getAceId());

  const pPct = (player.hp / player.maxHp) * 100;
  const rPct = (rival.hp / rival.maxHp) * 100;

  ui.pName.textContent = pAce.name;
  ui.pName.style.color = pAce.id === 'zero' ? '#f3f6fb' : pAce.primary;
  ui.pHpFill.style.width = `${Math.max(0, pPct)}%`;
  ui.pHpFill.style.background = pPct <= 25
    ? 'linear-gradient(90deg, #ff1a35, #ff5e6c)'
    : 'linear-gradient(90deg, #16d97a, #00e5ff)';
  ui.pHpText.textContent = `${Math.ceil(Math.max(0, player.hp))} LP`;
  const pp = formatPassiveBadge(player);
  ui.pPassive.textContent = pp.text;
  ui.pPassive.style.color = pp.color;

  ui.rName.textContent = `${isOnlineFight() ? 'FRIEND' : 'RIVAL'} · ${rAce.name}`;
  ui.rName.style.color = rAce.id === 'zero' ? '#f3f6fb' : rAce.primary;
  ui.rHpFill.style.width = `${Math.max(0, rPct)}%`;
  ui.rHpText.textContent = `${Math.ceil(Math.max(0, rival.hp))} LP`;
  const rp = formatPassiveBadge(rival);
  ui.rPassive.textContent = rp.text;
  ui.rPassive.style.color = rp.color;
  if (ui.rSkillCharge) ui.rSkillCharge.textContent = `SKILL ${rival.skillHits}/${SKILL_HITS_REQUIRED}`;

  ui.roundBadge.textContent = gamePhase === 'test' ? 'TEST ARENA' : `BO3 · R${currentRound + 1}`;
  ui.pPips.forEach((el, i) => el.classList.toggle('won', i < playerWins));
  ui.rPips.forEach((el, i) => el.classList.toggle('won', i < rivalWins));

  const mins = Math.floor(totalMatchTime / 60);
  const secs = Math.floor(totalMatchTime % 60);
  ui.matchTimer.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  if (gamePhase === 'test' && ui.testDistReadout) {
    const distM = Math.hypot(
      rival.rig.root.position.x - player.rig.root.position.x,
      rival.rig.root.position.z - player.rig.root.position.z
    );
    ui.testDistReadout.textContent = `DIST ${distM.toFixed(1)}m`;
  }

  // 8-Hit Skill Charge & Live Mid-Skill Re-Aim Button State
  const canReaim = player.anim.canReaimSkill();
  const skillReady = player.skillHits >= SKILL_HITS_REQUIRED || canReaim;
  ui.btnSkill.classList.toggle('skill-ready', skillReady);
  ui.btnSkill.classList.toggle('on-cd', !skillReady);
  ui.skillChargeLabel.textContent = canReaim
    ? 'HOLD: AIM'
    : (player.skillHits >= SKILL_HITS_REQUIRED ? 'READY!' : `${player.skillHits}/${SKILL_HITS_REQUIRED}`);
  if (ui.skillChargeBar) {
    ui.skillChargeBar.style.width = canReaim ? '100%' : `${(player.skillHits / SKILL_HITS_REQUIRED) * 100}%`;
  }

  // 5-Second Flight Fuel Bar & Readout
  const fuelPct = (player.anim.flyFuel / player.anim.maxFlyFuel) * 100;
  ui.btnFly.classList.toggle('active', player.anim.isFlyingMode);
  ui.btnFly.classList.toggle('on-cd', !player.anim.isFlyingMode && !player.anim.canStartFly());
  if (ui.flyFuelLabel) {
    ui.flyFuelLabel.textContent = `${player.anim.flyFuel.toFixed(1)}s`;
  }
  if (ui.flyFuelBar) {
    ui.flyFuelBar.style.width = `${Math.max(0, Math.min(100, fuelPct))}%`;
  }

  // 1.0-Second Dodge Cooldown Readout & Bar
  const dodgeOnCd = player.dodgeCd > 0.01;
  ui.btnDodge.classList.toggle('on-cd', dodgeOnCd);
  if (ui.dodgeCdLabel) {
    ui.dodgeCdLabel.textContent = dodgeOnCd ? `${player.dodgeCd.toFixed(1)}s` : 'DASH';
  }
  if (ui.dodgeCdBar) {
    const dodgePct = dodgeOnCd ? ((DODGE_COOLDOWN - player.dodgeCd) / DODGE_COOLDOWN) * 100 : 100;
    ui.dodgeCdBar.style.width = `${Math.max(0, Math.min(100, dodgePct))}%`;
  }
}

// =========================================================================
// RIVAL AI (Obstacle-Aware, Earns 8 Hits to Cast Skill, Never Clips Walls!)
// =========================================================================
const aiState = {
  thinkTimer: 0.4,
  strafeDir: 1,
  strafeTimer: 1.5
};

function makeInaccurateAim(fromPos, toPos, maxJitterRad) {
  const dx = toPos.x - fromPos.x;
  const dy = toPos.y - fromPos.y;
  const dz = toPos.z - fromPos.z;
  const horiz = Math.hypot(dx, dz) || 0.01;
  const baseAngle = Math.atan2(dx, dz);
  const jitter = (Math.random() - 0.5) * 2 * maxJitterRad;
  const pitch = Math.atan2(dy, horiz);
  const pitchJitter = (Math.random() - 0.5) * maxJitterRad * 0.45;
  const p = Math.max(-0.8, Math.min(0.8, pitch + pitchJitter));
  const cosP = Math.cos(p);
  return new THREE.Vector3(Math.sin(baseAngle + jitter) * cosP, Math.sin(p), Math.cos(baseAngle + jitter) * cosP).normalize();
}

function updateRivalAI(dt) {
  if (!isActiveArena() || rival.hp <= 0) return;

  const cfg = AI_PRESETS[difficulty] || AI_PRESETS.medium;
  const rAce = getAce(rival.rig.getAceId());
  const toPlayer = new THREE.Vector3().subVectors(player.anim.homePos, rival.anim.homePos);
  const dist = Math.hypot(toPlayer.x, toPlayer.z) || 0.01;
  const dirX = toPlayer.x / dist;
  const dirZ = toPlayer.z / dist;

  aiState.strafeTimer -= dt;
  if (aiState.strafeTimer <= 0) {
    aiState.strafeTimer = 1.1 + Math.random() * 1.4;
    aiState.strafeDir = Math.random() < 0.5 ? -1 : 1;
  }

  // Smooth steering around obstacles
  if (rival.anim.canMove()) {
    const desiredDist = rAce.id === 'shizuku' ? 11.5 : 4.2;
    let mx = 0;
    let mz = 0;
    if (dist > desiredDist + 1.0) {
      mx = dirX + (-dirZ * aiState.strafeDir * 0.45);
      mz = dirZ + (dirX * aiState.strafeDir * 0.45);
    } else if (dist < desiredDist - 1.5) {
      mx = -dirX * 0.65 + (-dirZ * aiState.strafeDir * 0.7);
      mz = -dirZ * 0.65 + (dirX * aiState.strafeDir * 0.7);
    } else {
      mx = -dirZ * aiState.strafeDir;
      mz = dirX * aiState.strafeDir;
    }

    // Repel smoothly from any nearby intact obstacle so AI steers naturally around cover!
    for (const obs of obstacles) {
      if (obs.destroyed) continue;
      if (rival.rig.root.position.y > obs.height + 0.35) continue;
      const ox = rival.anim.homePos.x - obs.x;
      const oz = rival.anim.homePos.z - obs.z;
      const od = Math.hypot(ox, oz);
      if (od < obs.radius + 3.0 && od > 0.01) {
        const w = (obs.radius + 3.0 - od) / 2.5;
        mx += (ox / od) * w * 1.8;
        mz += (oz / od) * w * 1.8;
      }
    }

    const len = Math.hypot(mx, mz);
    if (len > 0.05) {
      mx /= len;
      mz /= len;
      const moveSpd = BASE_MOVE_SPEED * (rAce.speedMult || 1.0) * cfg.moveScale;
      rival.anim.setHomePos(rival.anim.homePos.x + mx * moveSpd * dt, rival.anim.homePos.z + mz * moveSpd * dt);
      rival.anim.setFreeMoveYaw(Math.atan2(-mx, -mz));
      if (!rival.anim.isFlyingMode && rival.anim.state !== 'move') rival.anim.setLocomotion('move');
    } else if (!rival.anim.isFlyingMode && rival.anim.state !== 'idle') {
      rival.anim.setLocomotion('idle');
    }
  }

  aiState.thinkTimer -= dt;
  if (aiState.thinkTimer > 0) return;
  aiState.thinkTimer = cfg.thinkInterval * (0.85 + Math.random() * 0.35);

  if (!rival.anim.canMove()) return;

  // 1. Dodge telegraphed Player skills (respects 1.0s dodge cooldown!)
  const playerTelegraphing = player.anim.state === 'skill' &&
    (player.rig.getAceId() === 'hayate' || player.rig.getAceId() === 'kagari');
  if (rival.dodgeCd <= 0 && playerTelegraphing && dist < 13.0 && Math.random() < cfg.dodgeTelegraphChance) {
    rival.dodgeCd = DODGE_COOLDOWN;
    rival.anim.triggerDodge(new THREE.Vector3(-dirX, 0, -dirZ));
    return;
  }

  // 2. Cast Signature Skill ONLY if AI has earned 8/8 damaging hits!
  if (rival.skillHits >= SKILL_HITS_REQUIRED && dist <= rAce.skillRange * 0.92 && Math.random() < cfg.skillChance) {
    rival.skillHits = 0;
    const aim = makeInaccurateAim(rival.rig.root.position, player.rig.root.position, cfg.aimJitter * 0.55);
    rival.anim.triggerSkill(aim, true);
    return;
  }

  // 3. Basic Attack (also breaks destructible obstacles if blocking sightline!)
  if (dist <= rAce.basicRange + 1.0 && Math.random() < cfg.attackChance) {
    const aim = makeInaccurateAim(rival.rig.root.position, player.rig.root.position, cfg.aimJitter * 0.65);
    rival.anim.triggerBasicAttack(aim, false);
    return;
  }

  // 4. Flight Toggle (respects 5s fuel limit!) or Evasive Dash (1.0s cooldown!)
  if (Math.random() < cfg.flyChance * 0.35) {
    const nextFly = !rival.anim.isFlyingMode;
    if (!nextFly || rival.anim.flyFuel > 1.5) {
      rival.anim.setLocomotion(nextFly ? 'fly' : 'idle');
    }
  } else if (rival.dodgeCd <= 0 && dist < 6.0 && Math.random() < 0.24) {
    rival.dodgeCd = DODGE_COOLDOWN;
    rival.anim.triggerDodge(new THREE.Vector3(-dirZ * aiState.strafeDir, 0, dirX * aiState.strafeDir));
  }
}

// =========================================================================
// PLAYER CONTROLS: JOYSTICK + FINGER CAMERA + LONG-PRESS MANUAL AIMING
// =========================================================================
const input = {
  joyX: 0,
  joyY: 0,
  keys: new Set()
};

let joyPointerId = null;
let joyOrigin = { x: 0, y: 0 };
const JOY_MAX_R = 46;

ui.joyZone.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  sfx.unlock();
  joyPointerId = e.pointerId;
  const rect = ui.joyZone.getBoundingClientRect();
  joyOrigin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  ui.joyZone.setPointerCapture?.(e.pointerId);
  updateJoyFromPoint(e.clientX, e.clientY);
});
ui.joyZone.addEventListener('pointermove', (e) => {
  if (e.pointerId !== joyPointerId) return;
  e.stopPropagation();
  updateJoyFromPoint(e.clientX, e.clientY);
});
const resetJoy = (e) => {
  if (e.pointerId !== joyPointerId) return;
  joyPointerId = null;
  input.joyX = 0;
  input.joyY = 0;
  ui.joyStick.style.transform = 'translate(0px, 0px)';
};
ui.joyZone.addEventListener('pointerup', resetJoy);
ui.joyZone.addEventListener('pointercancel', resetJoy);

function updateJoyFromPoint(cx, cy) {
  let dx = cx - joyOrigin.x;
  let dy = cy - joyOrigin.y;
  const len = Math.hypot(dx, dy);
  if (len > JOY_MAX_R) {
    dx = (dx / len) * JOY_MAX_R;
    dy = (dy / len) * JOY_MAX_R;
  }
  ui.joyStick.style.transform = `translate(${dx}px, ${dy}px)`;
  input.joyX = len > 6 ? dx / JOY_MAX_R : 0;
  input.joyY = len > 6 ? dy / JOY_MAX_R : 0;
}

// Finger-Adjustable 3D TPS Camera (Pulled further back for wider battlefield view!)
const cam = {
  yaw: 0.0,
  pitch: 0.38,
  dist: 15.4,
  lookAt: new THREE.Vector3(0, 1.8, 12),
  dragging: false
};

let camPointerId = null;
let camLast = { x: 0, y: 0 };
const canvasTouches = new Map();
let lastPinch = 0;

canvas.addEventListener('pointerdown', (e) => {
  sfx.unlock();
  canvasTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (canvasTouches.size === 1) {
    camPointerId = e.pointerId;
    cam.dragging = true;
    camLast = { x: e.clientX, y: e.clientY };
  } else if (canvasTouches.size === 2) {
    camPointerId = null;
    cam.dragging = false;
    const pts = [...canvasTouches.values()];
    lastPinch = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }
  canvas.setPointerCapture?.(e.pointerId);
});

canvas.addEventListener('pointermove', (e) => {
  if (!canvasTouches.has(e.pointerId)) return;
  canvasTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (gamePhase === 'intro') return;

  if (canvasTouches.size === 2) {
    const pts = [...canvasTouches.values()];
    const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    if (lastPinch > 0) cam.dist = Math.max(8.0, Math.min(28, cam.dist - (d - lastPinch) * 0.035));
    lastPinch = d;
    return;
  }
  if (e.pointerId === camPointerId) {
    const dx = e.clientX - camLast.x;
    const dy = e.clientY - camLast.y;
    camLast = { x: e.clientX, y: e.clientY };
    cam.yaw -= dx * 0.0068;
    cam.pitch = Math.max(0.1, Math.min(1.12, cam.pitch + dy * 0.0055));
  }
});

const endCamPtr = (e) => {
  canvasTouches.delete(e.pointerId);
  if (e.pointerId === camPointerId) {
    camPointerId = null;
    cam.dragging = false;
  }
  if (canvasTouches.size < 2) lastPinch = 0;
};
canvas.addEventListener('pointerup', endCamPtr);
canvas.addEventListener('pointercancel', endCamPtr);

canvas.addEventListener('wheel', (e) => {
  cam.dist = Math.max(8.0, Math.min(28, cam.dist + e.deltaY * 0.009));
}, { passive: true });

// =========================================================================
// UNIFIED DRAGGABLE COMBAT BUTTONS (ATTACK, SKILL, DASH, FLY):
// - Quick Tap (< 170ms without dragging): executes immediately on release!
// - Long-Press & Drag Out: button visually slides toward your finger + 3D aim arrow points in that direction!
// - Long-Press & Return Finger to Original Button Position: highlights red (CANCEL) -> release CANCELS action!
// - SKILL Live Re-Aim: press Skill, then long-press & drag Skill during the active skill to steer live!
// =========================================================================
const BTN_MAX_DRAG_PX = 42;
const BTN_CANCEL_ZONE_PX = 22;
const BTN_LONG_PRESS_MS = 170;

const aimCtrl = {
  pointerId: null,
  btn: null,
  originGhost: null,
  type: null, // 'basic' | 'skill' | 'dodge' | 'fly'
  liveSkillReaim: false,
  startX: 0,
  startY: 0,
  downAt: 0,
  manualMode: false, // true once long-press or drag begins
  inCancelZone: false,
  dir: new THREE.Vector3(0, 0, -1),
  holdTimer: null
};

const _negZ = new THREE.Vector3(0, 0, -1);

function screenDeltaToWorldDir(dx, dy, include3DPitch = true) {
  const sinY = Math.sin(cam.yaw);
  const cosY = Math.cos(cam.yaw);
  const wx = (-sinY) * (-dy) + cosY * dx;
  const wz = (-cosY) * (-dy) + (-sinY) * dx;
  const len = Math.hypot(wx, wz);
  const hx = len < 0.001 ? -sinY : wx / len;
  const hz = len < 0.001 ? -cosY : wz / len;

  if (!include3DPitch) {
    return new THREE.Vector3(hx, 0, hz);
  }

  // True 3D Pitching: when aiming horizontally toward the rival (within ~44°), pitch smoothly in 3D
  // to lock onto their real altitude (flying OR grounded) so players can hit flyers effortlessly!
  const pMidY = player.rig.root.position.y + 1.25;
  const rMidY = rival.rig.root.position.y + 1.25;
  const toRX = rival.rig.root.position.x - player.rig.root.position.x;
  const toRZ = rival.rig.root.position.z - player.rig.root.position.z;
  const toRHoriz = Math.hypot(toRX, toRZ);
  let wy = 0;
  if (toRHoriz > 0.2) {
    const align = (toRX / toRHoriz) * hx + (toRZ / toRHoriz) * hz;
    if (align > 0.72) {
      const blend = Math.min(1, (align - 0.72) / 0.20);
      const targetSlope = Math.max(-0.92, Math.min(0.92, (rMidY - pMidY) / Math.max(2.0, toRHoriz)));
      wy = targetSlope * blend;
    }
  }
  return new THREE.Vector3(hx, wy, hz).normalize();
}

function defaultPlayerForwardDir() {
  const pMid = player.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0));
  const rMid = rival.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0));
  const diff = new THREE.Vector3().subVectors(rMid, pMid);
  if (diff.lengthSq() > 0.04) return diff.normalize();
  return new THREE.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
}

function computeImperfectAutoAim() {
  // Quick-tap basic attack auto-aim in 3D with modest angular spread (~±10°) so manual aiming is still sharper,
  // while keeping Shizuku's railguns & close 3D attacks reliable!
  const pMid = player.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0));
  const rMid = rival.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0));
  const toR = new THREE.Vector3().subVectors(rMid, pMid);
  const horiz = Math.hypot(toR.x, toR.z) || 0.01;
  const baseAngle = Math.atan2(toR.x, toR.z);
  const spread = (Math.random() - 0.5) * 0.36;
  const pitch = Math.max(-0.78, Math.min(0.78, Math.atan2(toR.y, horiz)));
  const cosP = Math.cos(pitch);
  return new THREE.Vector3(Math.sin(baseAngle + spread) * cosP, Math.sin(pitch), Math.cos(baseAngle + spread) * cosP).normalize();
}

function showOriginGhostForButton(btn) {
  if (aimCtrl.originGhost) {
    aimCtrl.originGhost.remove();
    aimCtrl.originGhost = null;
  }
  const parent = btn.parentElement;
  if (!parent) return;
  const ghost = document.createElement('div');
  ghost.className = 'btn-origin-ghost';
  ghost.style.width = `${btn.offsetWidth}px`;
  ghost.style.height = `${btn.offsetHeight}px`;
  ghost.style.left = `${btn.offsetLeft}px`;
  ghost.style.top = `${btn.offsetTop}px`;
  parent.insertBefore(ghost, btn);
  aimCtrl.originGhost = ghost;
}

function updateAimHintForState() {
  if (!ui.aimHint) return;
  if (!aimCtrl.manualMode) {
    ui.aimHint.classList.remove('visible', 'canceling');
    return;
  }
  if (aimCtrl.inCancelZone) {
    ui.aimHint.textContent = 'RELEASE AT ORIGIN TO CANCEL';
    ui.aimHint.classList.add('visible', 'canceling');
    return;
  }
  ui.aimHint.classList.remove('canceling');
  if (aimCtrl.liveSkillReaim) {
    ui.aimHint.textContent = 'DRAG TO STEER SKILL · RETURN TO ORIGIN TO CANCEL';
  } else if (aimCtrl.type === 'skill') {
    ui.aimHint.textContent = 'DRAG TO AIM SKILL · RETURN TO ORIGIN TO CANCEL';
  } else if (aimCtrl.type === 'basic') {
    ui.aimHint.textContent = 'DRAG TO AIM ATTACK · RETURN TO ORIGIN TO CANCEL';
  } else if (aimCtrl.type === 'dodge') {
    ui.aimHint.textContent = 'DRAG TO AIM DASH · RETURN TO ORIGIN TO CANCEL';
  } else {
    ui.aimHint.textContent = 'DRAG OUT TO FLY · RETURN TO ORIGIN TO CANCEL';
  }
  ui.aimHint.classList.add('visible');
}

function enterManualAimMode(distFromStart = 0) {
  if (!aimCtrl.pointerId || !aimCtrl.btn) return;
  aimCtrl.manualMode = true;
  aimCtrl.inCancelZone = distFromStart <= BTN_CANCEL_ZONE_PX;
  aimCtrl.btn.classList.add('is-dragging');
  aimCtrl.btn.classList.toggle('is-canceling', aimCtrl.inCancelZone);
  if (!aimCtrl.originGhost) showOriginGhostForButton(aimCtrl.btn);
  aimCtrl.originGhost?.classList.toggle('canceling', aimCtrl.inCancelZone);

  if (aimCtrl.liveSkillReaim && !aimCtrl.inCancelZone) {
    player.anim.updateLiveSkillAim(aimCtrl.dir, true);
  }
  updateAimHintForState();
}

function clearAimState() {
  if (aimCtrl.holdTimer) {
    clearTimeout(aimCtrl.holdTimer);
    aimCtrl.holdTimer = null;
  }
  if (aimCtrl.btn) {
    aimCtrl.btn.style.transform = '';
    aimCtrl.btn.classList.remove('is-dragging', 'is-canceling');
  }
  if (aimCtrl.originGhost) {
    aimCtrl.originGhost.remove();
    aimCtrl.originGhost = null;
  }
  if (aimCtrl.liveSkillReaim) {
    player.anim.setHoldingLiveSkillAim(false);
  }
  aimCtrl.pointerId = null;
  aimCtrl.btn = null;
  aimCtrl.type = null;
  aimCtrl.liveSkillReaim = false;
  aimCtrl.manualMode = false;
  aimCtrl.inCancelZone = false;
  aimIndicator.grp.visible = false;
  ui.aimHint?.classList.remove('visible', 'canceling');
}

// Multi-touch chord & mid-animation combo tracking for Dash+Attack and Dash+Fly!
const heldCombatBtns = new Set();
let lastComboTriggerAt = 0;

function performPlayerDashAttack(dashDir = null, aimDir = null, manualAim = false, fromActiveDodge = false) {
  if (!fromActiveDodge && player.dodgeCd > 0) {
    showBanner(`DASH COOLDOWN (${player.dodgeCd.toFixed(1)}s)`, '#8ea9c4', 0.65);
    return false;
  }
  const dDir = dashDir || getPlayerMoveVector() || defaultPlayerForwardDir();
  const aDir = aimDir || computeImperfectAutoAim();
  const ok = player.anim.triggerDashAttack(dDir, aDir, manualAim);
  if (ok) {
    if (!fromActiveDodge) player.dodgeCd = DODGE_COOLDOWN;
    lastComboTriggerAt = performance.now();
    showBanner('DASH + ATTACK · BLITZ STRIKE!', '#ffaa22', 0.95);
    sendLocalAction('dash_attack', {
      dd: [dDir.x, dDir.y, dDir.z],
      ad: [aDir.x, aDir.y, aDir.z],
      m: manualAim
    });
  }
  return ok;
}

function performPlayerDashFly(dashDir = null, fromActiveDodge = false) {
  if (!fromActiveDodge && player.dodgeCd > 0) {
    showBanner(`DASH COOLDOWN (${player.dodgeCd.toFixed(1)}s)`, '#8ea9c4', 0.65);
    return false;
  }
  if (!player.anim.isFlyingMode && !player.anim.canStartFly()) {
    showBanner('FLIGHT FUEL EMPTY · RECHARGING', '#ffbb22', 0.9);
    return false;
  }
  const dDir = dashDir || getPlayerMoveVector() || defaultPlayerForwardDir();
  const ok = player.anim.triggerDashFly(dDir);
  if (ok) {
    if (!fromActiveDodge) player.dodgeCd = DODGE_COOLDOWN;
    lastComboTriggerAt = performance.now();
    showBanner('DASH + FLY · AERO BOOST!', '#38e8ff', 0.95);
    sendLocalAction('dash_fly', { dd: [dDir.x, dDir.y, dDir.z] });
  }
  return ok;
}

function performPlayerFlyToggle() {
  // Press FLY while DASH animation is unfinished -> immediately chain into DASH + FLY combo!
  if (player.anim.state === 'dodge') {
    performPlayerDashFly(player.anim.dodgeVec.clone(), true);
    return;
  }
  const nextFly = !player.anim.isFlyingMode;
  if (nextFly && !player.anim.canStartFly()) {
    showBanner('FLIGHT FUEL EMPTY · RECHARGING', '#ffbb22', 0.9);
    return;
  }
  player.anim.setLocomotion(nextFly ? 'fly' : 'idle');
  sendLocalAction('fly', { on: nextFly });
  showBanner(nextFly ? `FLIGHT ACTIVE (${player.anim.flyFuel.toFixed(1)}s FUEL)` : 'DESCENDING', '#00e5ff', 0.9);
}

function performPlayerDodge(dirVec = null) {
  // Press DASH while ATTACK animation is unfinished -> immediately chain into DASH + ATTACK combo!
  if (player.anim.state === 'basic') {
    performPlayerDashAttack(dirVec || getPlayerMoveVector(), player.anim.aimDir ? player.anim.aimDir.clone() : computeImperfectAutoAim(), false, false);
    return;
  }
  // Press DASH while flying -> perform DASH + FLY aerial corkscrew boost!
  if (player.anim.isFlyingMode && player.anim.state === 'fly') {
    performPlayerDashFly(dirVec || getPlayerMoveVector(), false);
    return;
  }
  if (player.dodgeCd > 0) {
    showBanner(`DASH COOLDOWN (${player.dodgeCd.toFixed(1)}s)`, '#8ea9c4', 0.65);
    return;
  }
  if (player.anim.state === 'chained' || player.anim.state === 'skill' || player.anim.state === 'dodge' || player.anim.state === 'dash_attack' || player.anim.state === 'dash_fly') return;
  const d = dirVec || getPlayerMoveVector();
  player.dodgeCd = DODGE_COOLDOWN;
  player.anim.triggerDodge(d);
  sendLocalAction('dodge', { d: d ? [d.x, d.y, d.z] : null });
}

function bindDraggableCombatButton(btn, type) {
  btn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    sfx.unlock();
    if (!isActiveArena() || player.hp <= 0) return;

    heldCombatBtns.add(type);

    // SIMULTANEOUS MULTI-TOUCH CHORDS (Pressing DASH + ATTACK or DASH + FLY together!):
    if ((type === 'basic' && heldCombatBtns.has('dodge')) || (type === 'dodge' && heldCombatBtns.has('basic'))) {
      const heldAimDir = aimCtrl.manualMode && !aimCtrl.inCancelZone ? aimCtrl.dir.clone() : null;
      const wasAiming = !!heldAimDir;
      clearAimState();
      performPlayerDashAttack(heldAimDir || getPlayerMoveVector(), heldAimDir || computeImperfectAutoAim(), wasAiming, player.anim.state === 'dodge');
      return;
    }
    if ((type === 'fly' && heldCombatBtns.has('dodge')) || (type === 'dodge' && heldCombatBtns.has('fly'))) {
      const heldDir = aimCtrl.manualMode && !aimCtrl.inCancelZone ? aimCtrl.dir.clone() : null;
      clearAimState();
      performPlayerDashFly(heldDir || getPlayerMoveVector(), player.anim.state === 'dodge');
      return;
    }

    // MID-ANIMATION COMBO CANCEL (Pressing 2nd button before 1st button's animation finishes!):
    if (type === 'basic' && player.anim.state === 'dodge') {
      clearAimState();
      performPlayerDashAttack(player.anim.dodgeVec.clone(), computeImperfectAutoAim(), false, true);
      return;
    }
    if (type === 'fly' && player.anim.state === 'dodge') {
      clearAimState();
      performPlayerDashFly(player.anim.dodgeVec.clone(), true);
      return;
    }

    // CASE 1: Live Press-Then-Long-Press Re-Targeting DURING an active Skill!
    if (type === 'skill' && player.anim.canReaimSkill()) {
      clearAimState();
      aimCtrl.pointerId = e.pointerId;
      aimCtrl.btn = btn;
      aimCtrl.type = 'skill';
      aimCtrl.liveSkillReaim = true;
      aimCtrl.startX = e.clientX;
      aimCtrl.startY = e.clientY;
      aimCtrl.downAt = performance.now();
      aimCtrl.dir.copy(player.anim.aimDir ? player.anim.aimDir : defaultPlayerForwardDir());
      btn.setPointerCapture?.(e.pointerId);
      enterManualAimMode(0);
      return;
    }

    if (type === 'skill' && player.skillHits < SKILL_HITS_REQUIRED) {
      showBanner(`NEED ${SKILL_HITS_REQUIRED - player.skillHits} MORE HITS FOR SKILL (${player.skillHits}/${SKILL_HITS_REQUIRED})`, '#8ea9c4', 1.0);
      return;
    }
    if (type === 'skill' && !player.anim.canMove()) return;
    if (type === 'dodge' && player.dodgeCd > 0) {
      showBanner(`DASH COOLDOWN (${player.dodgeCd.toFixed(1)}s)`, '#8ea9c4', 0.65);
      return;
    }

    clearAimState();
    aimCtrl.pointerId = e.pointerId;
    aimCtrl.btn = btn;
    aimCtrl.type = type;
    aimCtrl.liveSkillReaim = false;
    aimCtrl.startX = e.clientX;
    aimCtrl.startY = e.clientY;
    aimCtrl.downAt = performance.now();
    aimCtrl.manualMode = false;
    aimCtrl.inCancelZone = false;
    aimCtrl.dir.copy(defaultPlayerForwardDir());
    btn.setPointerCapture?.(e.pointerId);

    aimCtrl.holdTimer = setTimeout(() => {
      // Entered long-press while finger is still at the button's original position -> show cancel-at-origin state!
      enterManualAimMode(0);
    }, BTN_LONG_PRESS_MS);
  });

  btn.addEventListener('pointermove', (e) => {
    if (e.pointerId !== aimCtrl.pointerId || aimCtrl.btn !== btn) return;
    e.stopPropagation();
    const dx = e.clientX - aimCtrl.startX;
    const dy = e.clientY - aimCtrl.startY;
    const dist = Math.hypot(dx, dy);

    const dragThreshold = aimCtrl.liveSkillReaim ? 6 : 12;
    if (!aimCtrl.manualMode && dist >= dragThreshold) {
      enterManualAimMode(dist);
    }

    if (aimCtrl.manualMode) {
      // Visually drag the button toward the player's finger (clamped to BTN_MAX_DRAG_PX)!
      let vx = dx;
      let vy = dy;
      if (dist > BTN_MAX_DRAG_PX && dist > 0.001) {
        vx = (dx / dist) * BTN_MAX_DRAG_PX;
        vy = (dy / dist) * BTN_MAX_DRAG_PX;
      }
      btn.style.transform = `translate(${vx.toFixed(1)}px, ${vy.toFixed(1)}px) scale(1.06)`;

      // If finger is placed back on the button's original position -> cancel mode!
      aimCtrl.inCancelZone = dist <= BTN_CANCEL_ZONE_PX;
      btn.classList.toggle('is-canceling', aimCtrl.inCancelZone);
      aimCtrl.originGhost?.classList.toggle('canceling', aimCtrl.inCancelZone);

      if (!aimCtrl.inCancelZone && dist > 4) {
        aimCtrl.dir.copy(screenDeltaToWorldDir(dx, dy, aimCtrl.type !== 'dodge'));
        if (aimCtrl.liveSkillReaim) {
          player.anim.updateLiveSkillAim(aimCtrl.dir, true);
          sendLocalAction('skill_reaim', { d: [aimCtrl.dir.x, aimCtrl.dir.y, aimCtrl.dir.z], h: true });
        }
      } else if (aimCtrl.liveSkillReaim) {
        player.anim.setHoldingLiveSkillAim(false);
      }
      updateAimHintForState();
    }
  });

  const releaseHandler = (e) => {
    heldCombatBtns.delete(type);
    if (e.pointerId !== aimCtrl.pointerId || aimCtrl.btn !== btn) return;
    e.stopPropagation();
    const wasLiveReaim = aimCtrl.liveSkillReaim;
    const wasLongPress = aimCtrl.manualMode || (performance.now() - aimCtrl.downAt >= BTN_LONG_PRESS_MS);
    const dx = e.clientX - aimCtrl.startX;
    const dy = e.clientY - aimCtrl.startY;
    const releaseDist = Math.hypot(dx, dy);
    const canceled = wasLongPress && (aimCtrl.inCancelZone || releaseDist <= BTN_CANCEL_ZONE_PX);
    const chosenType = aimCtrl.type;
    const heldDir = aimCtrl.dir.clone();

    if (wasLiveReaim) {
      if (!canceled) {
        player.anim.updateLiveSkillAim(heldDir, false);
        sendLocalAction('skill_reaim', { d: [heldDir.x, heldDir.y, heldDir.z], h: false });
      } else {
        player.anim.setHoldingLiveSkillAim(false);
      }
      clearAimState();
      return;
    }

    clearAimState();
    if (!isActiveArena() || player.hp <= 0) return;

    // If a Dash+Attack or Dash+Fly chord JUST fired within the last 180ms, don't double-trigger on release!
    if (performance.now() - lastComboTriggerAt < 180) return;

    if (canceled) {
      showBanner('ACTION CANCELED', '#ff6b7a', 0.65);
      return;
    }

    if (chosenType === 'basic') {
      const fireDir = wasLongPress ? heldDir : computeImperfectAutoAim();
      if (player.anim.state === 'dodge') {
        performPlayerDashAttack(player.anim.dodgeVec.clone(), fireDir, wasLongPress, true);
      } else {
        player.anim.triggerBasicAttack(fireDir, wasLongPress);
        sendLocalAction('basic', { d: [fireDir.x, fireDir.y, fireDir.z], m: wasLongPress });
      }
    } else if (chosenType === 'skill') {
      if (player.skillHits < SKILL_HITS_REQUIRED || !player.anim.canMove()) return;
      player.skillHits = 0;
      const ace = getAce(player.rig.getAceId());
      const skillDir = wasLongPress ? heldDir : null;
      player.anim.triggerSkill(skillDir, wasLongPress);
      sendLocalAction('skill', { d: skillDir ? [skillDir.x, skillDir.y, skillDir.z] : null, m: wasLongPress });
      showBanner(ace.skillName.toUpperCase(), ace.id === 'zero' ? '#ff1a35' : ace.primary, 1.7);
    } else if (chosenType === 'dodge') {
      performPlayerDodge(wasLongPress ? heldDir.clone().setY(0).normalize() : getPlayerMoveVector());
    } else if (chosenType === 'fly') {
      performPlayerFlyToggle();
    }
  };

  btn.addEventListener('pointerup', releaseHandler);
  btn.addEventListener('pointercancel', () => {
    heldCombatBtns.delete(type);
    clearAimState();
  });
}

bindDraggableCombatButton(ui.btnAttack, 'basic');
bindDraggableCombatButton(ui.btnSkill, 'skill');
bindDraggableCombatButton(ui.btnDodge, 'dodge');
bindDraggableCombatButton(ui.btnFly, 'fly');

function updateAimIndicatorVisual() {
  if (aimCtrl.liveSkillReaim && !player.anim.canReaimSkill()) {
    clearAimState();
    return;
  }
  if (!aimCtrl.manualMode || aimCtrl.inCancelZone || aimCtrl.type === 'fly' || !isActiveArena()) {
    aimIndicator.grp.visible = false;
    return;
  }
  const ace = getAce(player.rig.getAceId());
  const isDodge = aimCtrl.type === 'dodge';
  const isSkill = aimCtrl.type === 'skill';
  const spec = isDodge ? null : getAttackZoneSpec(ace.id, isSkill ? 'skill' : 'basic');
  const range = isDodge ? (8.8 * (ace.speedMult || 1.0)) : spec.range;
  const useSwordFan = !isDodge && !isSkill && !!spec?.multiZone;

  // Rebuild cached 3D sword-only multi-zone wedges whenever hero or mode changes
  aimIndicator.rebuildZones(ace.id, aimCtrl.type);
  aimIndicator.zoneGroup.visible = useSwordFan;
  aimIndicator.singleCone.visible = !useSwordFan;

  if (useSwordFan) {
    // Sword-wielding Aces (Kagari, Hayate, =Zero): crisp white-gold center beam + translucent flanking wedges (no text/numbers!)
    const coreCol = ace.id === 'zero' ? '#ff3b5c' : ace.primary;
    const edgeCol = ace.id === 'zero' ? '#ffffff' : (ace.secondary || '#fff4cc');
    aimIndicator.lineMat.color.set('#fff9e6');
    aimIndicator.centerFillMat.color.set(coreCol);
    aimIndicator.centerEdgeMat.color.set('#fff6d6');
    aimIndicator.sideFillMat.color.set(coreCol);
    aimIndicator.sideEdgeMat.color.set(edgeCol);
  } else {
    // Non-sword Aces (Shizuku, Kaina), Skills, & Dodge: clean single 3D directional beam + narrow cone
    const col = isSkill ? '#00e5ff' : (isDodge ? '#2eff9b' : '#ff881a');
    aimIndicator.lineMat.color.set(col);
    aimIndicator.singleConeMat.color.set(col);
    aimIndicator.singleCone.scale.set(range * 0.24, range * 0.24, range);
  }

  const pPos = player.rig.root.position;
  const dir3D = aimCtrl.dir.clone().normalize();
  aimIndicator.grp.visible = true;
  aimIndicator.grp.position.set(pPos.x, pPos.y + (isDodge ? 0.25 : 1.25), pPos.z);
  aimIndicator.grp.quaternion.setFromUnitVectors(_negZ, dir3D);
  aimIndicator.strip.scale.set(1, 1, range);
  aimIndicator.strip.position.z = -range * 0.5;
  aimIndicator.arrowHead.position.z = -range - 0.32;
}

function getPlayerMoveVector() {
  let sx = input.joyX;
  let sy = input.joyY;
  if (input.keys.has('KeyA') || input.keys.has('ArrowLeft')) sx -= 1;
  if (input.keys.has('KeyD') || input.keys.has('ArrowRight')) sx += 1;
  if (input.keys.has('KeyW') || input.keys.has('ArrowUp')) sy -= 1;
  if (input.keys.has('KeyS') || input.keys.has('ArrowDown')) sy += 1;
  const len = Math.hypot(sx, sy);
  if (len < 0.08) return null;
  if (len > 1) { sx /= len; sy /= len; }

  const sinY = Math.sin(cam.yaw);
  const cosY = Math.cos(cam.yaw);
  const wx = (-sinY) * (-sy) + cosY * sx;
  const wz = (-cosY) * (-sy) + (-sinY) * sx;
  return new THREE.Vector3(wx, 0, wz);
}

function updatePlayerMovement(dt) {
  if (!isActiveArena() || player.hp <= 0) return;

  const moveVec = getPlayerMoveVector();
  if (!player.anim.canMove()) return;

  const pAce = getAce(player.rig.getAceId());
  if (moveVec) {
    const moveSpd = BASE_MOVE_SPEED * (pAce.speedMult || 1.0);
    player.anim.setHomePos(
      player.anim.homePos.x + moveVec.x * moveSpd * dt,
      player.anim.homePos.z + moveVec.z * moveSpd * dt
    );
    player.anim.setFreeMoveYaw(Math.atan2(-moveVec.x, -moveVec.z));
    if (!player.anim.isFlyingMode && player.anim.state !== 'move') {
      player.anim.setLocomotion('move');
    }
  } else {
    player.anim.setFreeMoveYaw(null);
    if (!player.anim.isFlyingMode && player.anim.state === 'move') {
      player.anim.setLocomotion('idle');
    }
  }
}

function separateFighters() {
  if (player.hp <= 0 || rival.hp <= 0) return;
  // Don't collide horizontally if one is flying high above the other
  if (Math.abs(player.rig.root.position.y - rival.rig.root.position.y) > 2.2) return;
  const dx = player.anim.homePos.x - rival.anim.homePos.x;
  const dz = player.anim.homePos.z - rival.anim.homePos.z;
  const d = Math.hypot(dx, dz);
  const minSep = 1.65;
  if (d > 0.001 && d < minSep) {
    const push = (minSep - d) * 0.5;
    const nx = dx / d;
    const nz = dz / d;
    player.anim.setHomePos(player.anim.homePos.x + nx * push, player.anim.homePos.z + nz * push);
    rival.anim.setHomePos(rival.anim.homePos.x - nx * push, rival.anim.homePos.z - nz * push);
  }
}

// =========================================================================
// BO3 DRAFT MENU, ROUND FLOW & MATCH END
// =========================================================================
function updateDraftMenuUI() {
  ui.slotBtns.forEach((btn, idx) => {
    const ace = getAce(playerLineup[idx]);
    btn.classList.toggle('active', idx === activeDraftSlot);
    btn.style.setProperty('--c', ace.id === 'zero' ? '#f3f6fb' : ace.primary);
    btn.querySelector('.slot-ace').textContent = ace.name;
  });

  const curAce = getAce(playerLineup[activeDraftSlot]);
  if (ui.menuAceName) {
    ui.menuAceName.textContent = `${curAce.name} · ${curAce.maxLp} LP`;
    ui.menuAceName.style.color = curAce.id === 'zero' ? '#f3f6fb' : curAce.primary;
  }
  if (ui.menuAceRole) {
    ui.menuAceRole.textContent = `${curAce.attr} · ${curAce.passiveDesc}`;
  }
  if (ui.menuAcePassive) {
    ui.menuAcePassive.textContent = curAce.skillName;
  }

  ui.menuAceBtns.forEach((b) => {
    b.classList.toggle('active', b.dataset.ace === curAce.id);
  });
}

function buildRivalLineup() {
  const pool = [...ACE_ORDER].sort(() => Math.random() - 0.5);
  return pool.slice(0, 3);
}

function resetFighterForRound(f, aceId, x, z) {
  const ace = getAce(aceId);
  const maxHp = ace.maxLp || MAX_LP;
  f.hp = maxHp;
  f.maxHp = maxHp;
  f.skillHits = 0;
  f.dodgeCd = 0;
  f.kagariTime = 0;
  f.shizukuShieldCd = 0;
  f.kainaHealPulseCd = 0;
  f.damageDealt = 0;
  f.anim.isFlyingMode = false;
  f.anim.flyFuel = f.anim.maxFlyFuel;
  f.anim.curAltitude = 0;
  f.anim.gradualDropActive = false;
  f.anim.isDead = false;
  f.anim.aimDir = null;
  f.anim.resetComboCycle();
  f.anim.setHomePos(x, z);
  f.rig.root.position.set(x, 0, z);
  f.anim.triggerTransform(aceId);
}

function startRoundWithFiveSecondIntro(roundIdx) {
  currentRound = roundIdx;
  clearAimState();
  rebuildArenaObstacles();

  const pAceId = playerLineup[roundIdx];
  const rAceId = rivalLineup[roundIdx];

  const isGuest = isOnlineFight() && duelNet.isGuest();
  const pSpawnZ = isGuest ? -16 : 16;
  const rSpawnZ = isGuest ? 16 : -16;

  resetFighterForRound(player, pAceId, 0, pSpawnZ);
  resetFighterForRound(rival, rAceId, 0, rSpawnZ);

  remoteRival.hasData = false;
  remoteRival.x = 0;
  remoteRival.y = 0;
  remoteRival.z = rSpawnZ;
  remoteRival.yaw = isGuest ? 0 : Math.PI;
  remoteRival.isFlying = false;
  remoteRival.loco = 'idle';

  introElapsed = 0;
  introLastSec = 6;
  gamePhase = 'intro';

  cam.yaw = isGuest ? Math.PI : 0;
  cam.pitch = 0.38;
  cam.dist = 15.4;

  const pAce = getAce(pAceId);
  const rAce = getAce(rAceId);
  if (ui.introRoundTag) {
    ui.introRoundTag.textContent = `${isOnlineFight() ? 'ONLINE 1v1 · ' : 'BO3 · '}ROUND ${roundIdx + 1} OF 3 (SCORE ${playerWins}–${rivalWins})`;
  }
  ui.introPName.textContent = pAce.name;
  ui.introPName.style.color = pAce.id === 'zero' ? '#f3f6fb' : pAce.primary;
  ui.introPSub.textContent = `${pAce.fullName} · ${pAce.maxLp} LP`;
  ui.introRName.textContent = rAce.name;
  ui.introRName.style.color = rAce.id === 'zero' ? '#f3f6fb' : rAce.primary;
  ui.introRSub.textContent = `${rAce.fullName} · ${rAce.maxLp} LP · ${isOnlineFight() ? 'ONLINE FRIEND' : AI_PRESETS[difficulty].label}`;
  ui.introCount.textContent = '5';
  ui.introProgress.style.width = '100%';

  ui.menuOverlay.classList.add('hidden');
  ui.mpLobbyOverlay?.classList.add('hidden');
  ui.resultOverlay.classList.add('hidden');
  ui.duelHud.classList.add('hidden');
  ui.testToolbar?.classList.add('hidden');
  ui.startBanner.classList.add('hidden');
  ui.introOverlay.classList.remove('hidden');
}

function startNewBO3Match(online = false, hostLineupOverride = null, guestLineupOverride = null) {
  mpSession.active = Boolean(online);
  playerWins = 0;
  rivalWins = 0;
  totalPlayerDamage = 0;
  totalMatchTime = 0;
  if (mpSession.active && duelNet) {
    if (duelNet.isHost()) {
      if (Array.isArray(hostLineupOverride) && hostLineupOverride.length === 3) playerLineup = [...hostLineupOverride];
      rivalLineup = Array.isArray(guestLineupOverride) && guestLineupOverride.length === 3
        ? [...guestLineupOverride]
        : [...duelNet.peerLineup];
    } else {
      if (Array.isArray(guestLineupOverride) && guestLineupOverride.length === 3) playerLineup = [...guestLineupOverride];
      rivalLineup = Array.isArray(hostLineupOverride) && hostLineupOverride.length === 3
        ? [...hostLineupOverride]
        : [...duelNet.peerLineup];
    }
  } else {
    rivalLineup = buildRivalLineup();
  }
  updateMpStatusIndicators();
  startRoundWithFiveSecondIntro(0);
}

function finishIntroWithStartSlam(fromAuth = false) {
  if (gamePhase === 'fight') return;
  if (isOnlineFight() && duelNet.isHost() && !fromAuth) {
    sendAuthEvent('auth_start_fight', {});
  }
  gamePhase = 'fight';
  ui.introOverlay.classList.add('hidden');
  ui.testToolbar?.classList.add('hidden');
  ui.duelHud.classList.remove('hidden');
  ui.startBanner.classList.remove('hidden');
  ui.startBanner.classList.remove('slam');
  void ui.startBanner.offsetWidth;
  ui.startBanner.classList.add('slam');
  startBannerTimer = 1.15;
  sfx.playCountdownTick(true);
  vfx.triggerShake(0.24, 0.2);
  updateMpStatusIndicators();
  updateDuelHUD();
}

function syncTestToolbarUI() {
  const curId = player.rig.getAceId();
  ui.testAceBtns.forEach((b) => b.classList.toggle('active', b.dataset.ace === curId));
  if (ui.btnTestAi) {
    ui.btnTestAi.classList.toggle('active', testAiEnabled);
    ui.btnTestAi.textContent = testAiEnabled ? 'RIVAL: AI ON' : 'RIVAL: DUMMY';
  }
}

function openTestingSection() {
  clearAimState();
  mpSession.active = false;
  rebuildArenaObstacles();
  gamePhase = 'test';
  testAiEnabled = false;
  testRevivePlayer = 0;
  testReviveRival = 0;
  totalMatchTime = 0;

  const startAce = playerLineup[activeDraftSlot] || 'kagari';
  resetFighterForRound(player, startAce, 0, 12.5);
  player.skillHits = SKILL_HITS_REQUIRED; // Start ready to test skills immediately!
  resetFighterForRound(rival, ACE_ORDER[testRivalIdx], 0, -2.0);

  cam.yaw = 0;
  cam.pitch = 0.38;
  cam.dist = 15.4;

  ui.menuOverlay.classList.add('hidden');
  ui.introOverlay.classList.add('hidden');
  ui.resultOverlay.classList.add('hidden');
  ui.startBanner.classList.add('hidden');
  ui.duelHud.classList.remove('hidden');
  ui.testToolbar?.classList.remove('hidden');
  updateMpStatusIndicators();
  syncTestToolbarUI();
  updateDuelHUD();
  showBanner('FREE-MOVE TESTING SECTION · MOVE, FLY, DASH & TEST SKILLS', '#38e8ff', 2.4);
}

function openMenu() {
  clearAimState();
  mpSession.active = false;
  gamePhase = 'menu';
  ui.introOverlay.classList.add('hidden');
  ui.duelHud.classList.add('hidden');
  ui.testToolbar?.classList.add('hidden');
  ui.resultOverlay.classList.add('hidden');
  ui.startBanner.classList.add('hidden');
  ui.menuOverlay.classList.remove('hidden');
  resetFighterForRound(player, playerLineup[activeDraftSlot], 0, 4.5);
  resetFighterForRound(rival, 'zero', 0, -6.5);
  updateDraftMenuUI();
  updateMpStatusIndicators();
}

function showMatchResultScreen() {
  clearAimState();
  gamePhase = 'gameover';
  ui.duelHud.classList.add('hidden');
  ui.testToolbar?.classList.add('hidden');
  ui.resultOverlay.classList.remove('hidden');
  const won = playerWins >= 2;
  const online = isOnlineFight();
  ui.resultTitle.textContent = won ? (online ? 'ONLINE BO3 VICTORY!' : 'BO3 VICTORY!') : (online ? 'ONLINE BO3 DEFEAT' : 'BO3 DEFEAT');
  ui.resultTitle.style.color = won ? '#ffbe0b' : '#ff3348';
  ui.resultSub.textContent = online
    ? (won ? `You defeated your friend in Room ${duelNet.code}!` : `Your friend took the Best-of-3 Duel in Room ${duelNet.code}`)
    : (won
      ? `You won the Best-of-3 Duel (${AI_PRESETS[difficulty].label})`
      : `Rival AI took the Best-of-3 Duel (${AI_PRESETS[difficulty].label})`);
  ui.resultScore.textContent = `${playerWins} – ${rivalWins}`;
  ui.resultDmg.textContent = `${Math.round(totalPlayerDamage)} LP`;
  const mins = Math.floor(totalMatchTime / 60);
  const secs = Math.floor(totalMatchTime % 60);
  ui.resultTime.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  if (ui.btnRematch) {
    if (online && duelNet.isGuest()) {
      ui.btnRematch.disabled = true;
      ui.btnRematch.textContent = 'WAITING FOR HOST…';
    } else {
      ui.btnRematch.disabled = false;
      ui.btnRematch.textContent = 'REMATCH';
    }
  }
}

// =========================================================================
// MENU, TESTING SECTION & ACTION BUTTON BINDINGS
// =========================================================================
ui.slotBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    sfx.unlock();
    activeDraftSlot = idx;
    player.anim.triggerTransform(playerLineup[activeDraftSlot]);
    updateDraftMenuUI();
  });
});

ui.menuAceBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    sfx.unlock();
    const id = btn.dataset.ace;
    playerLineup[activeDraftSlot] = id;
    player.anim.triggerTransform(id);
    activeDraftSlot = (activeDraftSlot + 1) % 3;
    updateDraftMenuUI();
    duelNet?.updateLineup(playerLineup);
    updateMpLobbyUI();
  });
});

ui.menuDiffBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    sfx.unlock();
    difficulty = btn.dataset.diff;
    ui.menuDiffBtns.forEach((b) => b.classList.toggle('active', b.dataset.diff === difficulty));
  });
});

ui.btnStartMatch.addEventListener('click', () => {
  sfx.unlock();
  if (duelNet && duelNet.isOnline()) {
    if (duelNet.isHost()) {
      duelNet.startMatch(playerLineup);
    } else {
      openMpLobby();
      showBanner('WAITING FOR HOST TO START!', '#ffbe0b', 1.4);
    }
    return;
  }
  startNewBO3Match(false);
});

ui.btnTestingSection?.addEventListener('click', () => {
  sfx.unlock();
  openTestingSection();
});

ui.testAceBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    sfx.unlock();
    if (gamePhase !== 'test') return;
    const id = btn.dataset.ace;
    const ace = getAce(id);
    player.maxHp = ace.maxLp || MAX_LP;
    player.hp = player.maxHp;
    player.shizukuShieldCd = 0;
    player.kagariTime = 0;
    player.skillHits = SKILL_HITS_REQUIRED;
    player.anim.flyFuel = player.anim.maxFlyFuel;
    player.anim.triggerTransform(id);
    syncTestToolbarUI();
    updateDuelHUD();
    showBanner(`TESTING · ${ace.name} (${player.maxHp} LP)`, id === 'zero' ? '#ffffff' : ace.primary, 1.3);
  });
});

ui.btnTestSkill?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.unlock();
  if (gamePhase !== 'test') return;
  player.skillHits = SKILL_HITS_REQUIRED;
  updateDuelHUD();
  showBanner('SKILL FILLED (8/8 READY!)', '#00e5ff', 1.1);
});

ui.btnTestHit?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.unlock();
  if (gamePhase !== 'test') return;
  const pPos = player.rig.root.position.clone().add(new THREE.Vector3(0, 1.4, 0));
  applyDirectFighterDamage(null, player, { lpDamage: 750, pos: pPos, heavy: false, isSkill: false });
  updateDuelHUD();
});

ui.btnTestAi?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.unlock();
  if (gamePhase !== 'test') return;
  testAiEnabled = !testAiEnabled;
  if (!testAiEnabled && rival.anim.canMove()) {
    rival.anim.setLocomotion('idle');
  }
  syncTestToolbarUI();
  showBanner(testAiEnabled ? 'RIVAL AI ACTIVE' : 'RIVAL DUMMY (STATIONARY)', '#ffbe0b', 1.2);
});

ui.btnTestSwapRival?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.unlock();
  if (gamePhase !== 'test') return;
  testRivalIdx = (testRivalIdx + 1) % ACE_ORDER.length;
  const rId = ACE_ORDER[testRivalIdx];
  const rAce = getAce(rId);
  rival.maxHp = rAce.maxLp || MAX_LP;
  rival.hp = rival.maxHp;
  rival.shizukuShieldCd = 0;
  rival.anim.triggerTransform(rId);
  updateDuelHUD();
  showBanner(`DUMMY · ${rAce.name} (${rival.maxHp} LP)`, '#ffbe0b', 1.2);
});

ui.btnTestReset?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.unlock();
  if (gamePhase !== 'test') return;
  rebuildArenaObstacles();
  player.hp = player.maxHp;
  player.shizukuShieldCd = 0;
  player.dodgeCd = 0;
  player.clashImmuneTimer = 0;
  player.skillHits = SKILL_HITS_REQUIRED;
  player.anim.flyFuel = player.anim.maxFlyFuel;
  if (player.anim.isDead) player.anim.triggerRevive();
  rival.hp = rival.maxHp;
  rival.shizukuShieldCd = 0;
  rival.dodgeCd = 0;
  rival.clashImmuneTimer = 0;
  rival.anim.flyFuel = rival.anim.maxFlyFuel;
  if (rival.anim.isDead) rival.anim.triggerRevive();
  updateDuelHUD();
  showBanner('ARENA, HP & OBSTACLES RESET', '#2eff9b', 1.2);
});

ui.btnTestExit?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.unlock();
  openMenu();
});

ui.btnSkipIntro.addEventListener('click', () => {
  sfx.unlock();
  if (isOnlineFight() && duelNet.isGuest()) {
    showBanner('WAITING FOR HOST…', '#ffbe0b', 0.9);
    return;
  }
  finishIntroWithStartSlam();
});

ui.btnRematch.addEventListener('click', () => {
  sfx.unlock();
  if (mpSession.active && duelNet && duelNet.isOnline()) {
    if (duelNet.isHost()) {
      duelNet.startMatch(playerLineup);
    }
    return;
  }
  startNewBO3Match(false);
});

ui.btnChangeAce.addEventListener('click', () => {
  sfx.unlock();
  openMenu();
});

ui.btnMenu.addEventListener('click', () => {
  sfx.unlock();
  openMenu();
});

ui.btnLockCam.addEventListener('click', () => {
  autoLockCam = !autoLockCam;
  ui.btnLockCam.classList.toggle('active', autoLockCam);
  ui.btnLockCam.textContent = autoLockCam ? 'LOCK ON' : 'FREE CAM';
});

// Hero Introduction Modal Controls (Scrollable pan-y panel for mobile & iPad)
function openHeroGuide() {
  ui.heroGuideOverlay?.classList.remove('hidden');
}
function closeHeroGuide() {
  ui.heroGuideOverlay?.classList.add('hidden');
}
ui.btnHeroGuide?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.unlock();
  openHeroGuide();
});
ui.btnCloseHeroGuide?.addEventListener('click', (e) => {
  e.stopPropagation();
  closeHeroGuide();
});
ui.heroGuideOverlay?.addEventListener('click', (e) => {
  if (e.target === ui.heroGuideOverlay) closeHeroGuide();
});
ui.guideSelectBtns?.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    sfx.unlock();
    const id = btn.dataset.guideAce;
    if (id && ACES[id]) {
      playerLineup[activeDraftSlot] = id;
      player.anim.triggerTransform(id);
      updateDraftMenuUI();
      duelNet?.updateLineup(playerLineup);
      updateMpLobbyUI();
    }
    closeHeroGuide();
  });
});

// =========================================================================
// ONLINE ROOM-CODE 1v1 MULTIPLAYER LOBBY, 25 HZ SYNC & RELAY HANDLERS
// =========================================================================
function openMpLobby() {
  ui.mpLobbyOverlay?.classList.remove('hidden');
  updateMpLobbyUI();
}
function closeMpLobby() {
  ui.mpLobbyOverlay?.classList.add('hidden');
}
function setMpLobbyError(msg) {
  if (!ui.mpLobbyError) return;
  if (!msg) {
    ui.mpLobbyError.textContent = '';
    ui.mpLobbyError.classList.add('hidden');
  } else {
    ui.mpLobbyError.textContent = msg;
    ui.mpLobbyError.classList.remove('hidden');
  }
}

function formatLineupNames(arr) {
  return (arr || []).map((id) => getAce(id).name).join(' · ');
}

function updateMpStatusIndicators(statusOverride = null, detailOverride = '') {
  const st = statusOverride || (duelNet ? duelNet.status : 'idle');
  const dotCls =
    st === 'connected' ? 'dot-ok' :
    st === 'waiting' || st === 'connecting' || st === 'reconnecting' ? 'dot-wait' :
    st === 'disconnected' ? 'dot-err' : 'dot-solo';

  const label = detailOverride || (
    st === 'connected' ? `Connected! Room ${duelNet?.code || ''}` :
    st === 'waiting' ? `Waiting for friend… (${duelNet?.code || ''})` :
    st === 'reconnecting' ? `Reconnecting… (${duelNet?.code || ''})` :
    st === 'connecting' ? 'Connecting…' :
    st === 'disconnected' ? 'Disconnected' : 'Solo vs. AI'
  );

  if (ui.mpStatusDot) ui.mpStatusDot.className = `mp-dot ${dotCls}`;
  if (ui.mpStatusText) ui.mpStatusText.textContent = label;

  if (ui.menuMpStatusDot) ui.menuMpStatusDot.className = `mp-dot ${dotCls}`;
  if (ui.menuMpStatusText) {
    ui.menuMpStatusText.textContent = st === 'connected'
      ? `ONLINE · ${duelNet.code}`
      : (st === 'waiting' ? `WAIT · ${duelNet.code}` : (st === 'reconnecting' ? 'RECONNECT…' : 'ONLINE 1v1'));
  }

  if (ui.btnStartMatch) {
    ui.btnStartMatch.textContent = (duelNet && duelNet.isOnline())
      ? (duelNet.isHost() ? 'PLAY 1v1' : 'WAITING')
      : 'PLAY';
  }

  if (ui.hudMpPill) {
    const showHudPill = (gamePhase === 'fight' || gamePhase === 'intro' || gamePhase === 'roundend') && mpSession.active;
    ui.hudMpPill.classList.toggle('hidden', !showHudPill);
    if (ui.hudMpDot) ui.hudMpDot.className = `mp-dot ${dotCls}`;
    if (ui.hudMpText) {
      ui.hudMpText.textContent = st === 'connected'
        ? `1v1 · ${duelNet?.code || ''}`
        : (st === 'reconnecting' ? 'RECONNECTING…' : (st === 'disconnected' ? 'DISCONNECTED' : 'ONLINE'));
    }
  }
}

function updateMpLobbyUI() {
  if (!duelNet) return;
  const inRoom = Boolean(duelNet.code);
  const isHost = duelNet.isHost();

  if (ui.mpYourLineup) ui.mpYourLineup.textContent = formatLineupNames(playerLineup);
  if (ui.mpPeerLineup) {
    ui.mpPeerLineup.textContent = duelNet.peerConnected
      ? formatLineupNames(duelNet.peerLineup)
      : 'Waiting for friend…';
  }

  ui.mpRoomPanel?.classList.toggle('hidden', !inRoom);
  ui.mpJoinSection?.classList.toggle('hidden', inRoom);
  ui.btnMpCreate?.classList.toggle('hidden', inRoom);

  if (inRoom) {
    if (ui.mpRoomCode) ui.mpRoomCode.textContent = duelNet.code;
    if (ui.mpRoleNote) {
      ui.mpRoleNote.textContent = isHost
        ? (duelNet.peerConnected
          ? 'Friend Connected! Both BO3 lineups synced — tap Start Online BO3!'
          : 'Share the Room Code or Invite Link with your friend…')
        : 'Connected to Host! You can close this popup to edit your 3-Hero BO3 lineup while waiting.';
    }
    if (ui.btnMpStartMatch) {
      ui.btnMpStartMatch.classList.toggle('hidden', !isHost);
      ui.btnMpStartMatch.disabled = !duelNet.peerConnected;
      ui.btnMpStartMatch.textContent = duelNet.peerConnected ? 'START ONLINE BO3' : 'WAITING FOR FRIEND…';
    }
  }
}

function sendLocalStateSync() {
  if (!isOnlineFight() || gamePhase !== 'fight') return;
  const p = player.anim.homePos;
  const yaw = player.rig.root.rotation.y;
  const payload = {
    t: 'p_state',
    x: +p.x.toFixed(2),
    y: +player.rig.root.position.y.toFixed(2),
    z: +p.z.toFixed(2),
    w: +yaw.toFixed(3),
    fl: player.anim.isFlyingMode ? 1 : 0,
    ff: +player.anim.flyFuel.toFixed(2),
    st: player.anim.state,
    kt: +player.kagariTime.toFixed(1),
    sc: +player.shizukuShieldCd.toFixed(1)
  };
  // Host embeds authoritative HP, Skill Hits, Round Score, and destroyed obstacle mask so both screens NEVER drift!
  if (duelNet.isHost()) {
    let om = 0;
    obstacles.forEach((o, i) => { if (o.destroyed) om |= (1 << i); });
    payload.hhp = Math.round(player.hp);
    payload.ghp = Math.round(rival.hp);
    payload.hsh = player.skillHits;
    payload.gsh = rival.skillHits;
    payload.hw = playerWins;
    payload.gw = rivalWins;
    payload.om = om;
  }
  duelNet.sendRelay(payload);
}

function applyRemoteRivalInterpolation(dt) {
  if (!remoteRival.hasData || rival.hp <= 0) return;
  const smooth = 1 - Math.exp(-18 * Math.max(0, dt));
  const nx = rival.anim.homePos.x + (remoteRival.x - rival.anim.homePos.x) * smooth;
  const nz = rival.anim.homePos.z + (remoteRival.z - rival.anim.homePos.z) * smooth;
  rival.anim.setHomePos(nx, nz);

  // Sync flying mode & smooth vertical altitude
  if (rival.anim.isFlyingMode !== remoteRival.isFlying) {
    rival.anim.isFlyingMode = remoteRival.isFlying;
  }
  rival.anim.flyFuel = remoteRival.flyFuel;
  if (rival.anim.canMove()) {
    rival.anim.curAltitude += (remoteRival.y - rival.anim.curAltitude) * smooth;
    if (remoteRival.isFlying) {
      if (rival.anim.state !== 'fly') rival.anim.setLocomotion('fly');
    } else if (remoteRival.loco === 'move') {
      if (rival.anim.state !== 'move') rival.anim.setLocomotion('move');
      rival.anim.setFreeMoveYaw(remoteRival.yaw);
    } else {
      if (rival.anim.state === 'move' || rival.anim.state === 'fly') rival.anim.setLocomotion('idle');
      rival.anim.setFreeMoveYaw(null);
    }
  }
}

function handleGuestAuthDamage(d) {
  const isMeDef = d.target === 'guest';
  const defender = isMeDef ? player : rival;
  const attacker = isMeDef ? rival : player;
  if (!defender) return;

  defender.hp = Math.max(0, d.newHp);
  if (attacker) {
    attacker.damageDealt += d.finalDmg;
    if (attacker.side === 'player') totalPlayerDamage += d.finalDmg;
    attacker.skillHits = d.atkSkillHits;
    if (attacker.side === 'player' && !d.isSkill && attacker.skillHits === SKILL_HITS_REQUIRED) {
      showBanner('SKILL READY! (8/8 HITS — PRESS THEN HOLD TO AIM)', '#00e5ff', 1.8);
      sfx.playCountdownTick(true);
    }
  }

  const pos = new THREE.Vector3(d.pos[0], d.pos[1], d.pos[2]);
  sfx.playImpact(Boolean(d.heavy));
  if (d.kagariChargeDR) {
    vfx.spawnRing({ pos: defender.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0)), color: '#ffbb24', startR: 0.6, endR: 2.4, life: 0.32, vertical: true });
  }
  if (d.shieldTriggered) {
    defender.shizukuShieldCd = 30.0;
    defender.rig.shizukuBlueCircle.visible = false;
    vfx.spawnShizukuDeflect({ pos: defender.rig.root.position.clone().add(new THREE.Vector3(0, 1.25, 0)) });
  }

  const tagColor = d.kagariChargeDR
    ? '#ffaa22'
    : (d.shieldTriggered
      ? '#38d9ff'
      : (defender.side === 'rival' ? (d.heavy ? '#ffbe0b' : '#ffffff') : '#ff4d5e'));
  const tagText = d.kagariChargeDR
    ? `-${d.finalDmg} (-80%)`
    : (d.shieldTriggered
      ? `-${d.finalDmg} (-30%)`
      : (d.heavy ? `-${d.finalDmg}!` : `-${d.finalDmg}`));
  spawnFloatingTag(pos, tagText, tagColor, d.heavy || d.shieldTriggered || d.kagariChargeDR);

  if (defender.hp <= 0) {
    defender.anim.triggerDeath();
    playerWins = d.guestWins;
    rivalWins = d.hostWins;
    lastRoundWinner = isMeDef ? 'rival' : 'player';
    gamePhase = 'roundend';
    roundEndTimer = 2.65;
    const isMatchWin = playerWins >= 2 || rivalWins >= 2;
    const title = isMatchWin
      ? (playerWins >= 2 ? 'ONLINE MATCH VICTORY!' : 'ONLINE MATCH DEFEAT')
      : (lastRoundWinner === 'player' ? `ROUND ${currentRound + 1} WON!` : `ROUND ${currentRound + 1} LOST`);
    showBanner(title, lastRoundWinner === 'player' ? '#ffbe0b' : '#ff3348', 2.5);
  } else if (d.isSkill && !d.kagariChargeDR) {
    if (d.chainRootDur) {
      defender.anim.triggerChainRoot(d.chainRootDur);
      spawnFloatingTag(defender.rig.root.position.clone().add(new THREE.Vector3(0, 2.2, 0)), `CHAINED ${d.chainRootDur.toFixed(1)}s!`, '#ffbb22', true);
    } else if (d.pushbackDir) {
      defender.anim.triggerPushback(new THREE.Vector3(d.pushbackDir[0], d.pushbackDir[1], d.pushbackDir[2]), d.pushbackDist || 6.8);
      spawnFloatingTag(defender.rig.root.position.clone().add(new THREE.Vector3(0, 2.2, 0)), 'PUSHBACK!', '#ff6218', true);
    } else {
      defender.anim.triggerHitReact(true);
    }
  }

  updateDuelHUD();
}

function handleMultiplayerRelay(p) {
  if (!p || typeof p.t !== 'string') return;

  if (p.t === 'p_state') {
    remoteRival.hasData = true;
    remoteRival.x = p.x;
    remoteRival.y = p.y;
    remoteRival.z = p.z;
    remoteRival.yaw = p.w;
    remoteRival.isFlying = Boolean(p.fl);
    remoteRival.flyFuel = p.ff ?? 5;
    remoteRival.loco = p.st === 'move' ? 'move' : (p.st === 'fly' ? 'fly' : 'idle');
    if (typeof p.kt === 'number') rival.kagariTime = p.kt;
    if (typeof p.sc === 'number') rival.shizukuShieldCd = p.sc;

    // Guest syncs authoritative HP, skillHits, score, and destroyed obstacles directly from Host!
    if (duelNet.isGuest() && typeof p.ghp === 'number') {
      player.hp = p.ghp;
      rival.hp = p.hhp;
      player.skillHits = p.gsh ?? player.skillHits;
      rival.skillHits = p.hsh ?? rival.skillHits;
      playerWins = p.gw ?? playerWins;
      rivalWins = p.hw ?? rivalWins;
      if (typeof p.om === 'number') {
        obstacles.forEach((o, i) => {
          const shouldDestroy = Boolean(p.om & (1 << i));
          if (shouldDestroy && !o.destroyed) {
            o.destroyed = true;
            o.hp = 0;
            o.mesh.visible = false;
          }
        });
      }
    }
    return;
  }

  if (p.t === 'act') {
    if (gamePhase !== 'fight' || rival.hp <= 0) return;
    if (p.a === 'basic') {
      const dir = p.d ? new THREE.Vector3(p.d[0], p.d[1], p.d[2]) : null;
      rival.anim.triggerBasicAttack(dir, Boolean(p.m));
    } else if (p.a === 'skill') {
      rival.skillHits = 0;
      const dir = p.d ? new THREE.Vector3(p.d[0], p.d[1], p.d[2]) : null;
      rival.anim.triggerSkill(dir, Boolean(p.m));
      const rAce = getAce(rival.rig.getAceId());
      showBanner(`FRIEND · ${rAce.skillName.toUpperCase()}`, rAce.id === 'zero' ? '#ff1a35' : rAce.primary, 1.4);
    } else if (p.a === 'skill_reaim' && p.d) {
      rival.anim.updateLiveSkillAim(new THREE.Vector3(p.d[0], p.d[1], p.d[2]), Boolean(p.h));
    } else if (p.a === 'dodge') {
      const dir = p.d ? new THREE.Vector3(p.d[0], p.d[1], p.d[2]) : null;
      rival.dodgeCd = DODGE_COOLDOWN;
      rival.anim.triggerDodge(dir);
    } else if (p.a === 'dash_attack') {
      const dd = p.dd ? new THREE.Vector3(p.dd[0], p.dd[1], p.dd[2]) : null;
      const ad = p.ad ? new THREE.Vector3(p.ad[0], p.ad[1], p.ad[2]) : null;
      rival.dodgeCd = DODGE_COOLDOWN;
      rival.anim.triggerDashAttack(dd, ad, Boolean(p.m));
    } else if (p.a === 'dash_fly') {
      const dd = p.dd ? new THREE.Vector3(p.dd[0], p.dd[1], p.dd[2]) : null;
      rival.dodgeCd = DODGE_COOLDOWN;
      rival.anim.triggerDashFly(dd);
    } else if (p.a === 'fly') {
      rival.anim.setLocomotion(p.on ? 'fly' : 'idle');
    }
    return;
  }

  // Host-authoritative events consumed by Guest
  if (duelNet.isGuest()) {
    if (p.t === 'auth_dmg') {
      handleGuestAuthDamage(p);
    } else if (p.t === 'auth_obs') {
      const obs = obstacles[p.idx];
      if (obs) {
        if (typeof p.hp === 'number') obs.hp = p.hp + p.dmg;
        hitObstacle(obs, p.dmg, true);
      }
    } else if (p.t === 'auth_clash') {
      triggerWeaponClash(player, rival, true);
    } else if (p.t === 'auth_start_fight') {
      finishIntroWithStartSlam(true);
    } else if (p.t === 'auth_next_round') {
      startRoundWithFiveSecondIntro(p.roundIdx);
    } else if (p.t === 'auth_match_end') {
      playerWins = p.guestWins;
      rivalWins = p.hostWins;
      showMatchResultScreen();
    }
  }
}

duelNet = createDuelNetClient({
  onStatusChange(status, detail) {
    updateMpStatusIndicators(status, detail);
    updateMpLobbyUI();
  },
  onRoomCreated() {
    setMpLobbyError('');
    updateMpLobbyUI();
  },
  onRoomJoined() {
    setMpLobbyError('');
    updateMpLobbyUI();
  },
  onPeerJoined() {
    setMpLobbyError('');
    sfx.playCountdownTick(true);
    updateMpLobbyUI();
  },
  onPeerReconnecting() {
    if (mpSession.active && gamePhase !== 'menu') {
      showBanner('FRIEND RECONNECTING…', '#ffbe0b', 1.6);
    }
    updateMpStatusIndicators();
  },
  onPeerReconnected() {
    if (mpSession.active && gamePhase !== 'menu') {
      showBanner('FRIEND RECONNECTED!', '#2eff9b', 1.3);
      if (duelNet.isHost()) {
        if (gamePhase === 'fight') {
          sendAuthEvent('auth_start_fight', {});
          sendLocalStateSync();
        }
      }
    }
    updateMpStatusIndicators();
  },
  onReconnected() {
    if (mpSession.active && gamePhase !== 'menu') {
      showBanner('RECONNECTED TO MATCH!', '#2eff9b', 1.3);
      if (duelNet.isHost() && gamePhase === 'fight') {
        sendLocalStateSync();
      }
    }
    updateMpStatusIndicators();
    updateMpLobbyUI();
  },
  onPeerLineup() {
    updateMpLobbyUI();
  },
  onMatchStarted(msg) {
    sfx.unlock();
    closeMpLobby();
    startNewBO3Match(true, msg.hostLineup, msg.guestLineup);
  },
  onPeerLeft(msg) {
    updateMpLobbyUI();
    if (mpSession.active && gamePhase !== 'menu') {
      mpSession.active = false;
      updateMpStatusIndicators('disconnected', msg.message || 'Friend disconnected');
      showBanner('FRIEND DISCONNECTED · AI TOOK OVER!', '#ffbe0b', 2.4);
      updateDuelHUD();
    } else if (msg.role === 'host') {
      setMpLobbyError('Host closed the room.');
    }
  },
  onDisconnected() {
    updateMpLobbyUI();
    if (mpSession.active && gamePhase !== 'menu') {
      mpSession.active = false;
      showBanner('DISCONNECTED · RETURNING TO SOLO AI', '#ff4460', 2.2);
    }
  },
  onError(message) {
    setMpLobbyError(message);
  },
  onRelay(payload) {
    handleMultiplayerRelay(payload);
  }
});

// Wire Multiplayer Lobby Overlay Buttons
ui.btnOnlineLobby?.addEventListener('click', (e) => {
  e.stopPropagation();
  sfx.unlock();
  setMpLobbyError('');
  openMpLobby();
});
ui.btnCloseMpLobby?.addEventListener('click', (e) => {
  e.stopPropagation();
  closeMpLobby();
});
ui.mpLobbyOverlay?.addEventListener('click', (e) => {
  if (e.target === ui.mpLobbyOverlay) closeMpLobby();
});
ui.btnMpCreate?.addEventListener('click', () => {
  sfx.unlock();
  setMpLobbyError('');
  duelNet.createRoom(playerLineup);
});
ui.btnMpJoin?.addEventListener('click', () => {
  sfx.unlock();
  setMpLobbyError('');
  duelNet.joinRoom(ui.inputMpCode?.value || '', playerLineup);
});
ui.inputMpCode?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    sfx.unlock();
    setMpLobbyError('');
    duelNet.joinRoom(ui.inputMpCode.value, playerLineup);
  }
});
ui.btnMpCopyInvite?.addEventListener('click', async () => {
  if (!duelNet.code) return;
  const inviteUrl = `${window.location.origin}/?room=${duelNet.code}`;
  try {
    await navigator.clipboard.writeText(inviteUrl);
    ui.btnMpCopyInvite.textContent = 'COPIED LINK!';
    setTimeout(() => { ui.btnMpCopyInvite.textContent = 'COPY INVITE LINK'; }, 1800);
  } catch {
    window.prompt('Copy this invite link:', inviteUrl);
  }
});
ui.btnMpStartMatch?.addEventListener('click', () => {
  sfx.unlock();
  duelNet.startMatch(playerLineup);
});
ui.btnMpLeave?.addEventListener('click', () => {
  setMpLobbyError('');
  duelNet.leaveRoom();
  updateMpLobbyUI();
});
ui.btnMpPlaySolo?.addEventListener('click', () => {
  sfx.unlock();
  if (duelNet.code) duelNet.leaveRoom();
  closeMpLobby();
  startNewBO3Match(false);
});

// Auto-join if opened via ?room=CODE Invite Link!
const urlDuelRoom = new URLSearchParams(window.location.search).get('room');
if (urlDuelRoom) {
  const cleanCode = urlDuelRoom.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  if (ui.inputMpCode) ui.inputMpCode.value = cleanCode;
  if (cleanCode.length >= 4) {
    openMpLobby();
    setTimeout(() => duelNet.joinRoom(cleanCode, playerLineup), 350);
  }
}

// Desktop Keyboard Controls (J/Space attack; K skill; F fly; L/Shift dash; Dash+Attack & Dash+Fly chords or mid-anim cancels!)
window.addEventListener('keydown', (e) => {
  if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
  if (e.code === 'Escape') {
    if (ui.heroGuideOverlay && !ui.heroGuideOverlay.classList.contains('hidden')) { closeHeroGuide(); return; }
    if (ui.mpLobbyOverlay && !ui.mpLobbyOverlay.classList.contains('hidden')) { closeMpLobby(); return; }
  }
  input.keys.add(e.code);
  if (!isActiveArena() || player.hp <= 0) return;
  const dashHeld = input.keys.has('ShiftLeft') || input.keys.has('KeyL');
  const atkHeld = input.keys.has('KeyJ') || input.keys.has('Space');
  const flyHeld = input.keys.has('KeyF');

  if (e.code === 'KeyJ' || e.code === 'Space') {
    if (dashHeld || player.anim.state === 'dodge') {
      performPlayerDashAttack(player.anim.state === 'dodge' ? player.anim.dodgeVec.clone() : getPlayerMoveVector(), computeImperfectAutoAim(), false, player.anim.state === 'dodge');
    } else {
      const fireDir = computeImperfectAutoAim();
      player.anim.triggerBasicAttack(fireDir, false);
      sendLocalAction('basic', { d: [fireDir.x, fireDir.y, fireDir.z], m: false });
    }
  }
  if (e.code === 'KeyK') {
    if (player.skillHits >= SKILL_HITS_REQUIRED && player.anim.canMove()) {
      player.skillHits = 0;
      const ace = getAce(player.rig.getAceId());
      player.anim.triggerSkill(null, false);
      sendLocalAction('skill', { d: null, m: false });
      showBanner(ace.skillName.toUpperCase(), ace.id === 'zero' ? '#ff1a35' : ace.primary, 1.7);
    } else {
      showBanner(`NEED ${SKILL_HITS_REQUIRED - player.skillHits} MORE HITS (${player.skillHits}/${SKILL_HITS_REQUIRED})`, '#8ea9c4', 0.9);
    }
  }
  if (e.code === 'KeyF') {
    if (dashHeld || player.anim.state === 'dodge') {
      performPlayerDashFly(player.anim.state === 'dodge' ? player.anim.dodgeVec.clone() : getPlayerMoveVector(), player.anim.state === 'dodge');
    } else {
      performPlayerFlyToggle();
    }
  }
  if (e.code === 'KeyL' || e.code === 'ShiftLeft') {
    if (atkHeld) {
      performPlayerDashAttack(getPlayerMoveVector(), computeImperfectAutoAim(), false, false);
    } else if (flyHeld) {
      performPlayerDashFly(getPlayerMoveVector(), false);
    } else {
      performPlayerDodge(getPlayerMoveVector());
    }
  }
});
window.addEventListener('keyup', (e) => {
  input.keys.delete(e.code);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Core Asset Readiness: pre-compile shaders, render initial frame, then smoothly fade out the 0-100% loading screen!
openMenu();
window.__skyLoader?.setProgress(90, 'Compiling 3D shaders…');
try {
  renderer.compile(scene, camera);
} catch {
  // Ignore compile fallback if WebGL context is busy
}
requestAnimationFrame(() => {
  window.__skyLoader?.setProgress(97, 'Finalizing arena…');
  requestAnimationFrame(() => {
    window.__skyLoader?.complete();
  });
});

// =========================================================================
// MAIN 60 FPS LOOP
// =========================================================================
const clock = new THREE.Clock();
const shakeVec = new THREE.Vector3();
let menuOrbitAngle = 0.65;

function animate() {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, clock.getDelta());

  stageProps.skyRing.rotation.z += rawDt * 0.06;
  stageProps.skyRing2.rotation.z -= rawDt * 0.04;

  // Animate damaged destructible obstacle rattle
  for (const obs of obstacles) {
    if (obs.destructible && !obs.destroyed && obs.shakeTimer > 0) {
      obs.shakeTimer = Math.max(0, obs.shakeTimer - rawDt);
      const amp = obs.shakeTimer * 0.6;
      obs.mesh.position.set(obs.x + (Math.random() - 0.5) * amp, 0, obs.z + (Math.random() - 0.5) * amp);
      if (obs.shakeTimer === 0) obs.mesh.position.set(obs.x, 0, obs.z);
    }
  }

  if (moveBannerTimer > 0) {
    moveBannerTimer -= rawDt;
    if (moveBannerTimer <= 0) ui.moveBanner.classList.remove('visible');
  }
  if (startBannerTimer > 0) {
    startBannerTimer -= rawDt;
    if (startBannerTimer <= 0) ui.startBanner.classList.add('hidden');
  }

  player.anim.setTargetPos(rival.rig.root.position);
  rival.anim.setTargetPos(player.rig.root.position);

  const simDt = rawDt * (vfx.hitStopTimer > 0 ? 0.08 : 1.0);

  if (gamePhase === 'fight' || gamePhase === 'test') {
    totalMatchTime += rawDt;
    tickFighterPassives(player, rawDt);
    tickFighterPassives(rival, rawDt);
    updatePlayerMovement(simDt);

    if (isOnlineFight()) {
      // Online 1v1: smoothly interpolate remote friend + stream 25 Hz state sync!
      applyRemoteRivalInterpolation(rawDt);
      mpSession.syncAccum += rawDt;
      if (mpSession.syncAccum >= MP_SYNC_INTERVAL) {
        mpSession.syncAccum -= MP_SYNC_INTERVAL;
        sendLocalStateSync();
      }
    } else if (gamePhase === 'fight' || testAiEnabled) {
      updateRivalAI(simDt);
    }

    if (gamePhase === 'test') {
      if (testRevivePlayer > 0) {
        testRevivePlayer -= rawDt;
        if (testRevivePlayer <= 0) {
          player.hp = player.maxHp;
          player.anim.triggerRevive();
        }
      }
      if (testReviveRival > 0) {
        testReviveRival -= rawDt;
        if (testReviveRival <= 0) {
          rival.hp = rival.maxHp;
          rival.anim.triggerRevive();
        }
      }
    }
    separateFighters();
    resolveObstacleCollisions(player);
    resolveObstacleCollisions(rival);
    updateAimIndicatorVisual();
  } else if (gamePhase === 'roundend') {
    roundEndTimer -= rawDt;
    if (roundEndTimer <= 0 && isAuthoritative()) {
      if (playerWins >= 2 || rivalWins >= 2) {
        sendAuthEvent('auth_match_end', { hostWins: playerWins, guestWins: rivalWins });
        showMatchResultScreen();
      } else {
        const nextRound = currentRound + 1;
        sendAuthEvent('auth_next_round', { roundIdx: nextRound });
        startRoundWithFiveSecondIntro(nextRound);
      }
    }
  }

  player.anim.update(simDt);
  rival.anim.update(simDt);
  checkRealtimeWeaponClash();
  vfx.update(rawDt);
  vfx.getShakeOffset(shakeVec);

  // Always refresh HUD AFTER animators & projectiles run so 0 LP updates simultaneously on KO!
  if (gamePhase === 'fight' || gamePhase === 'test' || gamePhase === 'roundend') {
    updateDuelHUD();
  }

  // Camera Handling
  if (gamePhase === 'menu') {
    menuOrbitAngle += rawDt * 0.22;
    camera.position.set(
      Math.sin(menuOrbitAngle) * 7.8,
      2.65,
      4.5 + Math.cos(menuOrbitAngle) * 7.8
    );
    camera.lookAt(0, 1.45, 3.8);
  } else if (gamePhase === 'intro') {
    introElapsed += rawDt;
    const rem = Math.max(0, 5.0 - introElapsed);
    const secCeil = Math.ceil(rem);
    if (secCeil < introLastSec && secCeil >= 1) {
      introLastSec = secCeil;
      ui.introCount.textContent = String(secCeil);
      sfx.playCountdownTick(false);
    }
    ui.introProgress.style.width = `${(rem / 5.0) * 100}%`;

    const isGuest = isOnlineFight() && duelNet.isGuest();
    const pSpawnZ = isGuest ? -16 : 16;
    const rSpawnZ = -pSpawnZ;

    if (introElapsed < 2.0) {
      const t = introElapsed / 2.0;
      const a = (isGuest ? Math.PI : 0) + 0.55 - t * 0.7;
      camera.position.set(Math.sin(a) * 4.6, 2.2 + t * 0.25, pSpawnZ + Math.cos(a) * 4.6);
      camera.lookAt(0, 1.4, pSpawnZ);
    } else if (introElapsed < 4.0) {
      const t = (introElapsed - 2.0) / 2.0;
      const a = (isGuest ? 0 : Math.PI) - 0.55 + t * 0.7;
      camera.position.set(Math.sin(a) * 4.6, 2.2 + t * 0.25, rSpawnZ + Math.cos(a) * 4.6);
      camera.lookAt(0, 1.4, rSpawnZ);
    } else {
      const t = (introElapsed - 4.0) / 1.0;
      const sideSign = isGuest ? -1 : 1;
      camera.position.set((18 - t * 4.5) * sideSign, 9.5 - t * 1.5, (22 + t * 2.5) * sideSign);
      camera.lookAt(0, 1.5, 0);
    }
    camera.position.add(shakeVec);

    if (introElapsed >= 5.0 && isAuthoritative()) {
      finishIntroWithStartSlam();
    }
  } else {
    const pPos = player.rig.root.position;
    const rPos = rival.rig.root.position;

    if (isActiveArena() && autoLockCam && !cam.dragging && !aimCtrl.manualMode) {
      const dx = rPos.x - pPos.x;
      const dz = rPos.z - pPos.z;
      const desiredYaw = Math.atan2(-dx, -dz);
      let diff = desiredYaw - cam.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      cam.yaw += diff * Math.min(1, rawDt * 2.4);
    }

    const focusPos = (gamePhase === 'roundend' || gamePhase === 'gameover')
      ? (lastRoundWinner === 'player' ? rPos : pPos)
      : new THREE.Vector3().lerpVectors(pPos, rPos, 0.16);

    // Follow player's high flight smoothly!
    const desiredLook = new THREE.Vector3(focusPos.x, focusPos.y + 1.65, focusPos.z);
    cam.lookAt.lerp(desiredLook, Math.min(1, rawDt * 9));

    const dist = (gamePhase === 'roundend' || gamePhase === 'gameover') ? 7.8 : cam.dist;
    const cx = cam.lookAt.x + Math.sin(cam.yaw) * Math.cos(cam.pitch) * dist;
    const cy = Math.max(1.5, cam.lookAt.y + Math.sin(cam.pitch) * dist);
    const cz = cam.lookAt.z + Math.cos(cam.yaw) * Math.cos(cam.pitch) * dist;
    camera.position.set(cx + shakeVec.x, cy + shakeVec.y, cz + shakeVec.z);
    camera.lookAt(cam.lookAt);
  }

  // Smoothly fade any obstacles/walls blocking the TPS view down to 20% opacity!
  updateCameraOcclusion(rawDt);

  renderer.render(scene, camera);
}

animate();
