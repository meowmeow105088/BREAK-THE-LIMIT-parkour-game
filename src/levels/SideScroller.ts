// BREAK THE LIMIT - classic side-scroller course builder.
//
// Every course (the 8 region JSONs via scripts/gen-levels.mjs, and the 25
// endless courses via RandomLevels.ts) is laid out the way a classic
// side-scrolling platformer is: one solid ground line near the bottom of the
// screen, running left to right, broken up by pits, with floating block rows,
// pillars, step pyramids and staircases on top of it, coin trails over the
// jumps, and a final staircase up to the goal gate on a flat run-out.
//
// All of the game's mechanics live inside that layout as "modules": spikes,
// wall-climbs, portals, and the dynamic platforms (mover, crumble, bounce, ice,
// conveyor, oneway, blink). Each module starts where the previous one ended
// and finishes on flat, spike-free ground, so the course is always solvable
// with the base moves (jump ~2.6u, double jump ~4.3u, running jump ~7u).
//
// NOTE: this file has NO runtime imports so that scripts/gen-levels.mjs can
// import it directly with Node's TypeScript type-stripping.
//
// Coordinates: Y-up, a box's y is its bottom edge, its walkable top is y + h.

export type ModuleName =
  | 'run' | 'pit' | 'spikes' | 'blocks' | 'pillars' | 'stairs' | 'pyramid' | 'drop'
  | 'wall' | 'mover' | 'lift' | 'crumble' | 'bounce' | 'ice' | 'conveyor' | 'oneway' | 'blink';

export interface CoursePlat {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: string;
  move?: { axis?: 'x' | 'y'; range: number; speed: number; phase?: number };
  speed?: number;
  bounce?: number;
  blink?: { on: number; off: number; phase?: number };
  crumbleDelay?: number;
  respawnDelay?: number;
}
export interface CourseCol { x: number; y: number; kind: string }
export interface CourseBox { x: number; y: number; w: number; h: number }
export interface CoursePortal extends CourseBox {
  target: { x: number; y: number };
  respawn: { x: number; y: number };
}

export interface CourseOptions {
  seed: number;
  /** Number of modules between the start run and the goal staircase. */
  length: number;
  /** Module pool; repeat a name to weight it. */
  pool: ModuleName[];
  /** 0..1 - widens gaps, adds spikes, speeds up dynamic platforms. */
  difficulty: number;
  /** Ground height at the start (walkable top). Default 10. */
  floor?: number;
  /** Sky course: no ground line, every surface is a floating slab over the void. */
  sky?: boolean;
  /** Add a ceiling this many units above every slab (inset from its ends). */
  ceiling?: number;
  /** A checkpoint every N modules (0 = none). Default 6. */
  checkpointEvery?: number;
  /** Module indices after which a portal jumps the player to a new section. */
  portalsAfter?: number[];
  /** Every Nth module drops a shard instead of coins. Default 4. */
  shardEvery?: number;
  /**
   * Optional custom section built just before the goal staircase. It gets the
   * cursor and ground height and returns where the course continues.
   */
  finale?: (c: FinaleContext) => { x: number; floor: number };
}

export interface FinaleContext {
  x: number;
  floor: number;
  platforms: CoursePlat[];
  collectibles: CourseCol[];
  portals: CoursePortal[];
  /** Adds a piece of the ground line with its walkable top at `top`. */
  ground: (x: number, w: number, top: number) => void;
}

export interface Course {
  platforms: CoursePlat[];
  collectibles: CourseCol[];
  checkpoints: CourseBox[];
  portals: CoursePortal[];
  start: { x: number; y: number };
  finish: CourseBox;
  width: number;
  height: number;
  killY: number;
}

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

// Heights relative to the ground line.
const ROW_TOP = 3.8; // floating block row: bottom 2.8 (walk under), top 3.8 (double jump)
const ROW2_TOP = 7.6; // a second row, reached from the first
const MIN_FLOOR = 8;
const MAX_FLOOR = 24;

export function buildCourse(o: CourseOptions): Course {
  const r = makeRng(o.seed);
  const rint = (lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
  const pick = <T,>(a: T[]): T => a[Math.floor(r() * a.length)];
  const d = Math.max(0, Math.min(1, o.difficulty));
  const sky = !!o.sky;
  const baseFloor = o.floor ?? 10;
  const ceiling = o.ceiling ?? 0;

  const plats: CoursePlat[] = [];
  const cols: CourseCol[] = [];
  const checkpoints: CourseBox[] = [];
  const portals: CoursePortal[] = [];
  let x = 0;
  let F = baseFloor;
  let shardTick = 0;

  // ---- primitives ---------------------------------------------------------
  /** A piece of the ground line (or a floating slab on sky courses). */
  const slab = (x0: number, w: number, top: number, withCeiling = true): void => {
    if (sky) plats.push({ x: x0, y: top - 1, w, h: 1, kind: 'platform' });
    else plats.push({ x: x0, y: 0, w, h: top, kind: 'ground' });
    if (ceiling && withCeiling && w >= 6) {
      plats.push({ x: x0 + 2, y: top + ceiling, w: w - 4, h: 1, kind: 'block' });
    }
  };
  const block = (x0: number, y: number, w: number, h = 1): void => {
    plats.push({ x: x0, y, w, h, kind: 'block' });
  };
  const spike = (x0: number, top: number, w: number): void => {
    plats.push({ x: x0, y: top, w, h: 1, kind: 'hazard' });
  };
  const coin = (cx: number, cy: number): void => {
    cols.push({ x: cx, y: cy, kind: 'coin' });
  };
  /** Reward for a module: usually a coin line, every Nth module a shard. */
  const reward = (cx: number, cy: number, n = 3): void => {
    shardTick++;
    if (shardTick % (o.shardEvery ?? 4) === 0) {
      cols.push({ x: cx, y: cy, kind: 'shard' });
      return;
    }
    for (let i = 0; i < n; i++) coin(cx + (i - (n - 1) / 2) * 1.2, cy);
  };
  /** Coin arc over a jump from x0 to x1 at ground height `top`. */
  const arc = (x0: number, x1: number, top: number, lift = 3): void => {
    const n = Math.max(3, Math.round((x1 - x0) / 1.5));
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      coin(x0 + (x1 - x0) * t, top + 1 + lift * Math.sin(Math.PI * t));
    }
  };
  /** On harder courses, a plain stretch of ground (>= 9 wide) may carry a spike. */
  const maybeSpike = (x0: number, w: number, top: number): void => {
    if (w >= 9 && r() < 0.15 + 0.6 * d) spike(x0 + w / 2 - 0.8 + (r() - 0.5) * (w - 8), top, 1.6);
  };
  const gapW = (lo: number, hi: number) => rint(lo, Math.round(lo + (hi - lo) * (0.4 + 0.6 * d)));
  const speed = (base: number) => base * (0.85 + 0.5 * d) + r() * 0.2;

  // ---- modules ------------------------------------------------------------
  // Each one is called with the cursor at the end of solid ground at height F
  // and must leave it in the same state (>= 4u of flat, clear run-out).
  const modules: Record<ModuleName, () => void> = {
    run: () => {
      const w = rint(8, 12);
      slab(x, w, F);
      maybeSpike(x, w, F);
      reward(x + w / 2, F + 3.5);
      x += w;
    },
    pit: () => {
      const g = sky ? gapW(3, 6) : gapW(2, 5);
      arc(x - 1, x + g + 1, F);
      x += g;
      const w = rint(6, 11);
      slab(x, w, F);
      maybeSpike(x, w, F);
      x += w;
    },
    spikes: () => {
      const w = rint(11, 15);
      slab(x, w, F);
      const n = d > 0.45 && w >= 13 ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const sw = 1.5 + r() * (0.6 + d);
        const cx = x + 3 + ((w - 7) * (k + 0.5)) / n;
        spike(cx - sw / 2, F, sw);
        coin(cx, F + 3.2);
      }
      x += w;
    },
    blocks: () => {
      if (ceiling) return modules.spikes();
      const w = rint(14, 18);
      slab(x, w, F, false);
      const n = rint(3, 6);
      const bx = x + 3;
      block(bx, F + ROW_TOP - 1, n);
      for (let i = 0; i < n; i++) coin(bx + i + 0.5, F + ROW_TOP + 1);
      if (r() < 0.5 + 0.3 * d) {
        // A second, higher row offset to the right, reached from the first.
        const n2 = rint(2, 4);
        const b2 = bx + n - 1;
        block(b2, F + ROW2_TOP - 1, n2);
        reward(b2 + n2 / 2, F + ROW2_TOP + 1.2, 2);
      }
      // A spike on the floor past the row (the row is the safe way over it).
      if (r() < 0.3 + 0.5 * d && w - (bx + n - x) >= 9) spike(bx + n + 1.2, F, 1.6);
      x += w;
    },
    pillars: () => {
      const n = rint(2, 3);
      const w = 4 + n * 7;
      slab(x, w, F);
      for (let k = 0; k < n; k++) {
        const px = x + 3 + k * 7;
        const ph = ceiling ? 2 : pick([2, 2.5, 3, 3.5]);
        block(px, F, 2, ph);
        coin(px + 1, F + ph + 1.5);
        // Spike in the trough between two pillars on harder courses.
        if (k < n - 1 && r() < 0.25 + 0.6 * d) spike(px + 3.9, F, 1.2);
      }
      x += w;
    },
    stairs: () => {
      // Staircase up to a raised stretch of ground.
      if (sky || F + 4 > MAX_FLOOR) return modules.drop();
      const n = rint(2, 4);
      for (let k = 1; k <= n; k++) slab(x + (k - 1) * 1.5, 1.5, F + k, false);
      x += n * 1.5;
      F += n;
      const w = rint(7, 11);
      slab(x, w, F);
      maybeSpike(x, w, F);
      reward(x + w / 2, F + 1.5);
      x += w;
    },
    pyramid: () => {
      // Step pyramid: up n, a pit, down n.
      if (sky) return modules.pit();
      const n = rint(3, 4);
      x += 1;
      for (let k = 1; k <= n; k++) slab(x + (k - 1), 1, F + k, false);
      x += n;
      const g = gapW(2, 4);
      arc(x - 0.5, x + g + 0.5, F + n, 2);
      x += g;
      for (let k = n; k >= 1; k--) slab(x + (n - k), 1, F + k, false);
      x += n;
      slab(x, 6, F);
      x += 6;
    },
    drop: () => {
      // Step back down toward the base ground line.
      const down = Math.min(F - MIN_FLOOR, rint(2, 4));
      if (down <= 0) return modules.pit();
      x += sky ? 3 : 0;
      F -= down;
      const w = rint(7, 11);
      slab(x, w, F);
      maybeSpike(x, w, F);
      reward(x + w / 2, F + 1.5);
      x += w;
    },
    wall: () => {
      // A wall to wall-run / wall-jump up onto a high ledge.
      if (F + 8 > MAX_FLOOR) return modules.drop();
      const rise = rint(5, 7);
      slab(x, 3, F, false); // footing in front of and under the wall
      x += 2;
      plats.push({ x, y: F, w: 1, h: rise + 3, kind: 'wall' });
      x += 1;
      F += rise;
      const w = rint(7, 11);
      slab(x, w, F);
      maybeSpike(x, w, F);
      reward(x + w / 2, F + 1.5);
      x += w;
    },
    mover: () => {
      // A wide pit crossed by a ferry platform that patrols across it.
      const g = rint(8, 10);
      const fw = 4;
      plats.push({
        x: x + (g - fw) / 2, y: F - 1, w: fw, h: 1, kind: 'mover',
        move: { axis: 'x', range: (g - fw) / 2 - 0.5, speed: speed(0.5), phase: r() * Math.PI * 2 },
      });
      coin(x + g / 2, F + 2);
      x += g;
      const w = rint(6, 9);
      slab(x, w, F);
      x += w;
    },
    lift: () => {
      // A vertical lift up to a higher ledge across a pit.
      if (ceiling || F + 5 > MAX_FLOOR) return modules.mover();
      const g = 5;
      const rise = 3;
      plats.push({
        x: x + 0.75, y: F - 1 + rise / 2, w: 3.5, h: 1, kind: 'mover',
        move: { axis: 'y', range: rise / 2 + 0.5, speed: speed(0.4), phase: r() * Math.PI * 2 },
      });
      x += g;
      F += rise;
      const w = rint(7, 11);
      slab(x, w, F);
      maybeSpike(x, w, F);
      reward(x + w / 2, F + 1.5);
      x += w;
    },
    crumble: () => {
      // A bridge of crumbling blocks over a wide pit - keep moving.
      const g = rint(8, 12);
      const n = g > 10 ? 3 : 2;
      for (let k = 0; k < n; k++) {
        const cx = x + (g * (k + 1)) / (n + 1) - 1.5;
        plats.push({ x: cx, y: F - 1, w: 3, h: 1, kind: 'crumble', crumbleDelay: 0.45 - 0.15 * d, respawnDelay: 2.5 });
        coin(cx + 1.5, F + 1.5);
      }
      x += g;
      const w = rint(6, 9);
      slab(x, w, F);
      x += w;
    },
    bounce: () => {
      // A launch pad flings you up onto a high stretch of ground.
      if (ceiling || F + 6 > MAX_FLOOR) return modules.spikes();
      const w = rint(8, 10);
      slab(x, w, F, false);
      plats.push({ x: x + w - 4.5, y: F - 0.4, w: 3, h: 0.4, kind: 'bounce', bounce: 21 });
      x += w;
      const g = rint(3, 4);
      arc(x - 2, x + g + 1, F + 2, 4);
      x += g;
      F += rint(5, 6);
      const w2 = rint(7, 11);
      slab(x, w2, F);
      maybeSpike(x, w2, F);
      x += w2;
    },
    ice: () => {
      const w = rint(12, 16);
      slab(x, w, F);
      plats.push({ x, y: F - 1, w, h: 1, kind: 'ice' });
      reward(x + w / 2, F + 1.5);
      x += w;
      // Slide off the end into a short pit.
      const g = gapW(2, 4);
      x += g;
      slab(x, 6, F);
      x += 6;
    },
    conveyor: () => {
      const w = rint(9, 13);
      slab(x, w, F);
      plats.push({ x, y: F - 1, w, h: 1, kind: 'conveyor', speed: (r() < 0.5 ? -1 : 1) * rint(3, 4 + Math.round(2 * d)) });
      reward(x + w / 2, F + 1.5);
      x += w;
    },
    oneway: () => {
      // Pass-through floating platforms climbing over a pit to a raised ledge.
      if (ceiling || F + 6 > MAX_FLOOR) return modules.crumble();
      const steps = rint(2, 3);
      for (let k = 0; k < steps; k++) {
        plats.push({ x: x + 1 + k * 3.2, y: F + 2 * (k + 1) - 0.5, w: 3.2, h: 0.5, kind: 'oneway' });
        coin(x + 2.6 + k * 3.2, F + 2 * (k + 1) + 1.2);
      }
      x += 1 + steps * 3.2 + 1;
      F += 2 * steps;
      const w = rint(7, 11);
      slab(x, w, F);
      maybeSpike(x, w, F);
      x += w;
    },
    blink: () => {
      // Phase-shifting blocks over a pit - time the crossing.
      const g = rint(7, 10);
      for (let k = 0; k < 2; k++) {
        const cx = x + (g * (k + 1)) / 3 - 1.5;
        plats.push({ x: cx, y: F - 1, w: 3, h: 1, kind: 'blink', blink: { on: 1.0, off: 0.8, phase: k * 0.9 } });
      }
      coin(x + g / 2, F + 2);
      x += g;
      const w = rint(6, 9);
      slab(x, w, F);
      x += w;
    },
  };

  // ---- course -------------------------------------------------------------
  // Start: a long, safe stretch of flat ground.
  const startW = 14;
  slab(0, startW, F);
  const start = { x: 3, y: F };
  x = startW;

  const every = o.checkpointEvery ?? 6;
  const portalSet = new Set(o.portalsAfter ?? []);
  let last: ModuleName | null = null;
  for (let i = 0; i < o.length; i++) {
    // Drift back toward the base ground line when the course has climbed.
    let name = pick(o.pool);
    if (name === last && o.pool.length > 1) name = pick(o.pool);
    if (F > baseFloor + 8 && r() < 0.5) name = 'drop';
    modules[name]();
    last = name;

    if (portalSet.has(i)) {
      // A portal gate on a short pad, then the next section past a wide void.
      slab(x, 8, F);
      const gate = { x: x + 3, y: F, w: 3, h: 9 };
      x += 8 + 14;
      const nextF = sky ? F : Math.max(MIN_FLOOR, Math.min(MAX_FLOOR, baseFloor + rint(0, 4)));
      slab(x, 10, nextF);
      const target = { x: x + 3, y: nextF };
      portals.push({ ...gate, target, respawn: { ...target } });
      F = nextF;
      x += 10;
    } else if (every > 0 && (i + 1) % every === 0 && i < o.length - 2) {
      // Checkpoint on its own short pad so it never shares ground with a spike.
      slab(x, 6, F);
      checkpoints.push({ x: x + 1, y: F, w: 4, h: 8 });
      x += 6;
    }
  }

  if (o.finale) {
    const next = o.finale({
      x, floor: F, platforms: plats, collectibles: cols, portals,
      ground: (x0, w, top) => slab(x0, w, top, false),
    });
    x = next.x;
    F = next.floor;
  }

  // Goal: a flat approach, a big staircase, a drop, then the gate on the run-out.
  slab(x, 6, F);
  x += 6;
  if (!sky) {
    const n = 6;
    for (let k = 1; k <= n; k++) slab(x + (k - 1), 1, F + k, false);
    x += n;
    slab(x, 2, F + n, false);
    coin(x + 1, F + n + 2);
    x += 2;
  } else {
    x += 3;
  }
  const finW = 18;
  slab(x, finW, F);
  const finish = { x: x + 8, y: F, w: 4, h: 8 };
  cols.push({ x: x + 4, y: F + 1.5, kind: 'coin' }, { x: x + 5.5, y: F + 1.5, kind: 'coin' });
  cols.push({ x: finish.x + 2, y: F + 5, kind: 'shard' });
  x += finW;

  const width = Math.ceil(x + 8);
  const top = Math.max(...plats.map((p) => p.y + p.h));
  const height = Math.ceil(Math.max(top + 12, 30));
  const minY = Math.min(...plats.map((p) => p.y));
  const killY = sky ? minY - 8 : -4;
  return { platforms: plats, collectibles: cols, checkpoints, portals, start, finish, width, height, killY };
}
