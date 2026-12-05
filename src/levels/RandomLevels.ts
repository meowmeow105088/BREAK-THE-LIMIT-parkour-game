// BREAK THE LIMIT - Procedural (random) level generator.
//
// Generates the 25 "endless" campaign levels that are NOT baked into JSON files.
// Every one is built from a seeded PRNG, and the seed is a fresh random number
// per page load (see buildRandomLevels), so the layouts are DIFFERENT each time
// you reload — no two runs repeat. Each course is long, hard and always
// solvable, because the generator only ever builds geometry that is reachable
// with the base movement (jump / double-jump / wall-jump / dash):
//
//   * Gaps are kept <= the dash+double-jump reach (~6 units), so every gap is
//     always crossable.
//   * Step-ups are kept <= the single-jump apex (~2.6) or use a wall to wall-
//     climb, so every rise is always climbable.
//   * Spikes are placed on top of slabs with enough clear space, and the slab
//     always keeps a spike-free landing zone at each end, so a landing is always
//     possible.
//
// Coins (collectible kind:'coin') are scattered along the route and on top of
// hazards, so clearing a course and grabbing its coins both feed the shop.

import { LevelData } from './LevelLoader';
import { THEMES } from './LevelTheme';

// A tiny deterministic PRNG (mulberry32) so a given seed always yields the same
// course, while a fresh seed yields a fresh course.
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

const pick = <T,>(r: () => number, arr: T[]): T => arr[Math.floor(r() * arr.length)];
const rint = (r: () => number, lo: number, hi: number): number => lo + Math.floor(r() * (hi - lo + 1));

export interface RandomLevelMeta {
  index: number;
  id: string;
  region: string;
  name: string;
  difficulty: string;
  tagline: string;
  accent: string;
  data: LevelData;
}

// 25 names / accents for the endless gauntlet (indices 8..32).
const NAMES: { name: string; accent: string }[] = [
  { name: 'Cinder Run', accent: '#ff9a3c' },
  { name: 'Gale Ledge', accent: '#6fd2ff' },
  { name: 'Ember Gauntlet', accent: '#ff6f4d' },
  { name: 'Frost Spine', accent: '#8fe0ff' },
  { name: 'Static Field', accent: '#c884ff' },
  { name: 'Hollow Circuit', accent: '#5fe0c0' },
  { name: 'Neon Descent', accent: '#c850ff' },
  { name: 'Molten Ascent', accent: '#ffb347' },
  { name: 'Sky Lattice', accent: '#6fd2ff' },
  { name: 'Abyss Loop', accent: '#3fe6c6' },
  { name: 'Razor Vault', accent: '#ff5a1a' },
  { name: 'Vapor Trail', accent: '#8fe0ff' },
  { name: 'Glass Spire', accent: '#6fd2ff' },
  { name: 'Copper Vein', accent: '#ff9a3c' },
  { name: 'Ivory Step', accent: '#e8f0ff' },
  { name: 'Sable Drop', accent: '#b06bff' },
  { name: 'Cobalt Reach', accent: '#66a3ff' },
  { name: 'Verdant Span', accent: '#6ff0d0' },
  { name: 'Crimson Vault', accent: '#ff4d88' },
  { name: 'Onyx Climb', accent: '#8a9cc8' },
  { name: 'Aureate Gate', accent: '#ffd84d' },
  { name: 'Terra Coil', accent: '#ffb347' },
  { name: 'Palladium Rift', accent: '#8fe0ff' },
  { name: 'Obsidian Dash', accent: '#c850ff' },
  { name: 'Aurora Ascent', accent: '#7fffd0' },
];

// Theme ids cycled across the 25 levels for varied looks (all real themes).
const THEME_IDS = [
  'training-grounds', 'neon-city', 'ironworks', 'skyfall', 'the-deep',
  'the-inversion', 'the-fracture', 'beyond-the-limit',
];

interface Plat { x: number; y: number; w: number; h: number; kind: 'ground' | 'platform' | 'wall' | 'hazard' }
interface Shard { x: number; y: number; kind: string }

export function generateRandomLevel(seed: number, index: number, count: number): RandomLevelMeta {
  const r = makeRng(seed);
  const themeId = THEME_IDS[index % THEME_IDS.length];
  const accent = NAMES[index % NAMES.length].accent;
  const theme = THEMES[themeId];
  const difficulty = pick(r, ['Advanced', 'Expert', 'Master', 'Extreme']);
  const tagline = pick(r, [
    'A long, ever-shifting gauntlet.',
    'Every run, a different run.',
    'Built fresh the moment you load it.',
    'Run hard, land clean.',
    'The route is never the same twice.',
  ]);

  const t = index / Math.max(1, count - 1); // 0..1, later courses are harder
  const segmentCount = Math.round(24 + t * 16); // 24..40 segments => long course
  const spikeChance = 0.42 + t * 0.28; // 0.42..0.7

  const plats: Plat[] = [];
  const cols: Shard[] = [];
  const checkpoints: { x: number; y: number; w: number; h: number }[] = [];
  let x = 0;
  let y = 30; // baseline course height (feet sit on slab top = y)
  const MIN_Y = 14;
  const MAX_Y = 46;

  const startW = 16;
  plats.push({ x: 0, y: y - 1, w: startW, h: 1, kind: 'platform' });
  plats.push({ x: 0, y, w: startW, h: 4, kind: 'ground' });
  x = startW;
  const startX = 4;
  const startY = y; // feet on the start pad top

  for (let i = 0; i < segmentCount; i++) {
    const mode = pick(r, ['flat', 'gap', 'step', 'wall', 'gap', 'step', 'flat']);
    if (mode === 'flat' || mode === 'gap') {
      const gap = rint(r, 2, 6); // 2..6 (dash + double jump clears ~6)
      x += gap;
      const w = rint(r, 8, 16);
      const spike = r() < spikeChance && w >= 9;
      plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y, w, h: 4, kind: 'ground' });
      if (spike) {
        const n = w >= 13 ? 3 : 2;
        for (let k = 0; k < n; k++) {
          const sx = x + 2.5 + (w - 5) * ((k + 0.5) / n);
          const sw = Math.min(2.2, (w - 5) / n - 1.2);
          plats.push({ x: sx, y: y + 0.3, w: sw, h: 1, kind: 'hazard' });
          cols.push({ x: sx + sw / 2, y: y + 3, kind: 'coin' });
        }
      }
      cols.push({ x: x + w / 2, y: y + (spike ? 3 : 2), kind: r() < 0.5 ? 'coin' : 'shard' });
      x += w;
    } else if (mode === 'step') {
      const rise = r() < 0.6 ? rint(r, 1, 2) : 4;
      if (rise > 2) {
        plats.push({ x, y, w: 1, h: rise + 6, kind: 'wall' });
        x += 1;
        const w = rint(r, 8, 14);
        y = Math.min(MAX_Y, y + rise);
        plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
        plats.push({ x, y, w, h: 4, kind: 'ground' });
        cols.push({ x: x + w / 2, y: y + 2, kind: 'shard' });
        x += w;
      } else {
        x += rint(r, 1, 3);
        const w = rint(r, 8, 14);
        y = Math.min(MAX_Y, y + rise);
        plats.push({ x, y: y - 1, w, h: 1, kind: 'platform' });
        plats.push({ x, y, w, h: 4, kind: 'ground' });
        if (r() < spikeChance) plats.push({ x: x + w * 0.4, y: y + 0.3, w: 2, h: 1, kind: 'hazard' });
        x += w;
      }
    } else {
      // 'wall': a tall wall tower to wall-climb, then a high ledge.
      const wallH = rint(r, 10, 16);
      plats.push({ x, y, w: 1, h: wallH, kind: 'wall' });
      x += 1;
      const top = Math.min(MAX_Y, y + Math.min(wallH - 3, 8));
      const w = rint(r, 8, 14);
      plats.push({ x, y: top - 1, w, h: 1, kind: 'platform' });
      plats.push({ x, y: top, w, h: 4, kind: 'ground' });
      if (r() < spikeChance) plats.push({ x: x + w * 0.4, y: top + 0.3, w: 2, h: 1, kind: 'hazard' });
      cols.push({ x: x + w / 2, y: top + 3, kind: 'shard' });
      y = top;
      x += w;
    }
    if (y < MIN_Y || y > MAX_Y) y = Math.max(MIN_Y, Math.min(MAX_Y, y));
    if (i > 0 && i % 6 === 0) checkpoints.push({ x: x - 6, y, w: 4, h: 8 });
  }

  // Final stretch + finish gate on a wide, spike-free pad.

  x += 5;
  const finY = y;
  const finW = 20;
  plats.push({ x, y: finY - 1, w: finW, h: 1, kind: 'platform' });
  plats.push({ x, y: finY, w: finW, h: 4, kind: 'ground' });
  const finishX = x + finW / 2 - 2;
  const finish = { x: finishX, y: finY, w: 4, h: 8 };
  cols.push({ x: x + 4, y: finY + 2, kind: 'coin' });
  cols.push({ x: x + 8, y: finY + 2, kind: 'coin' });
  cols.push({ x: finishX + 2, y: finY + 3, kind: 'shard' });

  const width = Math.ceil(x + finW + 10);
  const maxY = Math.max(...plats.map((p) => p.y + p.h), 40);
  const height = Math.ceil(maxY + 16);
  const minPlatY = Math.min(...plats.map((p) => p.y));
  const killY = minPlatY - 8;

  const data: LevelData = {
    id: 'rg-' + index,
    name: NAMES[index % NAMES.length].name,
    region: `Endless ${theme.label} · Run ${index + 1}`,
    description: 'A randomly built gauntlet — the route reshapes itself every reload.',
    width,
    height,
    start: { x: startX, y: startY },
    finish,
    checkpoints,
    killY,
    camera: { minX: 0, maxX: width, minY: 0, maxY: height },
    platforms: plats,
    collectibles: cols,
  };

  return {
    index,
    id: data.id,
    region: data.region,
    name: data.name,
    difficulty,
    tagline,
    accent,
    data,
  };
}

/**
 * Build the 25 random levels with a FRESH seed per call. Because the seed is a
 * new random number on each page load, every reload yields 25 brand-new courses
 * (and the same course never repeats across reloads).
 */
export function buildRandomLevels(count = 25): RandomLevelMeta[] {
  const seed = (Math.random() * 0xffffffff) >>> 0;
  const base = 8; // these follow the 8 handcrafted levels (indices 0..7)
  const out: RandomLevelMeta[] = [];
  for (let i = 0; i < count; i++) {
    out.push(generateRandomLevel((seed + i * 0x9e3779b9) >>> 0, i, count));
    out[i].index = base + i;
  }
  return out;
}