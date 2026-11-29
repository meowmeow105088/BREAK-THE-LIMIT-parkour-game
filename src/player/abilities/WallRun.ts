// BREAK THE LIMIT - Wall movement ability (wall running + wall jumping,
// GDD abilities #1 and #3).
//
// Wall running: the player clings to and runs along a vertical surface. It has
// limited duration, requires being against a wall, and chains into a wall jump.
// It preserves horizontal momentum (GDD: "preserves horizontal momentum").
//
// Wall jumping: a directional launch away from the wall that TRANSFERS velocity
// (GDD: "Wall jump: transfers velocity away from the wall") and can be chained
// between opposite walls.

import { PhysicsBody } from '../../physics/PhysicsBody';
import { PhysicsConfig } from '../../physics/PhysicsConfig';

export interface WallContext {
  body: PhysicsBody;
  config: PhysicsConfig;
  wallDir: number; // -1 / +1 / 0
  jumpBuffered: boolean;
  clearJumpBuffer(): void;
  directionX: number;
}

export class WallMovement {
  private runTimer = 0; // seconds left of wall-run duration
  private jumpLockTimer = 0; // brief lock after a wall jump
  private running = false;
  private wallJumping = false;

  isWallRunning(): boolean {
    return this.running;
  }

  isWallJumping(): boolean {
    return this.wallJumping;
  }

  reset(): void {
    this.runTimer = 0;
    this.jumpLockTimer = 0;
    this.running = false;
    this.wallJumping = false;
  }

  /** Called each fixed step after gravity is applied. Tunes the fall (clings
   *  the wall) and maintains wall-run duration. */
  updateWallRun(ctx: WallContext, dt: number): void {
    const { body, config, wallDir } = ctx;
    this.jumpLockTimer = Math.max(0, this.jumpLockTimer - dt);
    this.wallJumping = false;

    if (body.onGround) {
      this.running = false;
      this.runTimer = 0;
      return;
    }

    const againstWall = wallDir !== 0;

    if (againstWall && this.runTimer > 0) {
      this.running = true;
      this.applyCling(ctx, dt);
      this.runTimer -= dt;
    } else if (againstWall) {
      // Re-contacting a wall: seed a fresh (shorter) run so chaining between
      // walls feels responsive.
      this.runTimer = config.wallRunMaxTime * 0.6;
      this.running = true;
      this.applyCling(ctx, dt);
    } else {
      this.running = false;
      this.runTimer = 0;
    }
  }

  private applyCling(ctx: WallContext, dt: number): void {
    const { body, config, wallDir } = ctx;
    // Keep the player pressed into the wall: no drift away from it.
    if (Math.sign(body.vel.x) !== wallDir && Math.abs(body.vel.x) > 0.001) {
      body.vel.x = 0;
    }
    // Wall run: a slow downward drift instead of full gravity, capped so the
    // player can hold the face and time a wall jump.
    const drift = config.gravity * (1 - config.wallStickGrip) * dt;
    body.vel.y = Math.max(body.vel.y - drift, -config.wallRunSpeed * 0.35);
  }

  /** Attempt a wall jump. Returns true if performed. */
  tryWallJump(ctx: WallContext): boolean {
    const { body, config, wallDir, jumpBuffered, clearJumpBuffer } = ctx;
    if (this.jumpLockTimer > 0) return false;
    if (wallDir === 0 || body.onGround) return false;
    if (!jumpBuffered) return false;

    const away = -wallDir; // launch away from the wall we're against
    body.vel.x = away * config.wallJumpX;
    body.vel.y = Math.max(body.vel.y, config.wallJumpY);

    clearJumpBuffer();
    this.runTimer = 0;
    this.running = false;
    this.wallJumping = true;
    this.jumpLockTimer = 0.16; // prevents instant re-jump against the same wall
    return true;
  }
}

