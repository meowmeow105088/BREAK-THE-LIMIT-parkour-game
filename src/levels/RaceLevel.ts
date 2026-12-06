// BREAK THE LIMIT - extreme race course generator.
//
// A single, brutal, DETERMINISTIC course built from a seed. Two players who
// share the same room key hash it to the same seed, so they both build this
// exact course locally — the geometry is never sent over the wire.
//
// "Extreme" vs the normal random generator: longer course, bigger gaps (near
// the dash + double-jump ceiling), more hazards, tighter platforms, and a
// gravity-flip portal gauntlet as a signature section. It is still always
// SOLVABLE — every gap is kept <= the dash + double-jump reach (~6) and every
// rise is climbable with a wall — so it's hard, not impossible.

import { LevelData } from './LevelLoader';

// Same tiny deterministic PRNG (mulberry32) as the random-level generator, so a
// given seed always yields the same course.
function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rint = (r: () => number, lo: number, hi: number): number => lo + Math.floor(r() * (hi - lo + 1));

interface Plat {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'ground' | 'platform' | 'wall' | 'hazard' |
        'mover' | 'crumble' | 'bounce' | 'ice' | 'conveyor' | 'oneway' | 'blink';
  // Dynamic behavior fields (only read by the matching kind; see LevelLoader).
  move?: { axis?: 'x' | 'y'; range: number; speed: number; phase?: number };
  speed?: number; // conveyor belt speed
  bounce?: number; // launch velocity
  blink?: { on: number; off: number; phase?: number };
  crumbleDelay?: number;
  respawnDelay?: number;
}
interface Shard {
  x: number;
  y: number;
  kind: string;
}

/**
 * Build an extreme race course from a seed. Returns full LevelData (id is
 * "race-<seed>") so it drops straight into the LevelManager / Game unchanged.
 */
export function generateRaceLevel(seed: number): LevelData {
  const r = makeRng(seed);
  const plats: Plat[] = [];
  const cols: Shard[] = [];
  const checkpoints: { x: number; y: number; w: number; h: number }[] = [];
  const portals: LevelData['portals'] = [];

  const MIN_Y = 14;
  const MAX_Y = 48;
  let x = 0;
  // Baseline course height. NOTE: a solid's y is its BOTTOM edge; the walkable
  // surface of a {y, h:4} ground mass is its TOP (y + 4). Dynamic platforms are
  // laid flush at y + 3 (top = y + 4) so they align with the ledges.
  let y = 30;

  // Start pad (wide, safe).
  const startW = 18;
  plats.push({ x: 0, y: y - 1, w: startW, h: 1, kind: 'platform' });
  plats.push({ x: 0, y, w: startW, h: 4, kind: 'ground' });
  x = startW;
  const startX = 4;
  const startY = y + 4; // feet exactly on the start pad's top face (y + h)

  // A hazard strip on a slab, keeping spike-free landing zones at both ends so a
  // landing is ALWAYS possible.
  const addHazard = (px: number, pw: number, py: number, n: number): void => {
    const inner = pw - 5;
    if (inner <= 0) return;
    for (let k = 0; k < n; k++) {
      const sx = px + 2.5 + inner * ((k + 0.5) / n);
      const sw = Math.min(2.2, inner / n - 1.0);
      plats.push({ x: sx, y: py + 0.3, w: sw, h: 1, kind: 'hazard' });
      cols.push({ x: sx + sw / 2, y: py + 6, kind: 'coin' });
    }
  };

  const SEGMENTS = 66; // long course
  for (let i = 0; i < SEGMENTS; i++) {
    const mode = rint(r, 0, 14); // 15-way mix: classic danger + dynamic platforms
    if (mode < 3) {
      // FLAT / GAP: a gap then a slab. Extreme gaps 4..6, sometimes hazards.
      const gap = rint(r, 4, 6);
      x += gap;
      const w = rint(r, 6, 13);
      const spike = r() < 0.7 && w >= 9;
      plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y, w, h: 4, kind: 'ground' });
      if (spike) addHazard(x, w, y, w >= 11 ? 3 : 2);
      cols.push({ x: x + w / 2, y: y + (spike ? 6 : 5), kind: r() < 0.5 ? 'coin' : 'shard' });
      x += w;
    } else if (mode < 5) {
      // STEP UP: a small rise, sometimes over a spike-lit slab.
      x += rint(r, 2, 4);
      const w = rint(r, 7, 12);
      y = Math.min(MAX_Y, y + rint(r, 1, 2));
      plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y, w, h: 4, kind: 'ground' });
      if (r() < 0.55) addHazard(x, w, y, 2);
      cols.push({ x: x + w / 2, y: y + 5, kind: 'shard' });
      x += w;
    } else if (mode < 7) {
      // WALL CLIMB: a tall tower to wall-run up, then a high ledge.
      const wallH = rint(r, 11, 16);
      plats.push({ x, y, w: 1, h: wallH, kind: 'wall' });
      x += 1;
      const top = Math.min(MAX_Y, y + Math.min(wallH - 3, 8));
      const w = rint(r, 8, 13);
      plats.push({ x, y: top - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y: top, w, h: 4, kind: 'ground' });
      if (r() < 0.6) addHazard(x, w, top, 2);
      cols.push({ x: x + w / 2, y: top + 5, kind: 'shard' });
      y = top;
      x += w;
    } else if (mode < 8) {
      // NARROW LEAP: a tiny noodle platform over a big gap, then a second gap.
      const gap = rint(r, 4, 6);
      x += gap;
      const w = rint(r, 3, 5);
      plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y, w, h: 4, kind: 'ground' });
      cols.push({ x: x + w / 2, y: y + 5, kind: 'coin' });
      x += w;
      x += rint(r, 3, 5);
      const w2 = rint(r, 7, 12);
      plats.push({ x, y: y - 1, w: w2, h: 1, kind: 'platform' });
      plats.push({ x, y, w: w2, h: 4, kind: 'ground' });
      if (r() < 0.5) addHazard(x, w2, y, 2);
      x += w2;
    } else if (mode < 10) {
      // DROP: descend to a lower slab.
      const w = rint(r, 8, 13);
      plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y, w, h: 4, kind: 'ground' });
      if (r() < 0.5) addHazard(x, w, y, 2);
      x += w;
      x += rint(r, 2, 4);
      const w2 = rint(r, 8, 12);
      y = Math.max(MIN_Y, y - rint(r, 3, 6));
      plats.push({ x, y: y - 1, w: w2, h: 1, kind: 'platform' });
      plats.push({ x, y, w: w2, h: 4, kind: 'ground' });
      if (r() < 0.5) addHazard(x, w2, y, 2);
      x += w2;
    } else if (mode === 10) {
      // MOVER FERRY: a gap wider than any jump, crossed by a patrolling
      // platform whose ends sweep within 0.5u of both ledges - board it and
      // ride across. Deterministic per seed, so both racers see the same ride.
      const gap = rint(r, 8, 11);
      const fw = 4;
      plats.push({
        x: x + (gap - fw) / 2, y: y + 3, w: fw, h: 1, kind: 'mover',
        move: { axis: 'x', range: (gap - fw) / 2 - 0.5, speed: 0.55 + r() * 0.35, phase: r() * Math.PI * 2 },
      });
      x += gap;
      const w = rint(r, 7, 12);
      plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y, w, h: 4, kind: 'ground' });
      cols.push({ x: x + w / 2, y: y + 5, kind: 'shard' });
      x += w;
    } else if (mode === 11) {
      // CRUMBLE BRIDGE: crumbling slabs over a wide gap. Each slab gives way
      // 0.4s after being touched and regrows 2.5s later (never while the racer
      // stands on it), so sprint across - or stall at the edge and wait for it.
      const gap = rint(r, 9, 13);
      const n = gap > 11 ? 3 : 2;
      for (let k = 0; k < n; k++) {
        const cx = x + (gap * (k + 1)) / (n + 1) - 1.5;
        plats.push({ x: cx, y: y + 3, w: 3, h: 1, kind: 'crumble', crumbleDelay: 0.4, respawnDelay: 2.5 });
      }
      cols.push({ x: x + gap / 2, y: y + 5, kind: 'coin' });
      x += gap;
      const w = rint(r, 7, 12);
      plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y, w, h: 4, kind: 'ground' });
      x += w;
    } else if (mode === 12) {
      // BLINK SLABS: phase-shifting platforms over a wide gap, staggered so
      // one is always up while the other cycles. A slab that vanishes under
      // your feet is a free fall - time your hops.
      const gap = rint(r, 8, 11);
      for (let k = 0; k < 2; k++) {
        const cx = x + (gap * (k + 1)) / 3 - 1.5;
        plats.push({ x: cx, y: y + 3, w: 3, h: 1, kind: 'blink', blink: { on: 1.3, off: 1.1, phase: k * 1.2 } });
      }
      cols.push({ x: x + gap / 2, y: y + 5, kind: 'coin' });
      x += gap;
      const w = rint(r, 7, 12);
      plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y, w, h: 4, kind: 'ground' });
      x += w;
    } else {
      // SPECIAL (mode 13): a bounce launch, a conveyor belt, an ice sheet or a
      // one-way staircase - seeded pick, so both racers get the same one.
      const specials = ['bounce', 'conveyor', 'ice', 'oneway'];
      const special = specials[rint(r, 0, 3)];
      if (special === 'bounce') {
        // Launch pad flush with the slab's walkable surface (top = y + 4; pushed
        // last so it wins the standing check) flings you to a high ledge ~5-6u up.
        const w = rint(r, 8, 12);
        plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
        plats.push({ x, y, w, h: 4, kind: 'ground' });
        plats.push({ x: x + w - 4.5, y: y + 3.6, w: 3, h: 0.4, kind: 'bounce', bounce: 21 });
        x += w + rint(r, 3, 5);
        y = Math.min(MAX_Y, y + rint(r, 5, 6)); // bounce apex ~7.9u clears it
        const w2 = rint(r, 7, 12);
        plats.push({ x, y: y - 1, w: w2, h: 1, kind: 'platform' });
        plats.push({ x, y, w: w2, h: 4, kind: 'ground' });
        cols.push({ x: x + w2 / 2, y: y + 5, kind: 'shard' });
        x += w2;
      } else if (special === 'conveyor') {
        // Belt slab that pushes you along; reverse belts fight your momentum.
        // Flush on the ground mass (top = y + 4), pushed after it so the belt
        // wins the standing check.
        x += rint(r, 2, 4);
        const w = rint(r, 8, 12);
        const belt = (r() < 0.5 ? -1 : 1) * rint(r, 3, 6);
        plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
        plats.push({ x, y, w, h: 4, kind: 'ground' });
        plats.push({ x, y: y + 3, w, h: 1, kind: 'conveyor', speed: belt });
        cols.push({ x: x + w / 2, y: y + 5, kind: 'coin' });
        x += w;
      } else if (special === 'ice') {
        // Long frictionless sheet - momentum carries you, braking is hard.
        // The ice slab sits flush on the ground mass (top = y + 4) and is pushed
        // AFTER it so DynamicPlatforms' reverse scan finds the ice first.
        x += rint(r, 2, 4);
        const w = rint(r, 10, 16);
        plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
        plats.push({ x, y, w, h: 4, kind: 'ground' });
        plats.push({ x, y: y + 3, w, h: 1, kind: 'ice' });
        cols.push({ x: x + w / 2, y: y + 5, kind: r() < 0.5 ? 'coin' : 'shard' });
        x += w;
      } else {
        // One-way staircase: steps start at the walkable surface (y + 4), each
        // +2u (under the ~2.6u jump apex), jump-throughable from below, climbing
        // to a high ledge whose top step ends flush with it.
        const steps = rint(r, 2, 3);
        for (let k = 0; k < steps; k++) {
          plats.push({ x: x + 1 + k * 3.2, y: y + 4 + 2 * (k + 1) - 0.5, w: 3.2, h: 0.5, kind: 'oneway' });
        }
        x += 1 + steps * 3.2 + rint(r, 1, 2);
        y = Math.min(MAX_Y, y + 2 * steps);
        const w = rint(r, 7, 12);
        plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
        plats.push({ x, y, w, h: 4, kind: 'ground' });
        x += w;
      }
    }
    if (y < MIN_Y || y > MAX_Y) y = Math.max(MIN_Y, Math.min(MAX_Y, y));
    // x - 4 (not - 6): the wide dynamic gaps (8-13u) would leave an x-6 marker
    // floating over the void; x-4 is always inside the segment's final slab.
    if (i > 0 && i % 8 === 0) checkpoints.push({ x: x - 4, y, w: 4, h: 8 });
  }

  // ---- Gravity-flip portal gauntlet (the signature "break the limit" move) ----
  // A portal teleports the player to a second, mirrored section. Both sections
  // are built at the same x-range, so the trigger and target never overlap.
  const gauntletX = x;
  const gauntletY = Math.max(MIN_Y, Math.min(MAX_Y, y - 4));
  const gLen = 44;
  const gW = 8;
  const n = 5;
  plats.push({ x: gauntletX, y: gauntletY - 1, w: gLen, h: 1, kind: 'platform' });
  plats.push({ x: gauntletX, y: gauntletY, w: gLen, h: 4, kind: 'ground' });
  plats.push({ x: gauntletX, y: gauntletY + 12 - 1, w: gLen, h: 1, kind: 'platform' });
  plats.push({ x: gauntletX, y: gauntletY + 12, w: gLen, h: 4, kind: 'ground' });
  for (let k = 0; k < n; k++) {
    const px = gauntletX + 3 + (gLen - 8) * ((k + 0.5) / n);
    plats.push({ x: px, y: gauntletY + 0.3, w: 2, h: 1, kind: 'hazard' }); // floor spikes (lower)
    plats.push({ x: px, y: gauntletY + 12 - 1.3, w: 2, h: 1, kind: 'hazard' }); // ceiling spikes (upper)
    cols.push({ x: px + 1, y: gauntletY + 6, kind: 'shard' });
  }
  const triggerW = 6;
  portals.push({
    x: gauntletX,
    y: gauntletY - 2,
    w: triggerW,
    h: 16,
    // Target/respawn at the UPPER section's walkable top (gauntletY + 12 + 4),
    // so stepping through lands you on the high ground, not inside the slab.
    target: { x: gauntletX + gLen - gW / 2, y: gauntletY + 16 },
    respawn: { x: gauntletX + gLen - gW / 2, y: gauntletY + 16 },
  });
  x = gauntletX + gLen;
  y = gauntletY + 12;

  // ---- Final stretch + finish gate on a wide, spike-free pad ----
  x += 5;
  const finY = Math.max(MIN_Y, Math.min(MAX_Y, y));
  const finW = 22;
  plats.push({ x, y: finY - 1, w: finW, h: 1, kind: 'platform' });
  plats.push({ x, y: finY, w: finW, h: 4, kind: 'ground' });
  const finishX = x + finW / 2 - 2;
  const finish = { x: finishX, y: finY, w: 4, h: 8 };
  cols.push({ x: x + 4, y: finY + 5, kind: 'coin' });
  cols.push({ x: x + 8, y: finY + 5, kind: 'coin' });
  cols.push({ x: finishX + 2, y: finY + 6, kind: 'shard' });

  const width = Math.ceil(x + finW + 10);
  const maxY = Math.max(40, ...plats.map((p) => p.y + p.h));
  const height = Math.ceil(maxY + 16);
  const minPlatY = Math.min(...plats.map((p) => p.y));
  const killY = minPlatY - 8;

  return {
    id: 'race-' + seed.toString(36),
    name: 'Extreme Gauntlet',
    region: 'MULTIPLAYER RACE',
    description: 'A brutal, first-to-finish gauntlet. The route is locked to your room key.',
    width,
    height,
    start: { x: startX, y: startY },
    finish,
    checkpoints,
    portals,
    killY,
    camera: { minX: 0, maxX: width, minY: 0, maxY: height },
    platforms: plats,
    collectibles: cols,
  };
}
