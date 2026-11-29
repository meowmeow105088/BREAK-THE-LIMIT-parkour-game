// BREAK THE LIMIT - the custom 2D physics world.
//
// Responsibilities:
//  - Hold the collision world (static solids).
//  - Integrate a body over a fixed timestep: apply velocity -> position, then
//    resolve collisions (GDD "Physics update order").
//  - Enforce the global momentum speed cap.
//
// The movement *abilities* (jump, dash, wall run, ...) are separate modules
// that WRITE to the body's velocity BEFORE the world integrates it. This keeps
// physics independent of abilities (one of the three key engineering decisions).

import { PhysicsBody } from './PhysicsBody';
import { resolveMovement, Solid } from './Collision';
import { CollisionWorld } from './CollisionWorld';
import { PhysicsConfig } from './PhysicsConfig';

export interface StepResult {
  moved: number; // actual distance moved this step
  grounded: boolean;
  onCeiling: boolean;
  wallDir: number;
}

export class PhysicsWorld {
  collision = new CollisionWorld();
  config: PhysicsConfig;

  constructor(config: PhysicsConfig) {
    this.config = config;
  }

  get dt(): number {
    return 1 / this.config.physicsHz;
  }

  /**
   * Advance one body by one fixed step.
   * Gravity and external velocity changes are applied by the caller/abilities;
   * here we simply integrate position from velocity and resolve collisions.
   * `applyGravity` is called by the movement controller, not here, so that the
   * controller can tune gravity (wall cling, jump cut, air control, etc.).
   */
  stepBody(body: PhysicsBody, externalSolids?: Solid[]): StepResult {
    const dt = this.dt;

    const dx = body.vel.x * dt;
    const dy = body.vel.y * dt;

    const solids = externalSolids ?? this.collision.getSolids();

    // Sub-step limit: keep each sub-step smaller than ~1/3 of the player width
    // so thin platforms can't be tunneled, even at the 25,000 cap.
    const subStepMax = Math.max(0.5, this.config.playerWidth / 3);

    resolveMovement(body, dx, dy, solids, subStepMax);

    body.enforceSpeedLimit(this.config.maxSpeed);

    return {
      moved: Math.hypot(dx, dy),
      grounded: body.onGround,
      onCeiling: body.onCeiling,
      wallDir: body.wallDir,
    };
  }
}
