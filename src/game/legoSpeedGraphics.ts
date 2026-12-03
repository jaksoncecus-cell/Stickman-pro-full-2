/**
 * Full-body LEGO Man Speed (LEGO Universe S2 Speedforce Master) renderer,
 * bespoke 10-hit Speed-Brick Symphony combo specs, Far M1 volt brick bolts,
 * afterimages, and 4 completely unique LEGO+Speedforce Ultimates VFX:
 *   1. Hyper-Rail Brick Accelerator (Monorail Track + Boost Gates + Turbo Locomotive)
 *   2. Stud-Builder Clone Dome (6 Color-Coded Speed-Builder Clones + Geodesic Brick Cage)
 *   3. Chrono-Brick Mech Overdrive (Assembled ABS Exosuit + Twin Piston Pile-Drivers)
 *   4. Omega Stud Singularity Monolith (Orbital Brick Halos + Giant Monolith Crush)
 */

import { createLegoBrickBurst, LegoBrickParticle, stepLegoBrickParticles } from './legoManGraphics';

export const LEGOSPEED_SCALE = 1.16;
export const LEGOSPEED_MAX_HP = 1320;
export const LEGOSPEED_COMBO_MAX_HITS = 10;
export const LEGOSPEED_COMBO_WINDOW_FRAMES = 74;
export const LEGOSPEED_FAR_M1_COOLDOWN_FRAMES = 62;

export type LegoSpeedPunchState =
  | 'punch_1'
  | 'punch_2'
  | 'punch_3'
  | 'punch_4'
  | 'punch_5'
  | 'punch_6'
  | 'punch_7'
  | 'punch_8'
  | 'punch_9'
  | 'punch_10';

export type LegoSpeedDamageType =
  | 'legospeed_hit_1'
  | 'legospeed_hit_2'
  | 'legospeed_hit_3'
  | 'legospeed_hit_4'
  | 'legospeed_hit_5'
  | 'legospeed_hit_6'
  | 'legospeed_hit_7'
  | 'legospeed_hit_8'
  | 'legospeed_hit_9'
  | 'legospeed_hit_10';

export interface LegoSpeedComboStepSpec {
  step: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  name: string;
  stateName: LegoSpeedPunchState;
  hitDelayMs: number;
  durationMs: number;
  rangePx: number;
  lungeVelX: number;
  damageType: LegoSpeedDamageType;
  hitStopFrames: number;
  screenShake: number;
  accentColor: string;
}

export const LEGOSPEED_COMBO_STEPS: readonly LegoSpeedComboStepSpec[] = [
  {
    step: 1,
    name: 'SNAP-STUD FLICK',
    stateName: 'punch_1',
    hitDelayMs: 38,
    durationMs: 115,
    rangePx: 160,
    lungeVelX: 8.5,
    damageType: 'legospeed_hit_1',
    hitStopFrames: 1,
    screenShake: 5,
    accentColor: '#F5CD2F',
  },
  {
    step: 2,
    name: 'REVERSE C-CLAW CHOP',
    stateName: 'punch_2',
    hitDelayMs: 42,
    durationMs: 120,
    rangePx: 164,
    lungeVelX: 9.0,
    damageType: 'legospeed_hit_2',
    hitStopFrames: 1,
    screenShake: 6,
    accentColor: '#D01012',
  },
  {
    step: 3,
    name: 'BRICK-SKATE LOW SWEEP',
    stateName: 'punch_3',
    hitDelayMs: 46,
    durationMs: 128,
    rangePx: 168,
    lungeVelX: 9.5,
    damageType: 'legospeed_hit_3',
    hitStopFrames: 2,
    screenShake: 8,
    accentColor: '#38BDF8',
  },
  {
    step: 4,
    name: 'TWIN-STUD PISTON ELBOW',
    stateName: 'punch_4',
    hitDelayMs: 48,
    durationMs: 134,
    rangePx: 170,
    lungeVelX: 10.0,
    damageType: 'legospeed_hit_4',
    hitStopFrames: 2,
    screenShake: 9,
    accentColor: '#F5CD2F',
  },
  {
    step: 5,
    name: 'AXLE WHEEL ROUNDHOUSE',
    stateName: 'punch_5',
    hitDelayMs: 52,
    durationMs: 142,
    rangePx: 176,
    lungeVelX: 10.5,
    damageType: 'legospeed_hit_5',
    hitStopFrames: 3,
    screenShake: 11,
    accentColor: '#f97316',
  },
  {
    step: 6,
    name: 'BASEPLATE PALM THRUST',
    stateName: 'punch_6',
    hitDelayMs: 54,
    durationMs: 146,
    rangePx: 178,
    lungeVelX: 11.0,
    damageType: 'legospeed_hit_6',
    hitStopFrames: 3,
    screenShake: 12,
    accentColor: '#22d3ee',
  },
  {
    step: 7,
    name: 'MICRO-BLINK STUD KNEE',
    stateName: 'punch_7',
    hitDelayMs: 58,
    durationMs: 154,
    rangePx: 182,
    lungeVelX: 11.5,
    damageType: 'legospeed_hit_7',
    hitStopFrames: 3,
    screenShake: 14,
    accentColor: '#F5CD2F',
  },
  {
    step: 8,
    name: 'BRICK-SEPARATOR SCISSOR',
    stateName: 'punch_8',
    hitDelayMs: 62,
    durationMs: 166,
    rangePx: 188,
    lungeVelX: 12.2,
    damageType: 'legospeed_hit_8',
    hitStopFrames: 4,
    screenShake: 16,
    accentColor: '#fb923c',
  },
  {
    step: 9,
    name: 'ORBITAL SNAP HELIX KICK',
    stateName: 'punch_9',
    hitDelayMs: 68,
    durationMs: 182,
    rangePx: 194,
    lungeVelX: 13.0,
    damageType: 'legospeed_hit_9',
    hitStopFrames: 5,
    screenShake: 19,
    accentColor: '#38BDF8',
  },
  {
    step: 10,
    name: 'MASTER-CLUTCH OVERDRIVE',
    stateName: 'punch_10',
    hitDelayMs: 84,
    durationMs: 228,
    rangePx: 206,
    lungeVelX: 15.0,
    damageType: 'legospeed_hit_10',
    hitStopFrames: 7,
    screenShake: 28,
    accentColor: '#D01012',
  },
];

export const LEGOSPEED_UPPERCUT_SPEC = {
  name: 'RISING SPEED-BOLT UPPERCUT',
  hitDelayMs: 74,
  durationMs: 215,
  rangePx: 174,
  damageType: 'legospeed_uppercut' as const,
  hitStopFrames: 5,
  screenShake: 18,
};

export function getLegoSpeedComboStepSpec(comboIndex: number): LegoSpeedComboStepSpec {
  const clamped = Math.max(1, Math.min(LEGOSPEED_COMBO_MAX_HITS, Math.floor(comboIndex))) - 1;
  return LEGOSPEED_COMBO_STEPS[clamped];
}

// ============================================================================
// World VFX Structures (10-hit Slashes + 4 Unique LEGO-Speedforce Ultimates)
// ============================================================================

export interface LegoSpeedAfterimage {
  x: number;
  y: number;
  dir: number;
  life: number;
  maxLife: number;
  tint: string;
  lean: number;
}

export interface LegoSpeedBrickBolt {
  x: number;
  y: number;
  vx: number;
  vy: number;
  dir: number;
  rot: number;
  life: number;
  maxLife: number;
  color: string;
  hitDealt: boolean;
}

export interface LegoSpeedSlashArc {
  x: number;
  y: number;
  dir: number;
  radius: number;
  startAngle: number;
  endAngle: number;
  life: number;
  maxLife: number;
  color: string;
  secondaryColor: string;
  lineWidth: number;
  withStuds?: boolean;
}

/** Ult 1: Elevated LEGO Monorail Track + Neon Boost Gates + Turbo Brick Locomotive */
export interface LegoSpeedRailTrack {
  startX: number;
  endX: number;
  groundY: number;
  railY: number;
  dir: number;
  life: number;
  maxLife: number;
  frame: number;
  trainProgress: number; // 0 -> 1.15
  gateCount: number;
}

/** Ult 2: 6 Color-Coded Speed-Builder Minifig Clones + Geodesic LEGO Brick Dome Cage */
export interface LegoSpeedBrickDome {
  centerX: number;
  groundY: number;
  radius: number;
  life: number;
  maxLife: number;
  frame: number;
  activeCloneIdx: number;
  imploding: boolean;
}

/** Ult 3: Chrono-Brick Mech Overdrive Drill Cones & Floor Baseplate Shards */
export interface LegoSpeedMechBurst {
  x: number;
  y: number;
  dir: number;
  life: number;
  maxLife: number;
  frame: number;
  kind: 'drill' | 'piston_slam';
  radius: number;
}

/** Ult 4: Omega Stud Singularity Orbital Brick Halos + Towering Monolith */
export interface LegoSpeedMonolith {
  centerX: number;
  groundY: number;
  monolithY: number;
  targetY: number;
  life: number;
  maxLife: number;
  frame: number;
  phase: 'orbit' | 'drop' | 'detonate';
  spinAngle: number;
}

export interface LegoSpeedImpactRing {
  x: number;
  y: number;
  dir: number;
  life: number;
  maxLife: number;
  radius: number;
  color: string;
}

export interface LegoSpeedVfxState {
  afterimages: LegoSpeedAfterimage[];
  bolts: LegoSpeedBrickBolt[];
  slashes: LegoSpeedSlashArc[];
  rails: LegoSpeedRailTrack[];
  domes: LegoSpeedBrickDome[];
  mechBursts: LegoSpeedMechBurst[];
  monoliths: LegoSpeedMonolith[];
  impacts: LegoSpeedImpactRing[];
  bricks: LegoBrickParticle[];
}

export function createLegoSpeedVfxState(): LegoSpeedVfxState {
  return {
    afterimages: [],
    bolts: [],
    slashes: [],
    rails: [],
    domes: [],
    mechBursts: [],
    monoliths: [],
    impacts: [],
    bricks: [],
  };
}

export function resetLegoSpeedVfxState(vfx: LegoSpeedVfxState): void {
  vfx.afterimages.length = 0;
  vfx.bolts.length = 0;
  vfx.slashes.length = 0;
  vfx.rails.length = 0;
  vfx.domes.length = 0;
  vfx.mechBursts.length = 0;
  vfx.monoliths.length = 0;
  vfx.impacts.length = 0;
  vfx.bricks.length = 0;
}

export function stepLegoSpeedVfx(
  vfx: LegoSpeedVfxState,
  ts: number,
  floorY: number,
  arenaWidth: number
): void {
  for (let i = vfx.afterimages.length - 1; i >= 0; i--) {
    vfx.afterimages[i].life -= ts;
    if (vfx.afterimages[i].life <= 0) vfx.afterimages.splice(i, 1);
  }
  for (let i = vfx.bolts.length - 1; i >= 0; i--) {
    const b = vfx.bolts[i];
    b.x += b.vx * ts;
    b.y += b.vy * ts;
    b.rot += 0.36 * ts * b.dir;
    b.life -= ts;
    if (b.life <= 0 || b.x < -80 || b.x > arenaWidth + 80) {
      vfx.bolts.splice(i, 1);
    }
  }
  for (let i = vfx.slashes.length - 1; i >= 0; i--) {
    vfx.slashes[i].life -= ts;
    if (vfx.slashes[i].life <= 0) vfx.slashes.splice(i, 1);
  }
  for (let i = vfx.rails.length - 1; i >= 0; i--) {
    const r = vfx.rails[i];
    r.life -= ts;
    r.frame += ts;
    r.trainProgress = Math.min(1.12, r.trainProgress + 0.024 * ts);
    if (r.life <= 0) vfx.rails.splice(i, 1);
  }
  for (let i = vfx.domes.length - 1; i >= 0; i--) {
    const d = vfx.domes[i];
    d.life -= ts;
    d.frame += ts;
    if (d.life <= 0) vfx.domes.splice(i, 1);
  }
  for (let i = vfx.mechBursts.length - 1; i >= 0; i--) {
    const m = vfx.mechBursts[i];
    m.life -= ts;
    m.frame += ts;
    if (m.life <= 0) vfx.mechBursts.splice(i, 1);
  }
  for (let i = vfx.monoliths.length - 1; i >= 0; i--) {
    const m = vfx.monoliths[i];
    m.life -= ts;
    m.frame += ts;
    m.spinAngle += 0.16 * ts;
    if (m.phase === 'drop') {
      m.monolithY += (m.targetY - m.monolithY) * Math.min(1, 0.24 * ts);
    }
    if (m.life <= 0) vfx.monoliths.splice(i, 1);
  }
  for (let i = vfx.impacts.length - 1; i >= 0; i--) {
    vfx.impacts[i].life -= ts;
    if (vfx.impacts[i].life <= 0) vfx.impacts.splice(i, 1);
  }
  vfx.bricks = stepLegoBrickParticles(vfx.bricks, ts, floorY);
}

function drawJaggedLightningBolt(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  segments: number,
  jitter: number,
  seed: number,
  color: string,
  lineWidth: number
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const wave = Math.sin(seed * 1.7 + i * 3.1) * jitter;
    ctx.lineTo(x1 + dx * t + nx * wave, y1 + dy * t + ny * wave);
  }
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawStuddedBrick(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  fill: string,
  studFill = '#F5CD2F',
  studs = 2
) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.6;
  ctx.fillRect(cx - w * 0.5, cy - h * 0.5, w, h);
  ctx.strokeRect(cx - w * 0.5, cy - h * 0.5, w, h);
  ctx.fillStyle = studFill;
  const sw = Math.max(4, w * 0.28);
  const sh = Math.max(3, h * 0.34);
  if (studs >= 2) {
    ctx.fillRect(cx - w * 0.34, cy - h * 0.5 - sh, sw, sh);
    ctx.strokeRect(cx - w * 0.34, cy - h * 0.5 - sh, sw, sh);
    ctx.fillRect(cx + w * 0.06, cy - h * 0.5 - sh, sw, sh);
    ctx.strokeRect(cx + w * 0.06, cy - h * 0.5 - sh, sw, sh);
  } else {
    ctx.fillRect(cx - sw * 0.5, cy - h * 0.5 - sh, sw, sh);
    ctx.strokeRect(cx - sw * 0.5, cy - h * 0.5 - sh, sw, sh);
  }
}

export function drawLegoSpeedWorldVfx(
  ctx: CanvasRenderingContext2D,
  vfx: LegoSpeedVfxState,
  animFrame: number,
  isLowQuality = false
): void {
  // 1. Scarlet & Gold LEGO Speed Ghost Afterimages
  for (const img of vfx.afterimages) {
    const ratio = Math.max(0, img.life / img.maxLife);
    if (ratio <= 0) continue;
    ctx.save();
    ctx.globalAlpha = ratio * 0.42;
    ctx.translate(img.x, img.y);
    ctx.scale(img.dir, LEGOSPEED_SCALE);
    ctx.rotate(img.lean);

    ctx.fillStyle = img.tint;
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-14, -44, 28, 42, 3);
    ctx.roundRect(-18, -92, 36, 44, 4);
    ctx.roundRect(-13, -128, 26, 28, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(-7, -135, 14, 7);
    ctx.beginPath();
    ctx.moveTo(-12, -114);
    ctx.lineTo(-27, -126);
    ctx.lineTo(-16, -108);
    ctx.closePath();
    ctx.fill();

    if (!isLowQuality) {
      drawJaggedLightningBolt(ctx, -38, -82, 12, -74, 4, 8, animFrame + img.x, '#facc15', 2.2);
    }
    ctx.restore();
  }

  // 2. Far M1 Flying Volt-Charged LEGO Brick Bolts
  for (const bolt of vfx.bolts) {
    ctx.save();
    ctx.translate(bolt.x, bolt.y);
    ctx.rotate(bolt.rot);

    if (!isLowQuality) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    drawStuddedBrick(ctx, 0, 0, 28, 16, bolt.color, '#facc15', 2);
    drawJaggedLightningBolt(ctx, -26 * bolt.dir, -2, 18 * bolt.dir, 2, 4, 7, animFrame + bolt.x, '#fef08a', 2.4);
    ctx.restore();
  }

  // 3. 10-Hit M1 & Dome Clone Speed-Brick Crescent Arcs
  for (const s of vfx.slashes) {
    const ratio = Math.max(0, s.life / s.maxLife);
    ctx.save();
    ctx.globalAlpha = Math.min(1, ratio * 1.15);
    ctx.translate(s.x, s.y);
    ctx.scale(s.dir, 1);

    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.lineWidth * ratio;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, s.radius, s.startAngle, s.endAngle);
    ctx.stroke();

    ctx.strokeStyle = s.secondaryColor;
    ctx.lineWidth = Math.max(2, s.lineWidth * 0.45 * ratio);
    ctx.beginPath();
    ctx.arc(0, 0, s.radius * 0.88, s.startAngle + 0.08, s.endAngle - 0.08);
    ctx.stroke();

    if (s.withStuds && !isLowQuality) {
      for (let k = 0; k < 3; k++) {
        const ang = s.startAngle + ((s.endAngle - s.startAngle) * (k + 0.5)) / 3;
        const sx = Math.cos(ang) * s.radius;
        const sy = Math.sin(ang) * s.radius;
        ctx.fillStyle = '#F5CD2F';
        ctx.strokeStyle = '#09111F';
        ctx.lineWidth = 1.2;
        ctx.fillRect(sx - 5, sy - 5, 10, 10);
        ctx.strokeRect(sx - 5, sy - 5, 10, 10);
      }
    }
    ctx.restore();
  }

  // 4. ULT 1: Hyper-Rail Brick Accelerator (Elevated Monorail + Boost Gates + Turbo Locomotive)
  for (const rail of vfx.rails) {
    const ratio = Math.max(0, rail.life / rail.maxLife);
    ctx.save();
    ctx.globalAlpha = Math.min(1, ratio * 1.35);

    const span = rail.endX - rail.startX;
    // Glowing support pylons made of stacked 2x2 bricks
    const pylonCount = 5;
    for (let p = 0; p < pylonCount; p++) {
      const px = rail.startX + (span * p) / (pylonCount - 1);
      const pylonH = rail.groundY - rail.railY;
      ctx.fillStyle = p % 2 === 0 ? '#1e293b' : '#334155';
      ctx.strokeStyle = '#09111F';
      ctx.lineWidth = 1.8;
      ctx.fillRect(px - 6, rail.railY + 8, 12, Math.max(12, pylonH - 8));
      ctx.strokeRect(px - 6, rail.railY + 8, 12, Math.max(12, pylonH - 8));
      // Warning yellow stud collar
      ctx.fillStyle = '#F5CD2F';
      ctx.fillRect(px - 8, rail.railY + 4, 16, 6);
    }

    // Twin laser monorail beams
    ctx.strokeStyle = '#09111F';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(rail.startX, rail.railY);
    ctx.lineTo(rail.endX, rail.railY);
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(rail.startX, rail.railY - 2);
    ctx.lineTo(rail.endX, rail.railY - 2);
    ctx.stroke();

    ctx.strokeStyle = '#F5CD2F';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(rail.startX, rail.railY + 3);
    ctx.lineTo(rail.endX, rail.railY + 3);
    ctx.stroke();

    // Interlocking LEGO sleeper studs along the track
    const tieCount = isLowQuality ? 9 : 16;
    for (let t = 0; t <= tieCount; t++) {
      const tx = rail.startX + (span * t) / tieCount;
      ctx.fillStyle = t % 2 === 0 ? '#D01012' : '#F5CD2F';
      ctx.fillRect(tx - 4, rail.railY - 10, 8, 5);
    }

    // Glowing Speedforce Boost Gates
    for (let g = 1; g <= rail.gateCount; g++) {
      const gx = rail.startX + (span * g) / (rail.gateCount + 1);
      const pulse = 1 + Math.sin(rail.frame * 0.4 + g) * 0.1;
      ctx.save();
      ctx.translate(gx, rail.railY - 38);
      ctx.scale(pulse, pulse);
      ctx.strokeStyle = '#F5CD2F';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 48, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 9, 40, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Turbo LEGO Speed Locomotive tearing down the rail!
    if (rail.trainProgress <= 1.08) {
      const tx = rail.startX + span * rail.trainProgress;
      const ty = rail.railY - 26;
      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(rail.dir, 1);

      // Speed exhaust flame behind locomotive
      ctx.fillStyle = 'rgba(250, 204, 21, 0.72)';
      ctx.beginPath();
      ctx.moveTo(-42, -16);
      ctx.lineTo(-96 - (animFrame % 3) * 14, 0);
      ctx.lineTo(-42, 16);
      ctx.closePath();
      ctx.fill();

      // Main Scarlet & Gold LEGO Train Engine Body
      drawStuddedBrick(ctx, -10, 2, 58, 30, '#D01012', '#F5CD2F', 2);
      // Aerodynamic Yellow Nose Wedge
      ctx.fillStyle = '#F5CD2F';
      ctx.strokeStyle = '#09111F';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(19, -13);
      ctx.lineTo(44, 6);
      ctx.lineTo(44, 17);
      ctx.lineTo(19, 17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing Cyan Cab Windshield + Twin Lightning Wings
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(4, -9, 14, 10);
      ctx.strokeRect(4, -9, 14, 10);
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(41, 10, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Rail wheels sparking
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-20, 19, 7, 0, Math.PI * 2);
      ctx.arc(4, 19, 7, 0, Math.PI * 2);
      ctx.arc(26, 19, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    ctx.restore();
  }

  // 5. ULT 2: Stud-Builder Clone Dome (6 Color-Coded Clones + Geodesic LEGO Cage)
  const cloneColors = ['#D01012', '#F5CD2F', '#38BDF8', '#16A34A', '#2563EB', '#F97316'];
  for (const dome of vfx.domes) {
    const ratio = Math.max(0, dome.life / dome.maxLife);
    ctx.save();
    ctx.globalAlpha = Math.min(1, ratio * 1.25);

    const curR = dome.imploding ? dome.radius * (0.35 + ratio * 0.75) : dome.radius;
    // Translucent dome energy fill
    const grad = ctx.createRadialGradient(
      dome.centerX,
      dome.groundY - curR * 0.4,
      10,
      dome.centerX,
      dome.groundY - curR * 0.25,
      curR
    );
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
    grad.addColorStop(0.75, 'rgba(245, 205, 47, 0.16)');
    grad.addColorStop(1, 'rgba(208, 16, 18, 0.36)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(dome.centerX, dome.groundY, curR, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill();

    // Geodesic Arched LEGO Brick Ribs
    const brickNodes = isLowQuality ? 7 : 11;
    for (let i = 0; i <= brickNodes; i++) {
      const ang = Math.PI + (Math.PI * i) / brickNodes;
      const bx = dome.centerX + Math.cos(ang) * curR;
      const by = dome.groundY + Math.sin(ang) * curR;
      const c = cloneColors[i % cloneColors.length];
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(ang + Math.PI * 0.5);
      drawStuddedBrick(ctx, 0, 0, 22, 11, c, '#FEF08A', 2);
      ctx.restore();
    }

    // 6 Color-Coded LEGO Speed-Builder Clones orbiting dome perimeter!
    for (let c = 0; c < 6; c++) {
      const angle = Math.PI + ((c + 0.5) / 6) * Math.PI + Math.sin(dome.frame * 0.2 + c) * 0.08;
      const distR = c === dome.activeCloneIdx ? curR * 0.42 : curR * 1.06;
      const cx = dome.centerX + Math.cos(angle) * distR;
      const cy = dome.groundY + Math.sin(angle) * distR;
      const clr = cloneColors[c];

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(cx < dome.centerX ? 1 : -1, 1);
      // Mini LEGO Speed Builder silhouette
      ctx.fillStyle = clr;
      ctx.strokeStyle = '#09111F';
      ctx.lineWidth = 1.6;
      ctx.fillRect(-9, -30, 18, 18);
      ctx.strokeRect(-9, -30, 18, 18);
      ctx.fillStyle = '#F5CD2F';
      ctx.fillRect(-7, -44, 14, 14);
      ctx.strokeRect(-7, -44, 14, 14);
      ctx.fillStyle = clr;
      ctx.fillRect(-7.5, -45, 15, 8);
      ctx.fillRect(-4, -49, 8, 4);
      if (c === dome.activeCloneIdx) {
        drawJaggedLightningBolt(ctx, -20, -20, 26, -18, 4, 8, dome.frame, '#FEF08A', 2.6);
      }
      ctx.restore();
    }

    ctx.restore();
  }

  // 6. ULT 3: Chrono-Brick Mech Overdrive Drill Cones & Floor Baseplate Shards
  for (const m of vfx.mechBursts) {
    const ratio = Math.max(0, m.life / m.maxLife);
    ctx.save();
    ctx.globalAlpha = Math.min(1, ratio * 1.3);
    ctx.translate(m.x, m.y);
    ctx.scale(m.dir, 1);

    if (m.kind === 'drill') {
      // Twin spinning mechanical piston shock-cones
      for (let r = 0; r < 3; r++) {
        const dist = 16 + r * 22 + (1 - ratio) * 26;
        const rad = Math.max(8, (32 - r * 7) * ratio);
        ctx.strokeStyle = r % 2 === 0 ? '#F5CD2F' : '#D01012';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(dist, 0, rad * 0.45, rad, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawJaggedLightningBolt(ctx, 0, -8, 72, 4, 5, 9, m.frame, '#38BDF8', 2.8);
    } else {
      // Orbital Mech Pile-Driver Cracked Baseplate Plates shooting outward!
      const prog = 1 - ratio;
      const curR = m.radius * (0.3 + prog * 0.9);
      ctx.strokeStyle = '#D01012';
      ctx.lineWidth = 10 * ratio;
      ctx.beginPath();
      ctx.ellipse(0, 0, curR, curR * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#F5CD2F';
      ctx.lineWidth = 5 * ratio;
      ctx.beginPath();
      ctx.ellipse(0, 0, curR * 0.72, curR * 0.2, 0, 0, Math.PI * 2);
      ctx.stroke();

      for (let k = -2; k <= 2; k++) {
        const px = k * 34 * (0.6 + prog);
        const py = -Math.abs(k) * 8 - prog * 28;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(k * 0.32);
        drawStuddedBrick(ctx, 0, 0, 26, 12, k % 2 === 0 ? '#D01012' : '#334155', '#F5CD2F', 2);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // 7. ULT 4: Omega Stud Singularity Monolith (Orbital Brick Rings + Giant Monolith)
  for (const mono of vfx.monoliths) {
    const ratio = Math.max(0, mono.life / mono.maxLife);
    ctx.save();
    ctx.globalAlpha = Math.min(1, ratio * 1.4);

    // Master-Builder blueprint beacon column
    const colGrad = ctx.createLinearGradient(mono.centerX - 110, 0, mono.centerX + 110, 0);
    colGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    colGrad.addColorStop(0.5, mono.phase === 'detonate' ? 'rgba(245, 205, 47, 0.36)' : 'rgba(56, 189, 248, 0.22)');
    colGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = colGrad;
    ctx.fillRect(mono.centerX - 110, 0, 220, mono.groundY);

    // 3 Concentric Orbital Brick Halos above target
    const ringCount = isLowQuality ? 2 : 3;
    for (let r = 0; r < ringCount; r++) {
      const ringY = mono.monolithY - 30 - r * 58;
      const rx = 110 + r * 42;
      const ry = 22 + r * 8;
      ctx.strokeStyle = r % 2 === 0 ? '#F5CD2F' : '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(mono.centerX, ringY, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      const studsPerRing = isLowQuality ? 4 : 7;
      for (let b = 0; b < studsPerRing; b++) {
        const ang = mono.spinAngle * (r % 2 === 0 ? 1 : -1.2) + (b * Math.PI * 2) / studsPerRing;
        const bx = mono.centerX + Math.cos(ang) * rx;
        const by = ringY + Math.sin(ang) * ry;
        drawStuddedBrick(
          ctx,
          bx,
          by,
          18,
          10,
          b % 3 === 0 ? '#D01012' : b % 3 === 1 ? '#F5CD2F' : '#0055BF',
          '#FEF08A',
          2
        );
      }
    }

    // Colossal Sculpted Master-Builder LEGO Monolith Hammer-Satellite
    ctx.save();
    ctx.translate(mono.centerX, mono.monolithY);

    // Outer Speedforce aura
    if (!isLowQuality) {
      ctx.fillStyle = 'rgba(245, 205, 47, 0.26)';
      ctx.beginPath();
      ctx.arc(0, -40, 86, 0, Math.PI * 2);
      ctx.fill();
    }

    // Giant tiered brick structure
    drawStuddedBrick(ctx, 0, -96, 68, 28, '#D01012', '#F5CD2F', 2);
    drawStuddedBrick(ctx, 0, -64, 96, 34, '#0055BF', '#FEF08A', 2);
    drawStuddedBrick(ctx, 0, -26, 126, 40, '#D01012', '#F5CD2F', 2);

    // Central Glowing Stud Singularity Reactor Core
    ctx.fillStyle = '#FEF08A';
    ctx.strokeStyle = '#09111F';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, -46, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Lightning core symbol inside Monolith
    ctx.fillStyle = '#D01012';
    ctx.beginPath();
    ctx.moveTo(4, -60);
    ctx.lineTo(-6, -45);
    ctx.lineTo(2, -45);
    ctx.lineTo(-3, -31);
    ctx.lineTo(9, -48);
    ctx.lineTo(1, -48);
    ctx.closePath();
    ctx.fill();

    // Twin Gold Speedforce Stabilizer Fins
    ctx.fillStyle = '#F5CD2F';
    ctx.beginPath();
    ctx.moveTo(-63, -44);
    ctx.lineTo(-98, -74);
    ctx.lineTo(-68, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(63, -44);
    ctx.lineTo(98, -74);
    ctx.lineTo(68, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (mono.phase === 'detonate') {
      drawJaggedLightningBolt(ctx, -90, 0, 90, -14, 7, 16, mono.frame, '#FEF08A', 4);
      drawJaggedLightningBolt(ctx, 0, -120, 0, 24, 6, 14, mono.frame + 3, '#38BDF8', 4);
    }

    ctx.restore();
    ctx.restore();
  }

  // 8. Shockwave & Impact Rings
  for (const imp of vfx.impacts) {
    const prog = 1 - Math.max(0, imp.life / imp.maxLife);
    const alpha = Math.max(0, 1 - prog);
    const curR = imp.radius * (0.35 + prog * 0.9);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = imp.color;
    ctx.lineWidth = 8 * (1 - prog * 0.7);
    ctx.beginPath();
    ctx.arc(imp.x, imp.y, curR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3 * (1 - prog * 0.6);
    ctx.beginPath();
    ctx.arc(imp.x, imp.y, curR * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 9. Physical Flying ABS LEGO Brick Particles
  for (const p of vfx.bricks) {
    const alpha = Math.min(1, p.life / 12);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.strokeStyle = '#09111F';
    ctx.lineWidth = 1.6;
    ctx.fillRect(-p.width * 0.5, -p.height * 0.5, p.width, p.height);
    ctx.strokeRect(-p.width * 0.5, -p.height * 0.5, p.width, p.height);
    if (p.studs === 2) {
      ctx.fillRect(-p.width * 0.34, -p.height * 0.5 - 3.5, 5, 3.5);
      ctx.strokeRect(-p.width * 0.34, -p.height * 0.5 - 3.5, 5, 3.5);
      ctx.fillRect(p.width * 0.08, -p.height * 0.5 - 3.5, 5, 3.5);
      ctx.strokeRect(p.width * 0.08, -p.height * 0.5 - 3.5, 5, 3.5);
    } else {
      ctx.fillRect(-3, -p.height * 0.5 - 3.5, 6, 3.5);
      ctx.strokeRect(-3, -p.height * 0.5 - 3.5, 6, 3.5);
    }
    ctx.restore();
  }
}

export function spawnLegoSpeedBrickExplosion(
  vfx: LegoSpeedVfxState,
  x: number,
  y: number,
  dir: number,
  count = 8,
  isHeavy = false
): void {
  const burst = createLegoBrickBurst(x, y, dir, count, isHeavy, Math.round(x));
  vfx.bricks.push(...burst);
  if (vfx.bricks.length > 84) {
    vfx.bricks.splice(0, vfx.bricks.length - 84);
  }
}

// ============================================================================
// Full-Body LEGO Man Speed Minifigure Canvas Renderer
// ============================================================================

export interface LegoSpeedAngles {
  head: number;
  body: number;
  lArm: [number, number];
  rArm: [number, number];
  lLeg: [number, number];
  rLeg: [number, number];
}

function drawSpeedLegoLeg(
  ctx: CanvasRenderingContext2D,
  hipX: number,
  hipY: number,
  legAngle: number,
  isFront: boolean,
  isKick: boolean,
  isMechMode: boolean,
  isLowQuality: boolean
) {
  ctx.save();
  ctx.translate(hipX, hipY);
  ctx.rotate(-legAngle);

  const legFill = isFront ? '#D01012' : '#991b1b';
  const bootFill = isFront ? '#F5CD2F' : '#ca8a04';

  ctx.fillStyle = legFill;
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.roundRect(-8.5, 0, 17, 30, 2);
  ctx.fill();
  ctx.stroke();

  if (isMechMode) {
    // Exosuit armored shin greave
    ctx.fillStyle = '#334155';
    ctx.fillRect(-10, 10, 20, 18);
    ctx.strokeRect(-10, 10, 20, 18);
  }

  // Golden side stripe on thigh
  ctx.fillStyle = '#F5CD2F';
  ctx.fillRect(-2, 4, 4, 22);

  // Dual-molded Yellow Flash Speed Boot
  ctx.fillStyle = bootFill;
  ctx.beginPath();
  ctx.roundRect(-8.5, 29, isKick ? 27 : 23, isKick ? 17 : 15, 2);
  ctx.fill();
  ctx.stroke();

  // Boot lightning cuff notch
  ctx.fillStyle = isKick ? '#38BDF8' : '#FEF08A';
  ctx.fillRect(-7.5, 28, 15, 4);

  if (!isLowQuality) {
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-6, 3, 3.5, 23);
  }
  ctx.restore();
}

function drawSpeedLegoArm(
  ctx: CanvasRenderingContext2D,
  shoulderX: number,
  shoulderY: number,
  armAngle: number,
  forearmBend: number,
  reach: number,
  isFront: boolean,
  isAttacking: boolean,
  isMechMode: boolean,
  animFrame: number,
  isLowQuality: boolean
) {
  ctx.save();
  ctx.translate(shoulderX, shoulderY);
  ctx.rotate(-armAngle);

  const sleeveFill = isFront ? '#D01012' : '#991b1b';
  const cuffFill = '#F5CD2F';

  // Upper LEGO Arm
  ctx.fillStyle = sleeveFill;
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.roundRect(-6.5, -2, 13, 21 + reach * 0.4, 5);
  ctx.fill();
  ctx.stroke();

  if (isMechMode) {
    // Studded Shoulder Pauldron Armor
    drawStuddedBrick(ctx, 0, 2, 22, 13, '#F5CD2F', '#D01012', 2);
  }

  ctx.translate(0, 16 + reach * 0.35);
  ctx.rotate(forearmBend);

  ctx.fillStyle = isMechMode ? '#1e293b' : sleeveFill;
  ctx.beginPath();
  ctx.roundRect(-6, 0, 12, 17 + reach * 0.3, 4);
  ctx.fill();
  ctx.stroke();

  // Golden Wrist Bolt Cuff
  ctx.fillStyle = cuffFill;
  ctx.fillRect(-6.5, 11 + reach * 0.25, 13, 4.5);
  ctx.strokeRect(-6.5, 11 + reach * 0.25, 13, 4.5);

  // Classic Yellow Minifig C-Claw Hand (or Giant Mech Piston Gauntlet during Ult 3!)
  ctx.translate(0, 23 + reach * 0.3);
  ctx.rotate(0.18);

  if (isMechMode) {
    drawStuddedBrick(ctx, 0, 4, 24, 20, '#D01012', '#F5CD2F', 2);
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(-8, 12, 16, 6);
  } else {
    if (isAttacking && !isLowQuality) {
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 12 + Math.sin(animFrame * 0.6) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#F5CD2F';
    ctx.strokeStyle = '#09111F';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, 9.2, 0.52, Math.PI * 2 - 0.52, false);
    ctx.arc(0, 0, 4.8, Math.PI * 2 - 0.52, 0.52, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draws LEGO Man Speed (Minifigure + Scarlet Speedforce gear, bespoke 10-hit effects & Ult 3 Mech Armor)
 * with `(0, 0)` aligned cleanly to the floor under his boots.
 */
export function drawFullLegoManSpeedCanvas(
  ctx: CanvasRenderingContext2D,
  frame: number,
  state: string,
  angles: LegoSpeedAngles,
  isLowQuality = false
): void {
  const isRun = state === 'run' || state === 'dash';
  const isPunch =
    state.startsWith('punch') || state === 'far_m1_legospeed' || state === 'uppercut';
  const isUlt = state.startsWith('legospeed_ult');
  const isMechMode = state === 'legospeed_ult3_mech';
  const isKickMove = state === 'punch_3' || state === 'punch_5' || state === 'punch_9';

  const bodyLeanRad =
    state === 'dash'
      ? 0.44
      : state === 'run'
      ? 0.28
      : (angles.body * Math.PI) / 180;

  const legCycle = isRun ? Math.sin(frame * 0.52) : 0;
  const lLegAngle = isRun ? legCycle * 0.76 : (angles.lLeg[0] * Math.PI) / 180;
  const rLegAngle = isRun ? -legCycle * 0.76 : (angles.rLeg[0] * Math.PI) / 180;

  const frontArmAng = isRun
    ? -legCycle * 0.82 - 0.35
    : (angles.rArm[0] * Math.PI) / 180;
  const backArmAng = isRun
    ? legCycle * 0.82 + 0.35
    : (angles.lArm[0] * Math.PI) / 180;

  const frontBend = isPunch ? -0.15 : 0.45;
  const backBend = 0.48;
  const reachBoost = state === 'punch_10' ? 16 : isPunch ? 11 : 0;
  const bobY = isRun ? -Math.abs(Math.cos(frame * 0.52)) * 5 : isUlt ? -6 : 0;

  ctx.save();

  // Floor contact shadow (Electric Rail spark glow during Ult 1 rail-grind!)
  ctx.fillStyle =
    state === 'legospeed_ult1_rail'
      ? 'rgba(56, 189, 248, 0.55)'
      : isUlt || state === 'dash'
      ? 'rgba(250, 204, 21, 0.42)'
      : 'rgba(0, 0, 0, 0.46)';
  ctx.beginPath();
  ctx.ellipse(2, 1.5, isMechMode ? 40 : 32, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Speedforce Lightning Trail Aura
  if ((isRun || isPunch || isUlt) && !isLowQuality) {
    drawJaggedLightningBolt(ctx, -44, -84, -8, -76, 4, 8, frame, '#F5CD2F', 2.8);
    drawJaggedLightningBolt(ctx, -38, -44, -6, -38, 4, 7, frame + 3, '#38BDF8', 2.2);
  }

  // 1. Back Leg
  drawSpeedLegoLeg(ctx, -4, -44 + bobY * 0.5, lLegAngle, false, false, isMechMode, isLowQuality);

  // 2. Golden Flash Waist Belt Brick
  ctx.save();
  ctx.translate(0, -48 + bobY * 0.65);
  ctx.fillStyle = '#D01012';
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.roundRect(-18, -5, 36, 10, 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F5CD2F';
  ctx.fillRect(-16, -2.5, 32, 5);
  ctx.strokeRect(-4, -3.5, 10, 7);
  ctx.restore();

  // 3. Front Leg
  drawSpeedLegoLeg(ctx, 4, -44 + bobY * 0.5, rLegAngle, true, isKickMove, isMechMode, isLowQuality);

  // 4. Upper Body Pivot
  ctx.save();
  ctx.translate(0, -52 + bobY);
  ctx.rotate(bodyLeanRad);

  // Dorsal Mech Twin Thrusters during Ult 3 Mech Overdrive
  if (isMechMode) {
    ctx.save();
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#09111F';
    ctx.lineWidth = 1.8;
    ctx.fillRect(-30, -44, 14, 34);
    ctx.strokeRect(-30, -44, 14, 34);
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(-36, -36, 8, 18);
    ctx.fillStyle = '#F5CD2F';
    ctx.beginPath();
    ctx.moveTo(-36, -33);
    ctx.lineTo(-64 - (frame % 3) * 8, -27);
    ctx.lineTo(-36, -21);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 4a. Back Arm
  drawSpeedLegoArm(
    ctx,
    -15,
    -36,
    backArmAng,
    backBend,
    0,
    false,
    isPunch || isUlt,
    isMechMode,
    frame,
    isLowQuality
  );

  // 4b. Classic Trapezoidal LEGO Torso
  const torsoGrad = ctx.createLinearGradient(-22, -42, 22, 0);
  torsoGrad.addColorStop(0, '#991b1b');
  torsoGrad.addColorStop(0.35, '#D01012');
  torsoGrad.addColorStop(0.75, '#ef4444');
  torsoGrad.addColorStop(1, '#991b1b');
  ctx.fillStyle = torsoGrad;
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(-17, -42);
  ctx.lineTo(17, -42);
  ctx.lineTo(22, 0);
  ctx.lineTo(-22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (isMechMode) {
    // Chest Armor Plate
    drawStuddedBrick(ctx, 2, -23, 34, 24, '#334155', '#F5CD2F', 2);
  }

  // Golden Belt Stripe + Circular Chest Bolt Badge
  ctx.fillStyle = '#F5CD2F';
  ctx.fillRect(-20, -6, 40, 5);

  ctx.save();
  ctx.fillStyle = isMechMode ? '#38BDF8' : '#FFFFFF';
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(2, -23, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F5CD2F';
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(4, -34);
  ctx.lineTo(-3, -23);
  ctx.lineTo(3, -23);
  ctx.lineTo(-1, -12);
  ctx.lineTo(8, -25);
  ctx.lineTo(2, -25);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 4c. Neck Peg + LEGO Minifig Head + Cowl + Stud + Wings
  ctx.save();
  ctx.translate(0, -42);
  ctx.rotate((angles.head * Math.PI) / 180);

  ctx.fillStyle = '#ca8a04';
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.6;
  ctx.fillRect(-6.5, -6, 13, 7);
  ctx.strokeRect(-6.5, -6, 13, 7);

  ctx.fillStyle = '#F5CD2F';
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.roundRect(-15, -36, 30, 30, 7);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#D01012';
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(-15.5, -36.5, 31, 21, [7, 7, 2, 2]);
  ctx.fill();
  ctx.stroke();

  // Top Cylindrical Scarlet LEGO Stud
  ctx.fillStyle = '#D01012';
  ctx.beginPath();
  ctx.roundRect(-8, -44.5, 16, 8.5, 2.2);
  ctx.fill();
  ctx.stroke();
  if (!isLowQuality) {
    ctx.fillStyle = 'rgba(255,255,255,0.38)';
    ctx.fillRect(-5, -43, 4, 5.5);
  }

  // Sculpted Golden Ear Lightning Wings
  ctx.fillStyle = '#F5CD2F';
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-6, -24);
  ctx.lineTo(-24, -40);
  ctx.lineTo(-14, -27);
  ctx.lineTo(-22, -26);
  ctx.lineTo(-8, -17);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Speedforce Eye Visor Lenses (shifts cyan in Mech Overdrive & Omega Singularity)
  ctx.fillStyle = isMechMode || state === 'legospeed_ult4_monolith' ? '#38BDF8' : '#FEF08A';
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-1, -25.5);
  ctx.lineTo(12, -27.5);
  ctx.lineTo(10, -20.5);
  ctx.lineTo(-1, -21);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Printed LEGO Smile
  ctx.strokeStyle = '#09111F';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(4.5, -13.5, 4.8, 0.15, Math.PI - 0.35);
  ctx.stroke();

  ctx.restore(); // end head

  // 4d. Front Arm
  drawSpeedLegoArm(
    ctx,
    13,
    -36,
    frontArmAng,
    frontBend,
    reachBoost,
    true,
    isPunch || isUlt,
    isMechMode,
    frame,
    isLowQuality
  );

  // Bespoke Kinetic Smears per M1 step (hits 1-10 look noticeably distinct!)
  if (isPunch || isUlt) {
    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.lineCap = 'round';
    if (state === 'punch_3' || state === 'punch_5' || state === 'punch_9') {
      // Kick wheel / helix ring smear centered low-to-mid
      ctx.strokeStyle = state === 'punch_9' ? '#38BDF8' : '#F5CD2F';
      ctx.lineWidth = state === 'punch_9' ? 10 : 8;
      ctx.beginPath();
      ctx.ellipse(24, -4, 48, 22, -0.25, -0.8, 1.45);
      ctx.stroke();
    } else if (state === 'punch_8') {
      // Dual scissor orange brick-separator crescents
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(22, -24, 56, -1.25, 0.65);
      ctx.stroke();
      ctx.strokeStyle = '#D01012';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(22, -14, 52, -0.55, 1.15);
      ctx.stroke();
    } else if (state === 'punch_10' || state === 'legospeed_ult4_monolith') {
      // Massive Master-Clutch tri-ring burst
      ctx.strokeStyle = '#D01012';
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.arc(22, -22, 68, -1.2, 0.95);
      ctx.stroke();
      ctx.strokeStyle = '#F5CD2F';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(24, -22, 56, -1.0, 0.8);
      ctx.stroke();
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(26, -22, 76, -0.85, 0.7);
      ctx.stroke();
    } else {
      const stepColor =
        state === 'punch_2' || state === 'punch_6'
          ? '#38BDF8'
          : state === 'punch_4' || state === 'punch_7'
          ? '#F5CD2F'
          : '#ef4444';
      ctx.strokeStyle = '#F5CD2F';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(16, -22, 52, -1.0, 0.72);
      ctx.stroke();
      ctx.strokeStyle = stepColor;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(18, -22, 60, -0.88, 0.62);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore(); // end upper body
  ctx.restore();
}
