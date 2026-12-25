// The 5 Link Monsters: Sky Striker Aces — Kagari, Shizuku, Hayate, Kaina, =Zero

export const MAX_LP = 3000; // Baseline LP reference (each Ace now has archetype-balanced maxLp!)
export const SKILL_HITS_REQUIRED = 8; // Must land 8 damaging hits to unlock skill

export const ACE_ORDER = ['kagari', 'shizuku', 'hayate', 'kaina', 'zero'];

export const ACES = {
  kagari: {
    id: 'kagari',
    name: 'KAGARI',
    fullName: 'Sky Striker Ace - Kagari',
    attr: 'FIRE',
    link: 'LINK-1',
    role: 'Fire Diver · 2950 LP · 1.0s Charge (-80% DMG)',
    passiveName: 'Ignition Ramp',
    passiveDesc: '+3% ATK every 30s (Max +10%)',
    maxLp: 2950,
    speedMult: 1.0,
    primary: '#ff6218',
    secondary: '#ffbb24',
    glow: '#ff881a',
    accent: '#fff2cc',
    bladeColor: '#ff731c',
    bladeCore: '#fff6d6',
    jetFlameColor: '#ff7a18', // Orange
    jetCoreColor: '#ffd480',
    suitColor: '#1d1820',
    hairColor: '#f2d07a',
    basicName: 'Blazing 3-Hit Katana Combo',
    skillName: 'Afterburners! · 1.0s Charge (-80% DMG) & 3D Flame Dive',
    basicDmg: [70, 74, 114],  // Playtest-verified 5x5 balance
    skillDmg: [690],
    comboDur: [0.56, 0.59, 0.75],
    skillDur: 1.68,           // 1.0s charge (-80% DMG) + 0.68s blazing phoenix dive
    basicRange: 6.4,
    skillRange: 16.8
  },
  shizuku: {
    id: 'shizuku',
    name: 'SHIZUKU',
    fullName: 'Sky Striker Ace - Shizuku',
    attr: 'WATER',
    link: 'LINK-1',
    role: 'Aegis Artillery · 3100 LP · Fast Railgun & Crystal Shield',
    passiveName: 'Aqua Barrier',
    passiveDesc: '-30% DMG on 1st hit (30s CD · Crystal Hex Shield)',
    maxLp: 3100,
    speedMult: 1.0,
    primary: '#2d7db8',   // Steel-cerulean blue armor
    secondary: '#e5b84b', // Rich gold trim accents
    glow: '#38e8ff',      // Bright cyan-blue hex cores
    accent: '#e6fbff',
    bladeColor: '#38e8ff',
    bladeCore: '#eefcff',
    jetFlameColor: '#5cd6ff', // Light blue
    jetCoreColor: '#dff7ff',
    suitColor: '#192231',
    hairColor: '#f4e0a4',
    basicName: 'Railgun & Aegis Palm 3-Hit',
    skillName: 'X-002 Aegis Fortress · 3 Aimable 3D Hex Beams',
    basicDmg: [92, 82, 128],   // Playtest-verified 5x5 balance
    skillDmg: [215, 240, 345], // 800 LP across 3 beams
    // +25% faster activation speed on main attacks (charge 0.50s -> 0.40s)!
    railgunCharge: 0.40,
    railgunSpeed: [19.4, 18.1],   // +25% faster projectiles (was 15.5 / 14.5)
    railgunBlast: [2.48, 3.30],   // +50% larger explosion radius (was 1.65 / 2.20)
    comboDur: [0.85, 0.52, 1.04], // +25% faster activation (was 1.06 / 0.64 / 1.30)
    skillDur: 3.40,
    basicRange: 20.5,
    skillRange: 20.5
  },
  hayate: {
    id: 'hayate',
    name: 'HAYATE',
    fullName: 'Sky Striker Ace - Hayate',
    attr: 'WIND',
    link: 'LINK-1',
    role: 'Wind Assassin · 2900 LP · +15% Speed & Vector Blast',
    passiveName: 'Tailwind Stride',
    passiveDesc: '+15% faster speed (Run, Fly, Dodge)',
    maxLp: 2900,
    speedMult: 1.15,
    primary: '#16d97a',
    secondary: '#a8ff3e',
    glow: '#2eff9b',
    accent: '#ecfff5',
    bladeColor: '#18e580',
    bladeCore: '#e8fff2',
    jetFlameColor: '#66ff99', // Light green
    jetCoreColor: '#dcffe8',
    suitColor: '#132222',
    hairColor: '#f2d07a',
    basicName: 'Twin Gale Blade Flurry',
    skillName: 'Vector Blast · 3D Mega Cannon (3 Shots)',
    basicDmg: [70, 74, 115],   // Playtest-verified 5x5 balance
    skillDmg: [235, 265, 345], // 845 LP across 3 Vector Blast waves
    comboDur: [0.46, 0.51, 0.64],
    skillDur: 3.25,
    basicRange: 6.5,
    skillRange: 19.0,
    visualSkillRange: 19.0
  },
  kaina: {
    id: 'kaina',
    name: 'KAINA',
    fullName: 'Sky Striker Ace - Kaina',
    attr: 'EARTH',
    link: 'LINK-1',
    role: 'Earth Tank · 3450 LP · Wide Slam + 3.5s Chains',
    passiveName: 'Aegis Repair',
    passiveDesc: 'Heal 10% Max LP over 20s',
    maxLp: 3450,
    speedMult: 1.0,
    primary: '#f5a616',
    secondary: '#ffe055',
    glow: '#ffbb22',
    accent: '#fff9e0',
    bladeColor: '#ffbb22',
    bladeCore: '#fff9e0',
    jetFlameColor: '#ffec66', // Light yellow
    jetCoreColor: '#fffbd4',
    suitColor: '#1c1d24',
    hairColor: '#f4e4b8',
    basicName: 'Quad Mecha-Arm 3-Hit Impact',
    skillName: 'Seismic Bastion · Wide Quad-Arm 3.5s Lockdown',
    basicDmg: [80, 88, 130], // Playtest-verified 5x5 balance
    skillDmg: [580],         // Wide AoE slam + 3.5s chain stun for follow-up!
    skillRadius: 5.6,        // Enlarged seismic cage/shockwave hit radius!
    chainStunDur: 3.5,       // Increased from 2.5s to 3.5s!
    comboDur: [0.64, 0.67, 0.91],
    skillDur: 2.65,
    basicRange: 6.8,
    skillRange: 13.0
  },
  zero: {
    id: 'zero',
    name: '=ZERO',
    fullName: 'Sky Striker Ace = Zero',
    attr: 'LIGHT',
    link: 'LINK-2',
    role: 'Glass Carry · 2600 LP · Invuln Raye & Roze Split',
    passiveName: 'Zero Overdrive',
    passiveDesc: '+30% ATK when LP ≤ 25%',
    maxLp: 2600,
    speedMult: 1.0,
    primary: '#f3f6fb',
    secondary: '#1c212b',
    glow: '#ffffff',
    accent: '#ffffff',
    bladeColor: '#ff1a35',
    bladeCore: '#ff7082',
    jetFlameColor: '#eef5ff', // Light white
    jetCoreColor: '#ffffff',
    suitColor: '#11141b',
    hairColor: '#f4e6be',
    basicName: 'Crimson Blade & Funnel Combo',
    skillName: 'Zero Split · 3D Hex Divide & Air Merge',
    basicDmg: [64, 70, 106],   // Playtest-verified 5x5 balance
    skillDmg: [215, 215, 370], // 800 LP across Raye/Roze/Dual while invulnerable
    comboDur: [0.54, 0.59, 0.75],
    skillDur: 3.55,
    basicRange: 7.4,
    skillRange: 16.0
  }
};

export function getAce(id) {
  return ACES[id] || ACES.kagari;
}

export const SWORD_ACES = new Set(['kagari', 'hayate', 'zero']);
export function isSwordAce(id) {
  return SWORD_ACES.has(id);
}

// 3D multi-zone sword fan telegraph & hitbox spread (Center = 100% DMG, Flanking Left/Right Wedges = 50% DMG).
// Restricted strictly to sword-wielding characters (Kagari, Hayate, =Zero) for basic & dash-attack swings!
export function getAttackZoneSpec(aceId, type = 'basic') {
  const ace = getAce(aceId);
  const deg = Math.PI / 180;
  if (type === 'basic' && isSwordAce(ace.id)) {
    if (ace.id === 'hayate') {
      return { multiZone: true, shape: 'sword_fan', range: ace.basicRange, centerHalf: 13 * deg, outerHalf: 44 * deg, slabH: 0.44 };
    }
    if (ace.id === 'zero') {
      return { multiZone: true, shape: 'sword_fan', range: ace.basicRange, centerHalf: 12 * deg, outerHalf: 40 * deg, slabH: 0.44 };
    }
    // Kagari: Matches annotated 3D sword fan diagram (narrow bright center beam + clean flanking angled 3D wedges)
    return { multiZone: true, shape: 'sword_fan', range: ace.basicRange, centerHalf: 12 * deg, outerHalf: 42 * deg, slabH: 0.46 };
  }
  // Non-sword Aces (Shizuku, Kaina) & Skills use single clean directional 3D aim beam
  return {
    multiZone: false,
    shape: 'single_beam',
    range: type === 'skill' ? ace.skillRange : ace.basicRange,
    centerHalf: 14 * deg,
    outerHalf: 14 * deg,
    slabH: 0.4
  };
}
