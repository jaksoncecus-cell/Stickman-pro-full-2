import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createLegoSpeedVfxState,
  LEGOSPEED_COMBO_MAX_HITS,
  LEGOSPEED_COMBO_STEPS,
  LEGOSPEED_MAX_HP,
  LEGOSPEED_UPPERCUT_SPEC,
  getLegoSpeedComboStepSpec,
  resetLegoSpeedVfxState,
  stepLegoSpeedVfx,
} from './legoSpeedGraphics.ts';
import {
  createLegoWorldState,
  getLegoWorldAmbientBudget,
  resetLegoWorldState,
  stepLegoWorldState,
} from './legoWorldGraphics.ts';
import {
  calculateHitReaction,
  computeFighterMaxHp,
  isCinematicUltState,
  isOffensiveActionState,
} from './combatRules.ts';
import {
  getCharacterKillComboUlt,
  getCharacterMaxComboHits,
  OPPONENT_CHARACTERS,
} from './ranks.ts';
import {
  getLegoUniverseMatchHeadline,
  isLegoUniverseLive,
  LEGO_UNIVERSE_LIVE,
} from './legoUniverseEvent.ts';
import { PLAYABLE_CHARACTERS, isFullBodyGroundedCharacter } from './characters.ts';

test('LEGO Universe live update flag and celebration headlines are active', () => {
  assert.equal(LEGO_UNIVERSE_LIVE, true);
  assert.equal(isLegoUniverseLive(), true);
  assert.equal(isLegoUniverseLive(false), false);

  assert.equal(getLegoUniverseMatchHeadline(true, true, 12).headline, 'MASTER BUILDER RANK UP!');
  assert.equal(getLegoUniverseMatchHeadline(true, false, 11).headline, 'SPEED-BRICK KNOCKOUT!');
  assert.equal(getLegoUniverseMatchHeadline(true, false, 3).headline, 'MASTER BUILDER VICTORY!');
  assert.equal(getLegoUniverseMatchHeadline(false, false, 2).headline, 'BRICKS SCATTERED · REBUILD!');
});

test('Lego Man Speed is registered as full-body Speedforce-LEGO fighter with 10-hit combo & 4 unique Ultimates', () => {
  const cfg = PLAYABLE_CHARACTERS.legomanspeed;
  assert.ok(cfg);
  assert.equal(cfg.name, 'Lego Man Speed');
  assert.equal(cfg.comboCount, 10);
  assert.ok(cfg.speed >= 10.5);
  assert.ok(cfg.dashSpeed >= 42);
  assert.equal(cfg.ultimates.ult1.name, 'Hyper-Rail Brick Accelerator');
  assert.equal(cfg.ultimates.ult2.name, 'Stud-Builder Clone Dome');
  assert.equal(cfg.ultimates.ult3?.name, 'Chrono-Brick Mech Overdrive');
  assert.equal(cfg.ultimates.ult4?.name, 'Omega Stud Singularity');
  assert.equal(isFullBodyGroundedCharacter('legomanspeed'), true);

  assert.equal(computeFighterMaxHp('legomanspeed'), LEGOSPEED_MAX_HP);
  assert.equal(LEGOSPEED_MAX_HP, 1320);
  assert.equal(LEGOSPEED_COMBO_MAX_HITS, 10);
  assert.equal(LEGOSPEED_COMBO_STEPS.length, 10);

  // Unique names, sequential punch_1..punch_10, legospeed_hit_1..10, totaling 150 DMG
  const names = new Set(LEGOSPEED_COMBO_STEPS.map((s) => s.name));
  assert.equal(names.size, 10);

  let totalComboDmg = 0;
  for (let i = 1; i <= 10; i++) {
    const spec = getLegoSpeedComboStepSpec(i);
    assert.equal(spec.step, i);
    assert.equal(spec.stateName, `punch_${i}`);
    assert.equal(spec.damageType, `legospeed_hit_${i}`);
    assert.ok(spec.hitDelayMs <= 84);
    assert.ok(spec.durationMs <= 228);
    totalComboDmg += calculateHitReaction(spec.damageType, 1).damage;
  }
  assert.equal(totalComboDmg, 150);
  assert.equal(LEGOSPEED_UPPERCUT_SPEC.damageType, 'legospeed_uppercut');

  // Hit reactions for Far M1, Uppercut, and 4 unique Ultimates
  assert.equal(calculateHitReaction('legospeed_far_bolt', -1).damage, 26);
  assert.equal(calculateHitReaction('legospeed_uppercut', 1).velY < -30, true);

  assert.equal(calculateHitReaction('legospeed_ult1_tick', 1).damage, 18);
  assert.equal(calculateHitReaction('legospeed_ult1_rail_finish', 1).damage, 83);
  assert.equal(calculateHitReaction('legospeed_ult2_clone_hit', 1).damage, 16);
  assert.equal(calculateHitReaction('legospeed_ult2_dome_burst', 1).damage, 90);
  assert.equal(calculateHitReaction('legospeed_ult3_piston', 1).damage, 18);
  assert.equal(calculateHitReaction('legospeed_ult3_mech_slam', 1).damage, 102);
  assert.equal(calculateHitReaction('legospeed_ult4_ring_tick', 1).damage, 20);
  assert.equal(calculateHitReaction('legospeed_ult4_monolith_crush', 1).damage, 150);

  // Offensive & cinematic state classification
  for (const ultState of [
    'legospeed_ult1_rail',
    'legospeed_ult2_dome',
    'legospeed_ult3_mech',
    'legospeed_ult4_monolith',
  ]) {
    assert.equal(isOffensiveActionState(ultState), true);
    assert.equal(isCinematicUltState(ultState), true);
  }
  assert.equal(isOffensiveActionState('far_m1_legospeed'), true);

  // AI integration
  assert.equal(getCharacterMaxComboHits('legomanspeed'), 10);
  assert.equal(getCharacterKillComboUlt('legomanspeed'), 'ultimate_4');
  assert.ok(OPPONENT_CHARACTERS.some((c) => c.id === 'legomanspeed'));
});

test('Lego Man Speed VFX state steps slashes, rails, domes, mechBursts, and monoliths and resets cleanly', () => {
  const vfx = createLegoSpeedVfxState();
  vfx.slashes.push({
    x: 420,
    y: 660,
    dir: 1,
    radius: 72,
    startAngle: -1.1,
    endAngle: 0.9,
    life: 6,
    maxLife: 12,
    color: '#F5CD2F',
    secondaryColor: '#38BDF8',
    lineWidth: 6,
    withStuds: true,
  });
  vfx.rails.push({
    startX: 220,
    endX: 820,
    groundY: 740,
    railY: 690,
    dir: 1,
    life: 40,
    maxLife: 60,
    frame: 0,
    trainProgress: 0,
    gateCount: 3,
  });
  vfx.domes.push({
    centerX: 640,
    groundY: 740,
    radius: 170,
    life: 50,
    maxLife: 65,
    frame: 0,
    activeCloneIdx: 0,
    imploding: false,
  });
  vfx.mechBursts.push({
    x: 640,
    y: 670,
    dir: 1,
    life: 16,
    maxLife: 16,
    frame: 0,
    kind: 'drill',
    radius: 75,
  });
  vfx.monoliths.push({
    centerX: 640,
    groundY: 740,
    monolithY: 420,
    targetY: 740,
    life: 80,
    maxLife: 90,
    frame: 0,
    phase: 'orbit',
    spinAngle: 0,
  });

  stepLegoSpeedVfx(vfx, 2, 740, 1440);
  assert.equal(vfx.slashes[0].life, 4);
  assert.ok(vfx.rails[0].trainProgress > 0);
  assert.equal(vfx.domes[0].frame, 2);
  assert.equal(vfx.mechBursts[0].frame, 2);
  assert.equal(vfx.monoliths[0].frame, 2);

  // Expire short-lived slash
  stepLegoSpeedVfx(vfx, 5, 740, 1440);
  assert.equal(vfx.slashes.length, 0);

  resetLegoSpeedVfxState(vfx);
  assert.equal(vfx.rails.length, 0);
  assert.equal(vfx.domes.length, 0);
  assert.equal(vfx.mechBursts.length, 0);
  assert.equal(vfx.monoliths.length, 0);
});

test('Lego Man World interactive brick crates knock apart on dashes, respect GFX tiers, and reset cleanly', () => {
  assert.equal(getLegoWorldAmbientBudget('potato'), 0);
  assert.equal(getLegoWorldAmbientBudget('low'), 0);
  assert.ok(getLegoWorldAmbientBudget('medium') > 0);
  assert.ok(getLegoWorldAmbientBudget('ultra') > getLegoWorldAmbientBudget('max'));

  const state = createLegoWorldState(1440, 64);
  assert.equal(state.crates.length, 4);
  const firstCrate = state.crates[0];
  const startX = firstCrate.x;

  const smashes = stepLegoWorldState(
    state,
    [{ x: startX, y: 740, vx: 14, vy: 0, dir: 1, state: 'dash' }],
    1,
    1440,
    740,
    64,
    'max',
    () => 0.4
  );
  assert.equal(smashes, 1);
  assert.equal(firstCrate.smashed, true);
  assert.ok(firstCrate.vx > 8);
  assert.ok(state.brickDebris.length > 0);

  // Potato GFX disables ambient & debris while keeping physics
  stepLegoWorldState(state, [], 1, 1440, 740, 64, 'potato', () => 0.5);
  assert.equal(state.ambientStuds.length, 0);
  assert.equal(state.brickDebris.length, 0);

  // Reset restores crate positions
  resetLegoWorldState(state, 1440, 64);
  assert.equal(state.crates[0].x, startX);
  assert.equal(state.crates[0].smashed, false);
  assert.equal(state.totalBrickSmashes, 0);
});
