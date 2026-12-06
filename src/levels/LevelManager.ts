// BREAK THE LIMIT - LevelManager: builds the world from LevelData.
//
// It converts the JSON platform list into the physics CollisionWorld and keeps
// references to the start / checkpoint / finish / collectibles so the game loop
// can run the gameplay systems (respawn, finish trigger, collectibles).

import { PhysicsWorld } from '../physics/PhysicsWorld';
import { CollisionWorld, Platform } from '../physics/CollisionWorld';
import { LevelData } from './LevelLoader';
import { placeHazards, safeSpotsOf } from './Hazards';

export interface CollectibleState {
  x: number;
  y: number;
  kind: string;
  collected: boolean;
}

export class LevelManager {
  data: LevelData;
  world: PhysicsWorld;
  collision: CollisionWorld;

  start = { x: 0, y: 0 };
  checkpoint = { x: 0, y: 0 };
  checkpoints: { x: number; y: number }[] = [];
  // Index of the next checkpoint to trigger (0..checkpoints.length). Set by the
  // Game each physics step; read by the renderer to highlight the next beacon.
  cpIndex = 0;
  finish = { x: 0, y: 0, w: 1, h: 1 };
  killY = -10;
  collectibles: CollectibleState[] = [];
  // True when this level runs in "boundless" mode (no walls, infinite X/Y view).
  boundless = false;

  constructor(data: LevelData, world: PhysicsWorld) {
    this.data = data;
    this.world = world;
    this.collision = world.collision;
    this.boundless = !!data.boundless;

    this.collision.clear();
    // Spikes are re-seated onto the surfaces they belong to and become lethal,
    // non-solid sensors (see Hazards.ts / Game.checkHazards).
    for (const p of placeHazards(data.platforms, safeSpotsOf(data))) {
      const kind = p.kind ?? 'block';
      // Non-solid decorative kinds are skipped for collision (none here yet).
      // In boundless mode, walls are removed so the player is never blocked
      // from moving left / right / up — only the void line (killY) remains.
      if (this.boundless && kind === 'wall') continue;
      const platform: Platform = { x: p.x, y: p.y, w: p.w, h: p.h, kind };
      // Dynamic behavior fields (only meaningful for their matching kind;
      // DynamicPlatforms.ts ignores them otherwise).
      if (p.move) platform.move = p.move;
      if (p.speed !== undefined) platform.speed = p.speed;
      if (p.bounce !== undefined) platform.bounce = p.bounce;
      if (p.blink) platform.blink = p.blink;
      if (p.crumbleDelay !== undefined) platform.crumbleDelay = p.crumbleDelay;
      if (p.respawnDelay !== undefined) platform.respawnDelay = p.respawnDelay;
      if (kind === 'oneway') platform.oneWay = true;
      if (kind === 'hazard') platform.sensor = true;
      this.collision.add(platform);
    }

    // Boundless mode: add an endless ground plane at the level's baseline so the
    // player has solid footing to roam left / right and fly up freely. The void
    // line (killY) stays below as the world's only death boundary.
    if (this.boundless) {
      const baseY = Math.min(data.start.y, ...data.platforms.map((p) => p.y));
      const FLOOR = 6; // world units thick, matching the original ground slabs
      this.collision.add({
        x: -5000,
        y: baseY,
        w: 10000,
        h: FLOOR,
        kind: 'ground',
      });
    }

    this.start = { ...data.start };
    // Multi-checkpoint support: prefer the `checkpoints` array; fall back to the
    // single legacy `checkpoint` field so old levels keep working.
    const cpList = data.checkpoints ?? (data.checkpoint ? [data.checkpoint] : []);
    this.checkpoints = cpList.map((c) => ({ x: c.x + c.w / 2, y: c.y }));
    this.checkpoint = this.checkpoints[0] ?? { x: 0, y: 0 };
    this.finish = { ...data.finish };
    this.killY = data.killY;
    this.collectibles = data.collectibles.map((c) => ({
      x: c.x,
      y: c.y,
      kind: c.kind ?? 'shard',
      collected: false,
    }));
  }

  get name(): string {
    return this.data.name;
  }

  get region(): string {
    return this.data.region;
  }

  cameraBounds() {
    // In boundless mode the camera is unbounded so it can follow the player
    // infinitely far in every direction.
    if (this.boundless) return null;
    return this.data.camera;
  }
}
