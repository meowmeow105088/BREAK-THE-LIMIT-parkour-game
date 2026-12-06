// BREAK THE LIMIT - dynamic platform behaviors.
//
// The static level solids are authored in the level data; this system drives
// the DYNAMIC platform kinds (see ../levels/LevelLoader.ts):
//
//   mover    - oscillates around its authored (baseX, baseY) position and
//              CARRIES the player (a standing rider is moved by the same delta)
//   crumble  - idle -> shaking (timer once touched) -> gone (intangible) ->
//              idle again after respawnDelay, if the player is not standing there
//   blink    - solid for `on` seconds, intangible for `off`, repeating
//   bounce   - launches the player upward when they are standing on it
//   conveyor - pushes the player along X while they stand on it
//   ice      - drops the player's ground friction so they slide
//   oneway   - handled purely in the collision resolver (no per-step work)
//
// All platforms are mutated IN PLACE on the shared Platform objects, so the
// renderer (which draws level.collision.getPlatforms()) picks up motion,
// shaking and phasing for free.

import { PhysicsBody } from '../physics/PhysicsBody';
import { Platform, CollisionWorld } from '../physics/CollisionWorld';
import { MovementController } from '../player/MovementController';

export interface DynamicPlatformEvents {
  /** Fired when the player is launched by a bounce pad. */
  onBounce?(): void;
  /** Fired when a crumble platform finally breaks apart. */
  onCrumble?(): void;
}

// Friction multiplier applied while standing on an `ice` platform.
const ICE_FRICTION_SCALE = 0.04;
// Default bounce launch velocity (world units/s, Y-up).
const DEFAULT_BOUNCE = 22;
// Feet-tolerance for "the player is standing on this platform" checks.
const STAND_EPS = 0.35;

export class DynamicPlatforms {
  time = 0;

  /** Reset the phase clock to zero (used at race start so both racers'
   *  movers / blinkers share the same phase reference). */
  resetTime(): void {
    this.time = 0;
  }

  private movers: Platform[] = [];
  private crumbles: Platform[] = [];
  private blinks: Platform[] = [];

  constructor(
    private world: CollisionWorld,
    private events: DynamicPlatformEvents = {}
  ) {
    for (const p of world.getPlatforms()) {
      switch (p.kind) {
        case 'mover':
          p.baseX = p.x;
          p.baseY = p.y;
          this.movers.push(p);
          break;
        case 'crumble':
          p.crumbleState = 'idle';
          this.crumbles.push(p);
          break;
        case 'blink':
          this.blinks.push(p);
          break;
      }
    }
  }
  /**
   * Advance all dynamic platforms by dt. Called once per physics step, AFTER
   * the movement controller has resolved collisions (so body.onGround reflects
   * the step that just happened).
   */
  step(dt: number, body: PhysicsBody, movement: MovementController): void {
    this.time += dt;

    // --- movers: patrol + carry the rider -------------------------------
    for (const p of this.movers) {
      const move = p.move;
      if (!move) continue;
      const axis = move.axis ?? 'x';
      const offset = move.range * Math.sin(2 * Math.PI * move.speed * this.time + (move.phase ?? 0));
      const nx = axis === 'x' ? (p.baseX ?? p.x) + offset : p.baseX ?? p.x;
      const ny = axis === 'y' ? (p.baseY ?? p.y) + offset : p.baseY ?? p.y;
      const dx = nx - p.x;
      const dy = ny - p.y;
      const riding = this.standingOn(body, p);
      p.x = nx;
      p.y = ny;
      if (riding) {
        // Carry the player with the platform (both axes; a downward ride keeps
        // contact instead of making the player free-fall for a frame).
        body.pos.x += dx;
        body.pos.y += dy;
      }
    }

    // --- blink: phase in / out on a timer --------------------------------
    for (const p of this.blinks) {
      const cyc = p.blink;
      if (!cyc) continue;
      const period = cyc.on + cyc.off;
      const visible = ((this.time + (cyc.phase ?? 0)) % period) < cyc.on;
      p.disabled = !visible;
    }

    // --- crumble: touch -> shake -> break -> respawn ---------------------
    for (const p of this.crumbles) {
      const state = p.crumbleState ?? 'idle';
      if (state === 'idle') {
        if (this.standingOn(body, p)) {
          p.crumbleState = 'shaking';
          p.timer = p.crumbleDelay ?? 0.45;
        }
      } else if (state === 'shaking') {
        p.timer = (p.timer ?? 0) - dt;
        if ((p.timer ?? 0) <= 0) {
          p.crumbleState = 'gone';
          p.disabled = true;
          p.timer = p.respawnDelay ?? 3;
          this.events.onCrumble?.();
        }
      } else {
        // 'gone': re-form once the timer expires AND the player is not inside it.
        p.timer = (p.timer ?? 0) - dt;
        if ((p.timer ?? 0) <= 0 && !this.overlaps(body, p)) {
          p.crumbleState = 'idle';
          p.disabled = false;
          p.timer = 0;
        }
      }
    }

    // --- surface effects: ice friction, conveyor push, bounce launch -----
    movement.groundFrictionScale = 1;
    if (body.onGround) {
      const under = this.platformUnder(body);
      if (under) {
        if (under.kind === 'ice') {
          movement.groundFrictionScale = ICE_FRICTION_SCALE;
        } else if (under.kind === 'conveyor') {
          // Position-based push: robust against the friction/accel clamps.
          body.pos.x += (under.speed ?? 0) * dt;
        } else if (under.kind === 'bounce' && body.vel.y <= 0.5) {
          body.vel.y = under.bounce ?? DEFAULT_BOUNCE;
          body.onGround = false; // leave the pad immediately
          this.events.onBounce?.();
        }
      }
    }
  }

  /** True if the body is resting on top of platform p (feet ~ top face, X overlap). */
  private standingOn(body: PhysicsBody, p: Platform): boolean {
    if (p.disabled) return false;
    const top = p.y + p.h;
    if (Math.abs(body.pos.y - top) > STAND_EPS) return false;
    return body.pos.x + body.w > p.x + 0.05 && body.pos.x < p.x + p.w - 0.05;
  }

  /** First non-disabled platform the body is standing on (any kind). Scanned in
   *  REVERSE so platforms pushed later (e.g. a bounce pad laid flush on a slab,
   *  sharing the same top face) take priority over the base slab. */
  private platformUnder(body: PhysicsBody): Platform | undefined {
    const plats = this.world.getPlatforms();
    for (let i = plats.length - 1; i >= 0; i--) {
      if (this.standingOn(body, plats[i])) return plats[i];
    }
    return undefined;
  }

  /** True if the body's AABB overlaps platform p. */
  private overlaps(body: PhysicsBody, p: Platform): boolean {
    return (
      body.pos.x < p.x + p.w &&
      body.pos.x + body.w > p.x &&
      body.pos.y < p.y + p.h &&
      body.pos.y + body.h > p.y
    );
  }
}