// BREAK THE LIMIT - Dash ability (GDD ability #4).
//
// Dash is a rapid directional burst with limited charges and a recharge
// system. Crucially it MODIFIES existing velocity in the dash direction rather
// than erasing momentum (GDD momentum transfer: "Dash: adds directional
// velocity"). The player can dash while running, falling, or wall running.

import { PhysicsBody } from '../../physics/PhysicsBody';
import { PhysicsConfig } from '../../physics/PhysicsConfig';

export interface DashContext {
  body: PhysicsBody;
  config: PhysicsConfig;
  directionX: number; // current facing/input direction (-1, 0, 1)
  canDash: boolean; // grounded or airborne (allow both for combos)
  hasCharges: boolean;
  consumeCharge(): void;
}

export class Dash {
  private charges: number;
  private regenTimer = 0;
  private dashTimer = 0;

  constructor(config: PhysicsConfig) {
    this.charges = config.dashMaxCharges;
  }

  get active(): boolean {
    return this.dashTimer > 0;
  }

  reset(config: PhysicsConfig): void {
    this.charges = config.dashMaxCharges;
    this.dashTimer = 0;
    this.regenTimer = 0;
  }

  private recharge(dt: number, config: PhysicsConfig): void {
    if (this.charges >= config.dashMaxCharges) return;
    this.regenTimer += dt;
    const per = 1 / Math.max(0.0001, config.dashChargeRegen);
    while (this.regenTimer >= per && this.charges < config.dashMaxCharges) {
      this.regenTimer -= per;
      this.charges++;
    }
  }

  getCharges(): number {
    return this.charges;
  }

  tryDash(ctx: DashContext, dt: number): boolean {
    if (!ctx.hasCharges || !ctx.canDash) return false;

    ctx.consumeCharge();
    this.dashTimer = ctx.config.dashDuration;

    // Dash direction: prefer input direction; if none, keep current horizontal
    // direction; if moving vertically fast, dash in travel direction.
    let dx = ctx.directionX;
    let dy = 0;
    if (dx === 0) {
      // Dash along current velocity to preserve/boost momentum.
      const s = Math.hypot(ctx.body.vel.x, ctx.body.vel.y);
      if (s > 0.5) {
        dx = ctx.body.vel.x / s;
        dy = ctx.body.vel.y / s;
      } else {
        dx = 1;
      }
    }

    // Set a strong velocity in the dash direction (bounded by the global cap),
    // but keep a floor so a standing dash still moves.
    ctx.body.setSpeedInDirection(dx, dy, ctx.config.dashVelocity, ctx.config.maxSpeed);
    return true;
  }

  /** Called every fixed step to run dash timing + charge regen. */
  update(dt: number, config: PhysicsConfig): void {
    this.dashTimer = Math.max(0, this.dashTimer - dt);
    this.recharge(dt, config);
  }
}
