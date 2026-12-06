// BREAK THE LIMIT - AABB collision detection & resolution.
//
// We resolve horizontal and vertical collisions SEPARATELY (GDD section 5 /
// "The prototype resolves horizontal and vertical collisions separately"). This
// is what keeps the player from getting stuck inside platforms and gives us
// clean ground / ceiling / wall-contact flags for the movement abilities.
//
// For extreme momentum we use SUB-STEPPING: if a body would travel more than a
// fraction of a solid tile in a single step, we split the movement into smaller
// steps. This is the "adaptive physics substeps" safeguard from the momentum
// cap section, so a very fast player cannot tunnel through thin platforms.

import { PhysicsBody, AABB } from './PhysicsBody';

export interface Solid {
  x: number;
  y: number;
  w: number;
  h: number;
  /** When true the solid is intangible (crumbled / blinked out) - collisions skip it. */
  disabled?: boolean;
  /** One-way platform: solid only when the body lands on top from above; bodies
   *  pass through it while moving up or sideways. */
  oneWay?: boolean;
  /** Sensor (e.g. a spike): never blocks movement; gameplay checks overlap. */
  sensor?: boolean;
}

function overlaps(a: AABB, b: AABB): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

/**
 * Move a body by (dx, dy) over the given solids, resolving axis by axis and
 * sub-stepping when the movement is large. Returns whether the body was
 * grounded / on a ceiling / against a wall after the move.
 */
export function resolveMovement(
  body: PhysicsBody,
  dx: number,
  dy: number,
  solids: Solid[],
  subStepMax: number
): void {
  // How many sub-steps to break the movement into.
  const distance = Math.hypot(dx, dy);
  let steps = 1;
  if (distance > subStepMax) {
    steps = Math.min(256, Math.ceil(distance / subStepMax));
  }
  const sdx = dx / steps;
  const sdy = dy / steps;

  body.onGround = false;
  body.onCeiling = false;
  body.wallDir = 0;

  for (let s = 0; s < steps; s++) {
    moveAxis(body, sdx, 0, solids); // X first
    moveAxis(body, 0, sdy, solids); // then Y
    if (body.onGround && body.onCeiling) break;
    if (body.onGround) break; // grounded, no vertical sub-steps needed
  }
}

function moveAxis(body: PhysicsBody, dx: number, dy: number, solids: Solid[]): void {
  const isX = dx !== 0;
  const isY = dy !== 0;
  // Bottom edge BEFORE this axis move - needed for one-way platform rules.
  const prevBottom = body.pos.y;

  // Tentative position along the moving axis.
  if (isX) body.pos.x += dx;
  else body.pos.y += dy;

  const aabb: AABB = { x: body.pos.x, y: body.pos.y, w: body.w, h: body.h };

  for (const solid of solids) {
    if (solid.disabled || solid.sensor) continue;
    if (!overlaps(aabb, solid)) continue;

    if (solid.oneWay) {
      // One-way platforms are never solid from the side or while rising; only
      // when falling onto them with the feet already at/above their top face.
      if (isX || dy > 0) continue;
      if (prevBottom < solid.y + solid.h - 0.05) continue;
    }

    if (isX) {
      if (dx > 0) {
        // moving right, push back to the left face
        body.pos.x = solid.x - body.w;
        body.vel.x = Math.min(body.vel.x, 0);
        body.wallDir = 1;
      } else if (dx < 0) {
        // moving left, push back to the right face
        body.pos.x = solid.x + solid.w;
        body.vel.x = Math.max(body.vel.x, 0);
        body.wallDir = -1;
      }
    } else if (isY) {
      if (dy > 0) {
        // moving up, hit ceiling
        body.pos.y = solid.y - body.h;
        body.vel.y = Math.min(body.vel.y, 0);
        body.onCeiling = true;
      } else if (dy < 0) {
        // moving down, landed on ground
        body.pos.y = solid.y + solid.h;
        body.vel.y = Math.max(body.vel.y, 0);
        body.onGround = true;
      }
    }
    // Re-read the box after a push so subsequent solids see the corrected pos.
    aabb.x = body.pos.x;
    aabb.y = body.pos.y;
  }
}

/** True if the body's AABB currently overlaps any solid (used for reset checks). */
export function isOverlapping(body: PhysicsBody, solids: Solid[]): boolean {
  const aabb: AABB = body.aabb;
  for (const solid of solids) {
    if (solid.sensor) continue;
    if (overlaps(aabb, solid)) return true;
  }
  return false;
}
