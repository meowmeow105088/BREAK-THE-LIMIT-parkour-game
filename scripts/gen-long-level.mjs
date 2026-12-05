// Generates the long parkour course (test-level.json).
// Run: node scripts/gen-long-level.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'src', 'levels', 'data', 'test-level.json');

// All gaps are tuned to the real physics (single jump ~2.6u, double jump ~5.4u,
// dash ~4.3u horizontal, wall-jump vertical ~2.6u) and sized to be HARD but
// clearable: ledges need run-jumps, islands/dash gaps need double-jumps or dashes,
// and the tall walls demand a wall-run + wall-jump chain.
const P = [];
const C = [];
const add = (x, y, w, h, kind) => P.push({ x, y, w, h, kind });
const shard = (x, y) => C.push({ x, y, kind: 'shard' });
const cp = (x, y, w = 10, h = 6) => { add(x, y, w, h, 'ground'); return { x, y, w, h }; };

const N = 25; // number of checkpoints
let x = 0, y = 0;
const checkpoints = [];

// Start plaza.
add(0, 0, 24, 6, 'ground');
shard(10, 3);

for (let i = 0; i < N; i++) {
  const kind = ['ledges', 'wallclimb', 'islands', 'hazard', 'dash', 'tower'][i % 6];
  const cx = x + 15, cy = y; // checkpoint plaza

  switch (kind) {
    case 'ledges': {
      let lx = x + 26, ly = y, ly2 = y;
      for (let j = 0; j < 5; j++) {
        const w = 6, h = 4;
        add(lx, ly, w, h, j % 2 === 0 ? 'ground' : 'platform');
        if (j % 2 === 1) shard(lx + w / 2, ly + 3.5); // reward on the tricky hops
        lx += w + 5; // 5u gaps -> need a committed run-jump
        ly += 3; // steeper climb, double-jump territory
      }
      // Tall wall to wall-climb out of the ledge run (needs a wall-jump chain).
      const wx = lx + 5, wy = ly;
      add(wx, wy, 6, 24, 'wall');
      add(wx - 6, wy + 2, 10, 4, 'platform'); // narrow step-up ledge before the wall
      shard(wx + 3, wy + 12);
      x = wx + 6; y = wy;
      break;
    }
    case 'wallclimb': {
      const wx = x + 24, wy = y;
      add(wx, wy, 6, 26, 'wall'); // tall: must wall-run + wall-jump
      shard(wx + 3, wy + 12);
      add(wx + 10, wy + 20, 8, 4, 'platform'); // small landing high up
      shard(wx + 14, wy + 23);
      x = wx + 10; y = wy + 20;
      break;
    }
    case 'islands': {
      let ix = x + 26, iy = y + 5;
      for (let j = 0; j < 4; j++) {
        const w = 4, h = 4; // narrow islands
        add(ix, iy, w, h, 'platform');
        shard(ix + w / 2, iy + 3.5);
        ix += w + 6; // 6u gaps -> double-jump required
        iy += 3; // steeper
      }
      x = ix - 6; y = iy;
      break;
    }
    case 'hazard': {
      // A real energy gap: jump over a wide hazard field with shards on the safe side.
      const hx = x + 26, hy = y + 2;
      add(hx, hy, 18, 2, 'hazard');
      add(hx - 6, hy, 6, 2, 'ground'); // take-off ledge
      add(hx + 18, hy, 6, 2, 'ground'); // landing ledge
      shard(hx - 3, hy + 4);
      shard(hx + 21, hy + 4);
      x = hx + 18; y = hy;
      break;
    }
    case 'dash': {
      // Dash gauntlet: a chain of small islands over a wide void, each hop needs a dash.
      let dx = x + 26, dy = y + 2;
      for (let j = 0; j < 3; j++) {
        add(dx, dy, 5, 4, 'platform');
        if (j > 0) shard(dx + 2.5, dy + 3.5);
        dx += 5 + 6; // 6u gaps -> dash required
        dy += 1;
      }
      x = dx - 6; y = dy;
      break;
    }
    case 'tower': {
      const wx = x + 24, wy = y;
      add(wx, wy, 6, 30, 'wall'); // very tall: wall-run + wall-jump chain
      shard(wx + 3, wy + 15);
      add(wx + 10, wy + 22, 8, 4, 'platform'); // top landing
      shard(wx + 14, wy + 25);
      x = wx + 10; y = wy + 22;
      break;
    }
  }

  // Checkpoint plaza at the end of each section.
  const plazaW = 12, plazaH = 6;
  add(x, y, plazaW, plazaH, 'ground');
  checkpoints.push({ x: x, y: y, w: 4, h: 8 }); // beacon at plaza center
  x += plazaW;
  y += 1; // gentle ascending drift
}

// Final finish plaza.
const fx = x + 4, fy = y;
add(fx, fy, 18, 10, 'ground');
shard(fx + 9, fy + 4);
const finish = { x: fx + 8, y: fy, w: 4, h: 8 };

// Level bounds.
const width = Math.ceil(fx + 18) + 4;
const height = Math.max(...P.map(p => p.y + p.h)) + 20;

const level = {
  id: 'neon-ascent',
  name: 'Neon Ascent — The Long Gauntlet',
  region: 'The Ascent',
  description: 'A 25-checkpoint neon parkour gauntlet: ledges, wall-climbs, floating islands, energy gaps, dash runs, and wall-run towers — all the way to the goal gate.',
  width,
  height,
  start: { x: 4, y: 6 },
  finish,
  checkpoints,
  killY: -8,
  camera: { minX: 0, maxX: width, minY: 0, maxY: height },
  platforms: P,
  collectibles: C,
};

writeFileSync(OUT, JSON.stringify(level, null, 2) + '\n');
console.log('Wrote', OUT);
console.log('platforms:', P.length, '| collectibles:', C.length, '| checkpoints:', checkpoints.length, '| width:', width, '| height:', height);
console.log('finish:', JSON.stringify(finish));
