// BREAK THE LIMIT - Procedural (random) level generator.
//
// Generates the 25 "endless" campaign levels that are NOT baked into JSON files.
// Every one is built from a seeded PRNG, and the seed is a fresh random number
// per page load (see buildRandomLevels), so the layouts are DIFFERENT each time
// you reload — no two runs repeat. The layout is a classic side-scroller built
// by SideScroller.ts: a ground line with pits, block rows, pillars, staircases
// and the game's dynamic platforms, ending in a goal staircase. Each module only
// builds geometry that is reachable with the base movement (jump / double-jump /
// wall-jump), so every course is always solvable.
//
// Coins (collectible kind:'coin') are scattered along the route and on top of
// hazards, so clearing a course and grabbing its coins both feed the shop.

import { LevelData } from './LevelLoader';
import { THEMES } from './LevelTheme';
import { buildCourse, ModuleName } from './SideScroller';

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
  // Classic side-scroller modules; the dynamic platform types unlock
  // progressively as the campaign index rises (early courses stay classic).
  const base: ModuleName[] = [
    'run', 'pit', 'pit', 'spikes', 'spikes', 'blocks', 'pillars', 'stairs', 'pyramid', 'drop', 'wall',
  ];
  const extras: ModuleName[] = ['mover', 'crumble', 'bounce', 'ice', 'conveyor', 'oneway', 'blink', 'lift'];
  const unlocked = extras.slice(0, 3 + Math.floor(t * (extras.length - 3)));
  // Every 5th course is a sky course (floating islands, no ground line) and
  // every 7th runs under a ceiling, mirroring the region archetypes.
  const sky = index % 5 === 4;
  const ceiling = !sky && index % 7 === 6 ? 8 : 0;
  const course = buildCourse({
    seed: Math.floor(r() * 0xffffffff),
    length: Math.round(24 + t * 16), // 24..40 modules => long course
    pool: [...base, ...unlocked],
    difficulty: 0.55 + t * 0.45,
    sky,
    ceiling,
    floor: sky ? 14 : 10,
    checkpointEvery: 7,
    portalsAfter: index % 3 === 2 ? [Math.round(12 + t * 8)] : [],
  });

  const data: LevelData = {
    id: 'rg-' + index,
    name: NAMES[index % NAMES.length].name,
    region: `Endless ${theme.label} · Run ${index + 1}`,
    description: 'A randomly built gauntlet — the route reshapes itself every reload.',
    width: course.width,
    height: course.height,
    start: course.start,
    finish: course.finish,
    checkpoints: course.checkpoints,
    killY: course.killY,
    camera: { minX: 0, maxX: course.width, minY: 0, maxY: course.height },
    platforms: course.platforms as LevelData['platforms'],
    collectibles: course.collectibles,
  };
  if (course.portals.length) data.portals = course.portals;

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