/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BeachWaveProjectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  active: boolean;
  ownerIsPlayer: boolean;
}

export function drawBeachDudeCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: number,
  state: string,
  animTimer: number,
  color: string,
  accentColor: string,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);

  // Drop shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 24 * scale, 8 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  const isAttacking = state.includes('attack') || state.includes('combo');
  const isUlt = state.includes('ult');
  const bob = Math.sin(animTimer * 0.15) * 3;

  // Surfboard on back when idle/moving
  if (!isAttacking) {
    ctx.save();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 6;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.roundRect(-22, -45 + bob, 14, 75, 7);
    ctx.stroke();
    ctx.fill();
    // Surfboard stripe
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-15, -40 + bob);
    ctx.lineTo(-15, 25 + bob);
    ctx.stroke();
    ctx.restore();
  }

  // Legs
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  const legCycle = Math.sin(animTimer * 0.2) * 12;
  ctx.moveTo(0, -18);
  ctx.lineTo(-10 + legCycle, 0);
  ctx.moveTo(0, -18);
  ctx.lineTo(10 - legCycle, 0);
  ctx.stroke();

  // Board shorts (Tropical neon yellow/cyan)
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.roundRect(-12, -26, 24, 14, 4);
  ctx.fill();
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Torso (Sun-tanned / cyan rash guard)
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.roundRect(-14, -50 + bob, 28, 26, 6);
  ctx.fill();
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Arms
  ctx.beginPath();
  if (isAttacking || isUlt) {
    ctx.moveTo(0, -42 + bob);
    ctx.lineTo(32, -35 + bob);
  } else {
    ctx.moveTo(0, -42 + bob);
    ctx.lineTo(16, -22 + bob);
  }
  ctx.stroke();

  // Head
  ctx.fillStyle = '#fde68a'; // sun-tanned skin
  ctx.beginPath();
  ctx.arc(0, -62 + bob, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Cool sunglasses
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(-2, -67 + bob, 12, 6, 2);
  ctx.fill();

  // Palm wreath / Lei around neck
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -48 + bob, 10, 0, Math.PI);
  ctx.stroke();

  // Surfboard active swing when attacking
  if (isAttacking || isUlt) {
    ctx.save();
    ctx.rotate(Math.sin(animTimer * 0.5) * 0.8);
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 7;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.roundRect(15, -60, 16, 90, 8);
    ctx.stroke();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

export function drawBeachWaveProjectile(ctx: CanvasRenderingContext2D, proj: BeachWaveProjectile): void {
  ctx.save();
  ctx.translate(proj.x, proj.y);
  ctx.fillStyle = '#38bdf8';
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, proj.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wave ripple ring
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, proj.radius + 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
