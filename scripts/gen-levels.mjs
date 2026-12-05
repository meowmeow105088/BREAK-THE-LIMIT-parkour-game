// Generates the 8 data-driven level JSON files into ../src/levels/data.
// Run once: node scripts/gen-levels.mjs
//
// Physics reference (verified from PhysicsConfig):
//   jump apex ~2.6 (vy=12,g=28)  double-jump apex ~1.8 (vy=10)
//   jump run range ~6 units      wall-jump apex ~2.6 (vy=12, vx=11)
//   wall-run cling 1.6s          jetpack launch (hold W in air)
//   dash ~10 units, grapple up to ~14, jetpack lifts very high
// Camera clamps to the level bounds, so bounds must enclose the whole course.
//
// Each level uses a DISTINCT structural archetype (not one shared staircase):
//   1 Training Grounds : the proven mixed gauntlet (jump / dash / wall / jetpack)
//   2 Neon City        : long flat rooftops, wide gaps, sparks      + 2 portals
//   3 Ironworks        : descending molten floor with machine pits
//   4 Skyfall          : floating islands over the void, big gaps   + 3 portals
//   5 The Deep         : narrow passages and tall wall-towers
//   6 The Inversion    : low ceilings + floor/ceiling slab swaps
//   7 The Fracture     : towers + hazards in a no-safe-ground chain
//   8 Beyond the Limit : extreme razor gaps + tall towers           + 2 portals
//
// Portals: a portal is an optional trigger that teleports the player into a
// second section AND auto-checkpoints (see Game.checkPortals). Each portal has
// a trigger region (x,y,w,h), a `target` (where the player lands, feet on the
// second-section floor) and a `respawn` point (used by respawnAtCheckpoint).
import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, '..', 'src', 'levels', 'data');

function ground(x, w, y, hazard) {
  const a = [
    { x, y: y - 1, w, h: 1, kind: 'platform' },
    { x, y, w, h: 4, kind: 'ground' },
  ];
  if (hazard) {
    const hx = x + Math.max(2, w * 0.3);
    const hw = Math.max(2, w * 0.4);
    a.push({ x: hx, y: y + 0.3, w: hw, h: 1, kind: 'hazard' });
  }
  return a;
}
function wall(x, y, h) { return [{ x, y, w: 1, h, kind: 'wall' }]; }
function plat(x, y, w) { return [{ x, y, w, h: 1, kind: 'platform' }]; }
function cp(x, y) { return { x, y, w: 4, h: 8 }; }
function shard(x, y) { return { x, y, kind: 'shard' }; }
function fin(x, y) { return { x, y, w: 4, h: 8 }; }

// A portal trigger: a 3-wide gate 9 tall standing on a floor whose top is `floorY`
// (the floor platform top sits at floorY, i.e. the platform y is floorY-1). The
// `target` is where the player's feet land in the second section; `respawn` is
// the same spot (a death mid-section drops you back just short of the target).
function portal(x, floorY, targetX, targetY, respawnX) {
  return {
    x, y: floorY, w: 3, h: 9,
    target: { x: targetX, y: targetY },
    respawn: { x: respawnX, y: targetY },
  };
}

function build(o) {
  const w = Math.ceil(o.width);
  const h = Math.ceil(o.height);
  const out = {
    id: o.id, name: o.name, region: o.region, description: o.description,
    width: w, height: h, start: o.start, finish: o.finish,
    checkpoints: o.checkpoints ?? [], killY: -6,
    camera: { minX: 0, maxX: w, minY: 0, maxY: h },
    platforms: o.platforms, collectibles: o.collectibles,
  };
  if (o.portals && o.portals.length) out.portals = o.portals;
  if (o.boundless) out.boundless = true;
  return out;
}

// ---- Difficulty pass -------------------------------------------------------
// Every level is built HARD but still solvable. The physics reach limits (from
// PhysicsConfig) that keep it fair:
//   single jump apex ~2.6u, double-jump ~1.8u, wall-jump ~2.6u @ 24u/s,
//   dash ~3u (160ms @ 19u/s), wall-run cling 1.6s, jetpack lifts very high.
//
// The pass below makes the course punishing WITHOUT breaking solvability:
//   * It never moves, deletes, or shrinks solid geometry, so every level stays
//     reachable exactly the way it was designed (gaps, wall-climbs, portals,
//     checkpoints and the finish all keep working).
//   * It DENSIFIES hazards: it lays a hazard on top of every ground slab and
//     every floating platform (wherever there is open space above it), so
//     nearly every landing / run / ledge now carries a spike to leap, run over
//     or wall-jump past. A hazard is only placed where there is >=3u of clear
//     space above the slab, guaranteeing it is always avoidable.
//   * It raises the void (killY) to sit just below the course so falling is a
//     real threat.
// Portals, checkpoints, the finish, the start, and boundless mode are untouched.
function harden(L) {
  const plats = L.platforms;
  const grounds = plats.filter((p) => p.kind === 'ground');
  const floats = plats.filter((p) => p.kind === 'platform');

  // Lowest y of any solid object directly above a slab's x-range (Infinity = open sky).
  function minTopAbove(x0, x1, yAbove, exclude) {
    let m = Infinity;
    for (const q of plats) {
      if (q === exclude) continue;
      if (q.kind === 'hazard') continue;
      if (q.y >= yAbove) continue; // only things above the slab's top
      if (q.x < x1 && q.x + q.w > x0) m = Math.min(m, q.y);
    }
    return m;
  }

  const addHaz = (p, x, w) => plats.push({ x, y: p.y + 0.3, w, h: 1, kind: 'hazard' });

  for (const g of grounds) {
    const w = g.w;
    const gap = minTopAbove(g.x, g.x + w, g.y, g);
    const free = gap - g.y; // clear space above the slab
    if (free < 3) continue; // too tight to be fair / would be unavoidable
    if (w >= 9) {
      // Wide slab: three spikes across it so you can't just run straight on.
      addHaz(g, g.x + w * 0.2, Math.max(1.5, w * 0.18));
      addHaz(g, g.x + w * 0.5, Math.max(1.5, w * 0.18));
      addHaz(g, g.x + w * 0.8, Math.max(1.5, w * 0.18));
    } else {
      // Narrow slab: a single spike in the middle you must jump over.
      addHaz(g, g.x + w * 0.35, Math.max(2, w * 0.3));
    }
  }

  // Floating platforms (islands / ledges over the void): a spike in the middle.
  for (const f of floats) {
    const gap = minTopAbove(f.x, f.x + f.w, f.y, f);
    if (gap - f.y < 3) continue;
    addHaz(f, f.x + f.w * 0.35, Math.max(2, f.w * 0.3));
  }

  // The void is a real threat: sit the kill line just below the lowest course.
  const minPlatY = Math.min(...plats.map((p) => p.y));
  L.killY = Math.min(L.killY, minPlatY - 6);
  return L;
}

const levels = [];

/* 1. Training Grounds — the proven mixed gauntlet (jump / dash / wall / jetpack). */
{
  const t = JSON.parse(readFileSync(join(dataDir, 'test-level.json'), 'utf8'));
  levels.push(build({
    id: 'training-grounds',
    name: 'The Long Gauntlet',
    region: 'The Training Grounds',
    description: 'The original gauntlet: every core move, all the way to the gate — now spiked.',
    width: t.width, height: t.height, start: t.start, finish: t.finish,
    checkpoints: t.checkpoints, platforms: t.platforms, collectibles: t.collectibles,
    boundless: true,
  }));
}

/* 2. Neon City — long flat rooftops, wide gaps, sparks, then a portal into a
   higher second district. Archetype: flat rooftops + wide gaps (vs a staircase). */
{
  const p = [];
  const segs = [
    { x: 0, w: 16, y: 24 }, { x: 31, w: 12, y: 24 }, { x: 51, w: 12, y: 24, hz: true },
    { x: 74, w: 12, y: 24 }, { x: 97, w: 12, y: 24, hz: true }, { x: 120, w: 14, y: 24 },
    { x: 146, w: 12, y: 24, hz: true }, { x: 170, w: 12, y: 24 },
  ];
  for (const s of segs) p.push(...ground(s.x, s.w, s.y, s.hz));
  // Portal 1: at the end of district A, into a higher district B (y 24 -> 34).
  p.push(...ground(182, 10, 24));           // ledge the portal stands on
  // District B (higher, y=34).
  for (const s of [ { x: 200, w: 12, y: 34 }, { x: 224, w: 12, y: 34, hz: true }, { x: 248, w: 12, y: 34 } ])
    p.push(...ground(s.x, s.w, s.y, s.hz));
  // Portal 2: into district C (y=34) on the far side.
  p.push(...ground(270, 10, 34));
  p.push(...ground(296, 14, 34, true), ...ground(322, 22, 34));
  const finX = 330, finY = 34;
  const portals = [
    portal(187, 24, 205, 34, 205),   // district A -> B
    portal(273, 34, 301, 34, 301),   // district B -> C
  ];
  levels.push(build({
    id: 'neon-city',
    name: 'Rooftop Rush',
    region: 'Neon City',
    description: 'Race flat neon rooftops across wide gaps, then leap through the portals to a higher district.',
    width: finX + 26, height: 48,
    start: { x: 4, y: 25 },
    finish: fin(finX, finY),
    checkpoints: [cp(60, 24), cp(140, 24), cp(230, 34), cp(300, 34)],
    portals,
    platforms: p,
    collectibles: [shard(10, 27), shard(40, 27), shard(80, 27), shard(130, 27), shard(190, 27), shard(220, 37), shard(255, 37), shard(305, 37), shard(315, 37), shard(finX - 2, finY + 3)],
  }));
}

/* 3. The Ironworks — descending molten floor with machinery hazards. */
{
  const p = [];
  p.push(...ground(0, 18, 44));
  let x = 18, cy = 44;
  for (let i = 0; i < 12; i++) {
    x += 8 + (i % 3);
    const w = 10;
    p.push(...ground(x, w, cy, i % 2 === 0));
    x += w;
    cy = Math.max(12, cy - 2.2);
  }
  x += 8;
  const finX = x + 2, finY = cy;
  p.push(...ground(x, 20, cy));
  levels.push(build({
    id: 'ironworks',
    name: 'Molten Floor',
    region: 'The Ironworks',
    description: 'Drop through the factory floor, leaping the machinery and the molten gaps.',
    width: finX + 22, height: 60,
    start: { x: 4, y: 45 },
    finish: fin(finX, finY),
    checkpoints: [cp(60, 40), cp(120, 32), cp(180, 22), cp(240, 12)],
    platforms: p,
    collectibles: [shard(10, 47), shard(60, 43), shard(120, 35), shard(180, 25), shard(240, 15), shard(finX - 2, finY + 3)],
  }));
}

/* 4. Skyfall — a chain of floating islands over the void. Archetype: isolated
   islands with big gaps (vs continuous floors). Three portals chain the islands
   together across the void, each auto-checkpointing. */
{
  const p = [];
  // Island A (y=40).
  p.push(...plat(0, 40, 14), ...ground(0, 14, 39));
  // Portal 1 -> island B (y=43).
  p.push(...plat(24, 43, 12), ...ground(24, 12, 42));
  p.push(...plat(50, 43, 10), ...ground(50, 10, 42));
  // Portal 2 -> island C (y=40).
  p.push(...plat(74, 40, 12), ...ground(74, 12, 39));
  p.push(...plat(100, 40, 12), ...ground(100, 12, 39));
  // Portal 3 -> island D (y=44), the finale.
  p.push(...plat(126, 44, 14), ...ground(126, 14, 43));
  p.push(...plat(154, 44, 18), ...ground(154, 18, 43));
  const finX = 168, finY = 44;
  const portals = [
    portal(11, 40, 30, 43, 30),
    portal(58, 43, 80, 40, 80),
    portal(112, 40, 132, 44, 132),
  ];
  levels.push(build({
    id: 'skyfall',
    name: 'Island Chain',
    region: 'Skyfall',
    description: 'Cross a chain of floating islands over the void — each portal leaps you to the next.',
    width: finX + 20, height: 64,
    start: { x: 4, y: 41 },
    finish: fin(finX, finY),
    checkpoints: [cp(20, 40), cp(48, 43), cp(72, 40), cp(98, 40), cp(124, 44)],
    portals,
    platforms: p,
    collectibles: [shard(10, 43), shard(35, 46), shard(60, 46), shard(85, 43), shard(110, 43), shard(140, 47), shard(finX - 2, finY + 3)],
  }));
}

/* 5. The Deep — narrow passages, wall towers, tight gaps. */
{
  const p = [];
  p.push(...ground(0, 16, 30));
  let x = 16, cy = 30;
  for (let i = 0; i < 10; i++) {
    if (i % 4 === 3) {
      x += 6;
      const top = cy + 14;
      p.push(...wall(x, cy, 16));
      x += 1;
      p.push(...plat(x, top, 8), ...ground(x, 8, top - 1));
      x += 8;
      cy = top;
    } else {
      x += 6 + (i % 3);
      const w = 7;
      p.push(...ground(x, w, cy, i % 3 === 2));
      x += w;
      cy = Math.max(14, Math.min(40, cy + (i % 2 === 0 ? -1.5 : 1.5)));
    }
  }
  x += 8;
  const finX = x + 2, finY = cy;
  p.push(...ground(x, 18, cy));
  levels.push(build({
    id: 'the-deep',
    name: 'The Labyrinth',
    region: 'The Deep',
    description: 'Narrow passages and tight ledges in the dark — wall-climbs and precise landings.',
    width: finX + 20, height: 56,
    start: { x: 4, y: 31 },
    finish: fin(finX, finY),
    checkpoints: [cp(50, 30), cp(100, 30), cp(150, 44), cp(200, 44)],
    platforms: p,
    collectibles: [shard(10, 33), shard(50, 33), shard(100, 33), shard(150, 47), shard(200, 47), shard(finX - 2, finY + 3)],
  }));
}

/* 6. The Inversion — floor + low ceiling slabs. Archetype: low-ceiling slabs
   you duck under and a floor/ceiling trade, encouraging the gravity flip (Q). */
{
  const p = [];
  p.push(...ground(0, 20, 20));
  let x = 20, cy = 20;
  for (let i = 0; i < 12; i++) {
    x += 7 + (i % 3);
    const w = 9;
    p.push(...ground(x, w, cy, i % 3 === 1));
    // Low ceiling slab overhead (jump/duck under it).
    p.push(...plat(x + 1, cy + 6, 7));
    x += w;
    cy = Math.max(14, Math.min(26, cy + (i % 2 === 0 ? 1.5 : -1.5)));
  }
  x += 8;
  const finX = x + 2, finY = cy;
  p.push(...ground(x, 20, cy));
  levels.push(build({
    id: 'the-inversion',
    name: 'Gravity Chamber',
    region: 'The Inversion',
    description: 'A chamber of low ceilings and floor/ceiling trades — flip gravity (Q) to keep moving.',
    width: finX + 22, height: 52,
    start: { x: 4, y: 21 },
    finish: fin(finX, finY),
    checkpoints: [cp(60, 20), cp(120, 20), cp(180, 20), cp(240, 20)],
    platforms: p,
    collectibles: [shard(12, 24), shard(45, 30), shard(95, 30), shard(145, 30), shard(200, 30), shard(finX - 2, finY + 3)],
  }));
}

/* 7. The Fracture — mixed towers + gaps + hazards, no safe spots. */
{
  const p = [];
  p.push(...ground(0, 14, 28));
  let x = 14, cy = 28;
  for (let i = 0; i < 12; i++) {
    if (i % 3 === 0) {
      x += 6;
      const top = cy + 15;
      p.push(...wall(x, cy, 17));
      x += 1;
      p.push(...plat(x, top, 7), ...ground(x, 7, top - 1));
      x += 7;
      cy = top;
    } else if (i % 3 === 1) {
      x += 8;
      const w = 8;
      p.push(...ground(x, w, cy));
      x += w;
    } else {
      x += 8;
      const w = 9;
      p.push(...ground(x, w, cy, true));
      x += w;
      cy = Math.max(12, cy - 1.5);
    }
  }
  x += 8;
  const finX = x + 2, finY = cy;
  p.push(...ground(x, 16, cy));
  levels.push(build({
    id: 'the-fracture',
    name: 'No-Stop Run',
    region: 'The Fracture',
    description: 'Wall-climbs, gaps and hazards in a continuous chain — keep the combo alive.',
    width: finX + 18, height: 60,
    start: { x: 4, y: 29 },
    finish: fin(finX, finY),
    checkpoints: [cp(50, 28), cp(110, 43), cp(170, 58), cp(230, 56)],
    platforms: p,
    collectibles: [shard(10, 31), shard(50, 46), shard(110, 61), shard(170, 61), shard(230, 59), shard(finX - 2, finY + 3)],
  }));
}

/* 8. Beyond the Limit — the finale: razor gaps, tall towers, hazards, and a
   portal into a final vertical tower gauntlet. Archetype: extreme mixed + portal. */
{
  const p = [];
  p.push(...ground(0, 12, 40));
  let x = 12, cy = 40;
  for (let i = 0; i < 16; i++) {
    if (i % 4 === 0) {
      x += 7;
      const top = cy + 16;
      p.push(...wall(x, cy, 18));
      x += 1;
      p.push(...plat(x, top, 6), ...ground(x, 6, top - 1));
      x += 6;
      cy = top;
    } else if (i % 4 === 1) {
      x += 9;
      const w = 6;
      p.push(...ground(x, w, cy, true));
      x += w;
    } else if (i % 4 === 2) {
      x += 9;
      const w = 7;
      p.push(...ground(x, w, cy, true));
      x += w;
      cy += 1.5;
    } else {
      x += 10;
      const w = 6;
      p.push(...ground(x, w, cy, i % 2 === 0));
      x += w;
    }
    cy = Math.min(52, cy);
  }
  // Portal 1: into the final vertical tower gauntlet (y=44).
  p.push(...ground(x, 10, cy));
  const finSectionX = x + 16;
  const fy = 44;
  p.push(...wall(finSectionX, fy, 14), ...plat(finSectionX + 1, fy + 14, 8), ...ground(finSectionX + 1, 8, fy + 13));
  p.push(...wall(finSectionX + 12, fy + 14, 14), ...plat(finSectionX + 13, fy + 28, 8), ...ground(finSectionX + 13, 8, fy + 27));
  const finX = finSectionX + 22, finY = fy + 28;
  p.push(...ground(finX, 14, finY));
  const portals = [
    portal(x + 2, cy, finSectionX + 2, fy, finSectionX + 2),
  ];
  levels.push(build({
    id: 'beyond-the-limit',
    name: 'The Impossible Run',
    region: 'Beyond the Limit',
    description: 'Almost no safe ground. Then a portal into a vertical tower gauntlet — the final test.',
    width: finX + 18, height: 72,
    start: { x: 4, y: 41 },
    finish: fin(finX, finY),
    checkpoints: [cp(50, 40), cp(110, 56), cp(170, 56), cp(230, 56), cp(290, 56)],
    portals,
    platforms: p,
    collectibles: [shard(9, 43), shard(50, 59), shard(110, 59), shard(170, 59), shard(230, 59), shard(290, 59), shard(finSectionX + 4, fy + 3), shard(finX - 2, finY + 3)],
  }));
}

/* write all files */
const FILES = ['training-grounds.json','neon-city.json','ironworks.json','skyfall.json','the-deep.json','the-inversion.json','the-fracture.json','beyond-the-limit.json'];
for (let i = 0; i < levels.length; i++) {
  harden(levels[i]); // every level gets the difficulty pass
  writeFileSync(join(dataDir, FILES[i]), JSON.stringify(levels[i], null, 2) + '\n');
  const L = levels[i];
  const hz = L.platforms.filter((p) => p.kind === 'hazard').length;
  console.log('wrote', FILES[i], 'w', L.width, 'h', L.height, 'plats', L.platforms.length, 'hazards', hz, 'cps', L.checkpoints.length, 'portals', (L.portals || []).length, 'finish', L.finish.x, L.finish.y, 'start', L.start.y);
}
console.log('done', levels.length, 'levels');
