// BREAK THE LIMIT - 2D side-scrolling camera (GDD 13.4).
//
// The camera follows the player horizontally and vertically with:
//  - Smooth following (exponential lerp).
//  - A dead zone (player can move within a center band before the camera moves).
//  - Horizontal look-ahead based on velocity.
//  - Vertical look-ahead during jumps/falls.
//  - Camera bounds (clamped to the level).
//
// World coordinates are X-right, Y-up (see PhysicsBody). The camera exposes a
// pixel-space transform for the 2D canvas renderer.

export interface CameraBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export class Camera {
  x = 0; // world-space center X
  y = 0; // world-space center Y
  zoom = 40; // world units -> pixels

  private targetX = 0;
  private targetY = 0;

  private deadX = 6; // world units
  private deadY = 4;

  private bounds: CameraBounds | null = null;

  setBounds(b: CameraBounds | null): void {
    this.bounds = b;
  }

  setZoom(zoom: number): void {
    this.zoom = zoom;
  }

  /** World -> pixel (screen space, Y-down). */
  worldToScreenX(wx: number, canvasW: number): number {
    return (wx - this.x) * this.zoom + canvasW / 2;
  }
  worldToScreenY(wy: number, canvasH: number): number {
    return canvasH / 2 - (wy - this.y) * this.zoom;
  }

  /**
   * Update camera toward the player.
   * @param px,py player center (world)
   * @param vx,vy player velocity
   * @param dt real frame dt (seconds)
   */
  update(px: number, py: number, vx: number, vy: number, dt: number): void {
    // Look-ahead: lead in the direction of horizontal velocity, and lift the
    // view when moving vertically (jumps/falls).
    const lookX = vx * 0.12; // up to ~ a couple units ahead
    const lookY = vy * 0.1;

    const desiredX = px + lookX;
    const desiredY = py + lookY + 1.5; // bias slightly above

    // Dead zone: only move the target if the player is outside the center band.
    if (Math.abs(desiredX - this.targetX) > this.deadX) {
      this.targetX = desiredX;
    }
    if (Math.abs(desiredY - this.targetY) > this.deadY) {
      this.targetY = desiredY;
    }

    // Smooth follow (frame-rate independent).
    const k = 1 - Math.pow(0.0015, dt); // ~ fast, smooth
    this.x += (this.targetX - this.x) * k;
    this.y += (this.targetY - this.y) * k;

    // Clamp to level bounds (centered view).
    if (this.bounds) {
      const b = this.bounds;
      const halfW = 12;
      const halfH = 8;
      this.x = clamp(this.x, b.minX + halfW, b.maxX - halfW);
      this.y = clamp(this.y, b.minY + halfH, b.maxY - halfH);
    }
  }

  snap(px: number, py: number): void {
    this.x = this.targetX = px;
    this.y = this.targetY = py + 1.5;
  }

  /**
   * Instantly re-center the camera on a new point (used after a portal teleport
   * so the view jumps with the player, with no smooth-follow lag).
   */
  teleport(px: number, py: number): void {
    this.x = this.targetX = px;
    this.y = this.targetY = py + 1.5;
  }
}

function clamp(v: number, lo: number, hi: number): number {
  if (hi < lo) return (lo + hi) / 2;
  return Math.max(lo, Math.min(hi, v));
}
