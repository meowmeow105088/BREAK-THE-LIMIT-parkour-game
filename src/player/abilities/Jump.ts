// BREAK THE LIMIT - Jump ability (ground jump + variable height + double jump).
//
// The Jump controller reads the buffered jump input and the player's contact
// state, and WRITES to the body's velocity. It preserves horizontal momentum:
// jumping never zeroes vx (GDD "most important rule: preserve velocity").

import { PhysicsBody } from '../../physics/PhysicsBody';
import { PhysicsConfig } from '../../physics/PhysicsConfig';

export interface JumpContext {
  body: PhysicsBody;
  config: PhysicsConfig;
  canDoubleJump: boolean;
  consumeDoubleJump(): void;
  hasCoyote: boolean;
  jumpBuffered: boolean; // a jump input is waiting
  clearJumpBuffer(): void;
}

export class Jump {
  /**
   * @returns true if a jump (or double jump) was performed this step.
   */
  tryJump(ctx: JumpContext): { jumped: boolean; doubled: boolean } {
    const { body, config, jumpBuffered, clearJumpBuffer, hasCoyote } = ctx;

    // Ground / coyote jump.
    if (body.onGround || hasCoyote) {
      if (jumpBuffered) {
        body.vel.y = config.jumpVelocity;
        clearJumpBuffer();
        return { jumped: true, doubled: false };
      }
    }

    // Double jump (airborne).
    if (!body.onGround && !hasCoyote && jumpBuffered && ctx.canDoubleJump) {
      body.vel.y = Math.max(body.vel.y, config.doubleJumpVelocity);
      ctx.consumeDoubleJump();
      clearJumpBuffer();
      return { jumped: true, doubled: true };
    }

    return { jumped: false, doubled: false };
  }

  /** Variable jump height: cutting the jump short applies extra downward force. */
  applyJumpCut(body: PhysicsBody, config: PhysicsConfig, jumping: boolean): void {
    if (!jumping) return;
    if (body.vel.y > 0 && !body.onGround) {
      // Ascending without input -> pull down faster.
      body.vel.y -= config.gravity * config.gravityJumpCut * (1 / config.physicsHz);
    }
  }
}
