// BREAK THE LIMIT - extreme race course generator.
//
// A single, brutal, DETERMINISTIC course built from a seed. Two players who
// share the same room key hash it to the same seed, so they both build this
// exact course locally — the geometry is never sent over the wire.
//
// It uses the same classic side-scroller layout as every other course
// (SideScroller.ts) at the hardest settings, with every module unlocked, a
// mid-course portal, and the race's signature portal gauntlet as its finale.
// It is still always SOLVABLE: every module only builds reachable geometry.

import { LevelData } from './LevelLoader';
import { buildCourse, FinaleContext } from './SideScroller';

/**
 * Build an extreme race course from a seed. Returns full LevelData (id is
 * "race-<seed>") so it drops straight into the LevelManager / Game unchanged.
 */
export function generateRaceLevel(seed: number): LevelData {
  const course = buildCourse({
    seed,
    length: 36,
    difficulty: 1,
    checkpointEvery: 8,
    portalsAfter: [17],
    pool: [
      'spikes', 'spikes', 'pit', 'pit', 'blocks', 'pillars', 'stairs', 'pyramid', 'drop', 'wall',
      'mover', 'lift', 'crumble', 'bounce', 'ice', 'conveyor', 'oneway', 'blink',
    ],
    finale: portalGauntlet,
  });

  return {
    id: 'race-' + seed.toString(36),
    name: 'Extreme Gauntlet',
    region: 'MULTIPLAYER RACE',
    description: 'A brutal, first-to-finish gauntlet. The route is locked to your room key.',
    width: course.width,
    height: course.height,
    start: course.start,
    finish: course.finish,
    checkpoints: course.checkpoints,
    portals: course.portals,
    killY: course.killY,
    camera: { minX: 0, maxX: course.width, minY: 0, maxY: course.height },
    platforms: course.platforms as LevelData['platforms'],
    collectibles: course.collectibles,
  };
}

// ---- Portal gauntlet (the signature "break the limit" move) ----
// A long spiked floor with a second floor stacked 12u above it. A portal at the
// entrance teleports the player to the far end of the upper floor; the spiked
// lower floor is the way through for anyone who misses the gate.
function portalGauntlet(c: FinaleContext): { x: number; floor: number } {
  const gx = c.x;
  const T = c.floor;
  const gLen = 44;
  const gW = 8;
  const n = 5;
  c.ground(gx, gLen, T);
  c.platforms.push({ x: gx, y: T + 8, w: gLen, h: 4, kind: 'block' });
  for (let k = 0; k < n; k++) {
    const px = gx + 8 + (gLen - 14) * ((k + 0.5) / n);
    c.platforms.push({ x: px - 0.8, y: T, w: 1.6, h: 1, kind: 'hazard' });
    c.collectibles.push({ x: px, y: T + 3.2, kind: 'shard' });
  }
  const target = { x: gx + gLen - gW / 2, y: T + 12 };
  c.portals.push({ x: gx + 2, y: T, w: 3, h: 7.5, target, respawn: { ...target } });
  // Step back down off the upper floor onto the run-out.
  c.ground(gx + gLen, 6, T);
  return { x: gx + gLen + 6, floor: T };
}
