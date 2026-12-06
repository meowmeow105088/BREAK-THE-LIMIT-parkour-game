// BREAK THE LIMIT - lethal spike placement.
//
// Level data (the JSON regions, the random courses and the race course) authors
// spikes as `hazard` boxes at `slab.y + 0.3`, which is INSIDE the slab's mass:
// the walkable face of a slab is its top (y + h, Y-up), so those spikes were
// buried, harmless decoration. This pass moves every spike onto the surface it
// belongs to and turns it into a lethal, non-solid sensor (see Game.checkHazards).
//
// It keeps every course fair:
//   * a spike only goes where there is >= CLEAR_ABOVE units of open space over
//     the surface (so it can always be jumped);
//   * it stays EDGE_MARGIN units in from both ends of its slab, so there is
//     always ground to land on before and to take off from after it;
//   * it is at most MAX_WIDTH wide (a running jump clears ~6u), and spikes on
//     one surface keep MIN_GAP of landing room between them;
//   * it never sits under the start, a checkpoint, the finish or a portal
//     landing point.
// Spikes that cannot meet these rules are dropped.

import type { LevelPlatform } from './LevelLoader';

const SURFACE_KINDS = new Set(['ground', 'platform', 'block']);
const CLEAR_ABOVE = 3.2;
const EDGE_MARGIN = 2;
const MAX_WIDTH = 3.2;
const MIN_WIDTH = 0.8;
const SPIKE_H = 1;
const SAFE_PAD = 2.5; // half-width of the spike-free zone around a spawn point
const MIN_GAP = 2.2; // landing room between two spikes on the same surface

export interface SafeSpot {
  x: number; // centre x
  y: number; // feet y
}

type Box = { x: number; y: number; w: number; h: number; kind?: string };

const overlapX = (a: Box, x0: number, x1: number) => a.x < x1 && a.x + a.w > x0;

/** Returns a new platform list with every hazard re-seated as a fair, lethal spike. */
export function placeHazards(platforms: LevelPlatform[], safe: SafeSpot[]): LevelPlatform[] {
  const solids = platforms.filter((p) => SURFACE_KINDS.has(p.kind ?? 'block') || p.kind === 'wall');
  const out: LevelPlatform[] = [];
  const placed: Box[] = [];

  for (const p of platforms) {
    if (p.kind !== 'hazard') {
      out.push(p);
      continue;
    }
    // The slab this spike was authored on: a surface the spike's box overlaps
    // (or touches). Prefer the one whose top is highest - for the stacked
    // `platform + ground` pairs that is the real walkable face.
    const host = solids
      .filter((s) => SURFACE_KINDS.has(s.kind ?? 'block'))
      .filter((s) => overlapX(s, p.x, p.x + p.w) && p.y < s.y + s.h + 0.01 && p.y + p.h > s.y - 0.01)
      .sort((a, b) => b.y + b.h - (a.y + a.h))[0];
    if (!host) continue; // a floating decoration with no surface - drop it

    // Walk up the stack: if other solids sit flush on the host over this x range,
    // the real surface is their top.
    let top = host.y + host.h;
    for (let guard = 0; guard < 8; guard++) {
      const above = solids.find(
        (s) => SURFACE_KINDS.has(s.kind ?? 'block') && overlapX(s, p.x, p.x + p.w) && Math.abs(s.y - top) < 0.05
      );
      if (!above) break;
      top = above.y + above.h;
    }

    // Clamp into the slab with a landing margin at both ends, and cap the width.
    const lo = host.x + EDGE_MARGIN;
    const hi = host.x + host.w - EDGE_MARGIN;
    let x0 = Math.max(p.x, lo);
    let x1 = Math.min(p.x + p.w, hi);
    if (x1 - x0 > MAX_WIDTH) {
      const c = (x0 + x1) / 2;
      x0 = c - MAX_WIDTH / 2;
      x1 = c + MAX_WIDTH / 2;
    }
    if (x1 - x0 < MIN_WIDTH) continue;

    // Open space above (walls and slabs both count as blockers).
    const blocked = solids.some(
      (s) => overlapX(s, x0 - 0.5, x1 + 0.5) && s.y + s.h > top + 0.05 && s.y < top + CLEAR_ABOVE
    );
    if (blocked) continue;

    // Never under a spawn point.
    if (safe.some((q) => Math.abs(q.y - top) < 7 && x0 < q.x + SAFE_PAD && x1 > q.x - SAFE_PAD)) continue;

    // No stacked duplicates, and always room to land between two spikes.
    if (placed.some((q) => Math.abs(q.y - top) < 0.05 && q.x < x1 + MIN_GAP && q.x + q.w > x0 - MIN_GAP)) continue;

    const spike: LevelPlatform = { ...p, x: x0, y: top, w: x1 - x0, h: SPIKE_H, kind: 'hazard' };
    placed.push(spike);
    out.push(spike);
  }
  return out;
}

/** Spawn points of a level that must stay spike-free. */
export function safeSpotsOf(data: {
  start: { x: number; y: number };
  finish: { x: number; y: number; w: number };
  checkpoints?: { x: number; y: number; w: number }[];
  checkpoint?: { x: number; y: number; w: number };
  portals?: { target: { x: number; y: number }; respawn: { x: number; y: number } }[];
}): SafeSpot[] {
  const spots: SafeSpot[] = [{ x: data.start.x + 0.5, y: data.start.y }];
  spots.push({ x: data.finish.x + data.finish.w / 2, y: data.finish.y });
  for (const c of data.checkpoints ?? (data.checkpoint ? [data.checkpoint] : [])) {
    spots.push({ x: c.x + c.w / 2, y: c.y });
  }
  for (const pt of data.portals ?? []) {
    spots.push({ x: pt.target.x, y: pt.target.y }, { x: pt.respawn.x, y: pt.respawn.y });
  }
  return spots;
}
