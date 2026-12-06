// BREAK THE LIMIT - owns the set of static solids for the current level and
// answers collision queries. (Later this becomes a spatial hash for big levels;
// for the first playable build a flat list is fine and fast.)

import { Solid } from './Collision';
import type { PlatformKind, MoverMove, BlinkCycle } from '../levels/LevelLoader';

export interface Platform extends Solid {
  /** Visual/interaction tags used by the renderer and systems. */
  kind?: PlatformKind;
  color?: string;
  id?: number;
  // --- Dynamic behavior (copied from LevelPlatform by LevelManager) ---
  move?: MoverMove; // mover: patrol motion around (baseX, baseY)
  speed?: number; // conveyor: belt speed (units/s, sign = direction)
  bounce?: number; // bounce: launch velocity
  blink?: BlinkCycle; // blink: on/off cycle
  crumbleDelay?: number; // crumble: touch-to-break delay
  respawnDelay?: number; // crumble: break-to-respawn delay
  // --- Runtime state (mutated by DynamicPlatforms, read by the renderer) ---
  baseX?: number; // mover: authored origin X
  baseY?: number; // mover: authored origin Y
  crumbleState?: 'idle' | 'shaking' | 'gone'; // crumble state machine
  timer?: number; // crumble: countdown for the current state
}

export class CollisionWorld {
  private solids: Platform[] = [];

  clear(): void {
    this.solids = [];
  }

  add(platform: Platform): Platform {
    const withId = { id: this.solids.length, ...platform };
    this.solids.push(withId);
    return withId;
  }

  addAll(platforms: Platform[]): void {
    for (const p of platforms) this.add(p);
  }

  getSolids(): Solid[] {
    return this.solids;
  }

  getPlatforms(): Platform[] {
    return this.solids;
  }

  /**
   * Collect the solids that overlap a world-space query box. This is the only
   * method the collision resolver needs; it keeps the world as the single
   * source of truth for geometry.
   */
  query(x: number, y: number, w: number, h: number, out: Solid[]): Solid[] {
    out.length = 0;
    for (const s of this.solids) {
      if (s.disabled || s.sensor) continue;
      if (x < s.x + s.w && x + w > s.x && y < s.y + s.h && y + h > s.y) {
        out.push(s);
      }
    }
    return out;
  }

  /** Approximate world bounds (for camera clamping / kill plane). */
  bounds(): { minX: number; minY: number; maxX: number; maxY: number } {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const s of this.solids) {
      minX = Math.min(minX, s.x);
      minY = Math.min(minY, s.y);
      maxX = Math.max(maxX, s.x + s.w);
      maxY = Math.max(maxY, s.y + s.h);
    }
    if (!isFinite(minX)) {
      return { minX: 0, minY: 0, maxX: 100, maxY: 100 };
    }
    return { minX, minY, maxX, maxY };
  }
}
