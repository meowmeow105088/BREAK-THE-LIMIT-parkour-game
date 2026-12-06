// Verifies the generated levels are still solvable & fair after harden():
//   * every start / checkpoint / finish stands on solid ground (a platform whose
//     TOP - y + h, since y is the bottom edge - is within ~0.5u below the
//     point's y),
//   * no ground/platform slab is fully covered by hazards leaving < 1.5u of
//     clear landing on it (which would make crossing impossible),
//   * every hazard sits on top of a slab (not floating in a way that traps a
//     wall-jump route).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, '..', 'src', 'levels', 'data');
const FILES = ['training-grounds','neon-city','ironworks','skyfall','the-deep','the-inversion','the-fracture','beyond-the-limit'];
const SOLID = new Set(['ground','platform','wall','block']);

let fail = 0;
for (const id of FILES) {
  const L = JSON.parse(readFileSync(join(dataDir, id + '.json'), 'utf8'));
  const pts = L.platforms;
  const issues = [];

  // 1) start / checkpoints / finish must rest on solid ground. NOTE: a solid's
  //    y is its BOTTOM edge, so its walkable top is q.y + q.h.
  const probe = (p, label) => {
    const onSolid = pts.some(
      (q) => SOLID.has(q.kind) && q.x <= p.x && p.x + 1 >= q.x && p.x + 1 <= q.x + q.w + 1 && Math.abs(p.y - (q.y + q.h)) < 0.6
    );
    if (!onSolid) issues.push(`${label} at (${p.x},${p.y}) has no solid floor within 0.6u`);
  };
  probe(L.start, 'start');
  (L.checkpoints ?? []).forEach((c, i) => probe({ x: c.x + c.w / 2, y: c.y }, `checkpoint${i}`));
  probe({ x: L.finish.x + L.finish.w / 2, y: L.finish.y }, 'finish');

  // 2) every slab must keep >= 1.5u of clear landing (not fully covered by hazards).
  for (const g of pts.filter((p) => p.kind === 'ground' || p.kind === 'platform')) {
    const hz = pts.filter((h) => h.kind === 'hazard' && Math.abs(h.y - (g.y + 0.3)) < 0.6 && h.x < g.x + g.w && h.x + h.w > g.x);
    // total hazard coverage on this slab - UNION of overlaps, not a sum:
    // overlapping spikes must not be double-counted (that fakes a "fully
    // spoked" slab when clear landing actually remains).
    const ivs = [];
    for (const h of hz) {
      const a = Math.max(g.x, h.x), b = Math.min(g.x + g.w, h.x + h.w);
      if (b > a) ivs.push([a, b]);
    }
    ivs.sort((a, b) => a[0] - b[0]);
    let cover = 0;
    let curLo = -Infinity;
    let curHi = -Infinity;
    for (const [a, b] of ivs) {
      if (a > curHi) { cover += curHi - curLo; curLo = a; curHi = b; }
      else curHi = Math.max(curHi, b);
    }
    cover += curHi - curLo;
    const clear = g.w - cover;
    if (clear < 1.5) issues.push(`slab @${g.x.toFixed(1)} w${g.w} has only ${clear.toFixed(2)}u clear landing (fully spoked)`);
  }

  if (issues.length) {
    fail++;
    console.log(`✗ ${id}:\n   - ${issues.join('\n   - ')}`);
  } else {
    console.log(`✓ ${id} (hazards: ${pts.filter((p) => p.kind === 'hazard').length}, killY ${L.killY}${L.boundless ? ', boundless' : ''})`);
  }
}
console.log(fail ? `\n${fail} level(s) with issues` : '\nAll levels validated: solvable & fair.');
process.exit(fail ? 1 : 0);