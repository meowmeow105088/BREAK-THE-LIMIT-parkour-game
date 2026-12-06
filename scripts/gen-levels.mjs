// Generates the 8 data-driven region level JSON files into ../src/levels/data.
// Run: node scripts/gen-levels.mjs
//
// Every region is laid out as a classic side-scroller (see
// src/levels/SideScroller.ts): a ground line along the bottom of the screen with
// pits, block rows, pillars, staircases and a goal staircase at the end. Each
// region keeps its own identity through which modules it draws from:
//   1 Training Grounds : gentle ground course, boundless (no void deaths)
//   2 Neon City        : rooftop runs, conveyors, wide gaps       + 2 portals
//   3 Ironworks        : pits, pillars, movers and crumbling bridges
//   4 Skyfall          : sky course - floating islands, no ground + 3 portals
//   5 The Deep         : underground - ceilings, wall-climbs, lifts
//   6 The Inversion    : low ceiling over every stretch (gravity flip, Q)
//   7 The Fracture     : spikes, blink blocks, crumble, walls
//   8 Beyond the Limit : everything, hardest settings             + 2 portals
//
// The layouts are seeded, so re-running this script reproduces the same files.
// Spikes are authored on surfaces and re-checked for fairness at load time
// (src/levels/Hazards.ts).
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { buildCourse } from '../src/levels/SideScroller.ts';

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, '..', 'src', 'levels', 'data');

function level(meta, opts) {
  const c = buildCourse(opts);
  const out = {
    id: meta.id,
    name: meta.name,
    region: meta.region,
    description: meta.description,
    width: c.width,
    height: c.height,
    start: c.start,
    finish: c.finish,
    checkpoints: c.checkpoints,
    killY: c.killY,
    camera: { minX: 0, maxX: c.width, minY: 0, maxY: c.height },
    platforms: c.platforms,
    collectibles: c.collectibles,
  };
  if (c.portals.length) out.portals = c.portals;
  if (meta.boundless) out.boundless = true;
  return out;
}

const LEVELS = [
  [
    'training-grounds.json',
    {
      id: 'training-grounds', name: 'The Long Gauntlet', region: 'The Training Grounds', boundless: true,
      description: 'A gentle run along the ground line: hop the pits, climb the blocks, reach the gate.',
    },
    {
      seed: 101, length: 22, difficulty: 0.15, floor: 8,
      pool: ['run', 'pit', 'pit', 'blocks', 'blocks', 'pillars', 'stairs', 'pyramid', 'spikes', 'drop', 'bounce'],
    },
  ],
  [
    'neon-city.json',
    {
      id: 'neon-city', name: 'Rooftop Rush', region: 'Neon City',
      description: 'Sprint the neon rooftops, ride the belts and leap the gaps, then take the portals up-town.',
      },
    {
      seed: 202, length: 24, difficulty: 0.4, portalsAfter: [7, 15],
      pool: ['pit', 'pit', 'run', 'blocks', 'conveyor', 'conveyor', 'spikes', 'stairs', 'drop', 'oneway', 'pillars'],
    },
  ],
  [
    'ironworks.json',
    {
      id: 'ironworks', name: 'Molten Floor', region: 'The Ironworks',
      description: 'A factory floor of pits and pistons: ride the movers, cross the crumbling bridges.',
    },
    {
      seed: 303, length: 24, difficulty: 0.5,
      pool: ['pit', 'pillars', 'pillars', 'mover', 'mover', 'crumble', 'spikes', 'pyramid', 'stairs', 'drop', 'lift'],
    },
  ],
  [
    'skyfall.json',
    {
      id: 'skyfall', name: 'Island Chain', region: 'Skyfall',
      description: 'No ground at all - hop a chain of floating islands, and take the portals across the void.',
    },
    {
      seed: 404, length: 24, difficulty: 0.55, sky: true, floor: 14, portalsAfter: [5, 11, 17],
      pool: ['pit', 'pit', 'blocks', 'mover', 'crumble', 'blink', 'spikes', 'bounce', 'oneway', 'drop'],
    },
  ],
  [
    'the-deep.json',
    {
      id: 'the-deep', name: 'The Labyrinth', region: 'The Deep',
      description: 'Underground tunnels under a low rock ceiling, broken by shafts you have to wall-climb.',
    },
    {
      seed: 505, length: 24, difficulty: 0.6, ceiling: 8,
      pool: ['pit', 'spikes', 'pillars', 'wall', 'wall', 'lift', 'mover', 'drop', 'run', 'crumble'],
    },
  ],
  [
    'the-inversion.json',
    {
      id: 'the-inversion', name: 'Gravity Chamber', region: 'The Inversion',
      description: 'A chamber with a ceiling over every stretch - flip gravity (Q) to run along the roof.',
    },
    {
      seed: 606, length: 24, difficulty: 0.65, ceiling: 6,
      pool: ['pit', 'pit', 'spikes', 'spikes', 'pillars', 'ice', 'conveyor', 'blink', 'crumble', 'mover'],
    },
  ],
  [
    'the-fracture.json',
    {
      id: 'the-fracture', name: 'No-Stop Run', region: 'The Fracture',
      description: 'Spikes, phasing blocks and crumbling ground in one continuous chain - keep the combo alive.',
    },
    {
      seed: 707, length: 28, difficulty: 0.8,
      pool: ['spikes', 'spikes', 'spikes', 'spikes', 'run', 'blink', 'blink', 'crumble', 'wall', 'pit', 'pillars', 'blocks', 'pyramid', 'drop', 'ice'],
    },
  ],
  [
    'beyond-the-limit.json',
    {
      id: 'beyond-the-limit', name: 'The Impossible Run', region: 'Beyond the Limit',
      description: 'Every hazard in the game at full speed, two portals, and one last staircase to the gate.',
    },
    {
      seed: 808, length: 32, difficulty: 1, portalsAfter: [10, 21],
      pool: [
        'spikes', 'spikes', 'spikes', 'spikes', 'run', 'pit', 'blocks', 'pillars', 'pillars', 'wall', 'mover', 'lift', 'crumble', 'bounce',
        'ice', 'conveyor', 'oneway', 'blink', 'pyramid', 'drop',
      ],
    },
  ],
];

for (const [file, meta, opts] of LEVELS) {
  const L = level(meta, opts);
  writeFileSync(join(dataDir, file), JSON.stringify(L, null, 2) + '\n');
  const hz = L.platforms.filter((p) => p.kind === 'hazard').length;
  console.log(
    'wrote', file, 'w', L.width, 'h', L.height, 'plats', L.platforms.length, 'hazards', hz,
    'cps', L.checkpoints.length, 'portals', (L.portals || []).length, 'coins+shards', L.collectibles.length,
  );
}
console.log('done', LEVELS.length, 'levels');
