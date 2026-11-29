// BREAK THE LIMIT - Slide ability (GDD ability #2).
//
// Sliding reduces the player's height (so they can duck under obstacles),
// reduces friction, and gives a short burst of distance based on current
// momentum. It PRESERVES horizontal velocity and adds a small boost
// (GDD momentum transfer: "Slide: preserves horizontal velocity and reduces
// friction"). It can be cancelled by jumping (GDD: "can transition into
// jumping").

import { PhysicsBody } from '../../physics/PhysicsBody';
import { PhysicsConfig } from '../../physics/PhysicsConfig';

export interface SlideContext {
  body: PhysicsBody;
  config: PhysicsConfig;
  directionX: number;
  slidePressed: boolean;
  canSlide: boolean; // grounded (or moving fast enough)
}

export class Slide {
  private timer = 0;
  private hasSlidThisContact = false;

  get active(): boolean {
    return this.timer > 0;
  }

  reset(): void {
    this.timer = 0;
    this.hasSlidThisContact = false;
  }

  /** @returns the slide height ratio while active, else the full height ratio. */
  heightRatio(): number {
    return this.active ? 0.6 : 1;
  }

  trySlide(ctx: SlideContext): boolean {
    if (this.active) return false;
    if (!ctx.slidePressed || !ctx.canSlide) return false;

    const { body, config } = ctx;
    // Only one slide per contact (prevents infinite sliding). Reset when the
    // player leaves the ground.
    if (this.hasSlidThisContact) return false;
    this.hasSlidThisContact = true;

    this.timer = config.slideDuration;

    // Boost horizontal momentum in the travel direction (or facing).
    const dir = ctx.directionX !== 0 ? ctx.directionX : Math.sign(body.vel.x) || 1;
    const current = Math.abs(body.vel.x);
    const boosted = Math.max(current * config.slideSpeed, config.maxRunSpeed);
    body.vel.x = dir * Math.min(boosted, config.maxSpeed);
    // Small downward sink to keep grounded through the slide.
    body.vel.y = Math.min(body.vel.y, 0);
    return true;
  }

  update(dt: number): void {
    this.timer = Math.max(0, this.timer - dt);
  }

  /** Called when the player becomes airborne (cancels slide). */
  onAirborne(): void {
    this.timer = 0;
  }

  /** Called when the player lands fresh on ground (allows another slide). */
  onLand(): void {
    this.hasSlidThisContact = false;
  }
}
