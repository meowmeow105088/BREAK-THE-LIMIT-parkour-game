// BREAK THE LIMIT - a 2D kinematic physics body.
//
// The game is a "character controller": the player's motion is driven by the
// movement/ability modules, and this body stores position + velocity and helps
// resolve AABB collisions. We deliberately do NOT use a general physics engine
// (no Matter.js/Rapier) - the doc requires complete control over momentum,
// wall interaction, and the 25,000 units/s speed cap.
//
// Coordinate system (GDD section 3): X increases to the right, Y increases
// UPWARD. (The renderer is responsible for converting to screen space.)

export interface AABB {
  x: number; // left
  y: number; // bottom
  w: number;
  h: number;
}

export class PhysicsBody {
  pos = { x: 0, y: 0 }; // bottom-left corner
  vel = { x: 0, y: 0 };

  w = 1;
  h = 1;

  // Collision/contact flags, set during collision resolution each step.
  onGround = false;
  onCeiling = false;
  // side: -1 = touching a wall on the left, +1 = touching a wall on the right.
  wallDir = 0;

  reset(x: number, y: number): void {
    this.pos.x = x;
    this.pos.y = y;
    this.vel.x = 0;
    this.vel.y = 0;
    this.onGround = false;
    this.onCeiling = false;
    this.wallDir = 0;
  }

  get cx(): number {
    return this.pos.x + this.w / 2;
  }
  get cy(): number {
    return this.pos.y + this.h / 2;
  }

  get aabb(): AABB {
    return { x: this.pos.x, y: this.pos.y, w: this.w, h: this.h };
  }

  speed(): number {
    return Math.hypot(this.vel.x, this.vel.y);
  }

  setVelocity(x: number, y: number): void {
    this.vel.x = x;
    this.vel.y = y;
  }

  /**
   * Cap the magnitude of the velocity vector (preserving direction).
   * Per the GDD, we cap total speed v = sqrt(vx^2 + vy^2), not vx and vy
   * separately, so advanced momentum chains can be enormous while still
   * bounded.
   */
  enforceSpeedLimit(maxSpeed: number): void {
    const speed = this.speed();
    if (speed > maxSpeed && speed > 0) {
      const scale = maxSpeed / speed;
      this.vel.x *= scale;
      this.vel.y *= scale;
    }
  }

  /** Set a fixed speed in a given (unit) direction, clamped to maxSpeed. */
  setSpeedInDirection(dirX: number, dirY: number, speed: number, maxSpeed: number): void {
    const len = Math.hypot(dirX, dirY) || 1;
    const s = Math.min(speed, maxSpeed);
    this.vel.x = (dirX / len) * s;
    this.vel.y = (dirY / len) * s;
  }

  /** Apply an impulse (instantaneous velocity change). */
  addImpulse(ix: number, iy: number): void {
    this.vel.x += ix;
    this.vel.y += iy;
  }
}
