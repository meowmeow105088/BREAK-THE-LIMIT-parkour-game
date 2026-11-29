// BREAK THE LIMIT - LevelManager: builds the world from LevelData.
//
// It converts the JSON platform list into the physics CollisionWorld and keeps
// references to the start / checkpoint / finish / collectibles so the game loop
// can run the gameplay systems (respawn, finish trigger, collectibles).

import { PhysicsWorld } from '../physics/PhysicsWorld';
import { CollisionWorld, Platform } from '../physics/CollisionWorld';
import { LevelData } from './LevelLoader';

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
  finish = { x: 0, y: 0, w: 1, h: 1 };
  killY = -10;
  collectibles: CollectibleState[] = [];

  constructor(data: LevelData, world: PhysicsWorld) {
    this.data = data;
    this.world = world;
    this.collision = world.collision;

    this.collision.clear();
    for (const p of data.platforms) {
      const kind = p.kind ?? 'block';
      // Non-solid decorative kinds are skipped for collision (none here yet).
      const platform: Platform = { x: p.x, y: p.y, w: p.w, h: p.h, kind };
      this.collision.add(platform);
    }

    this.start = { ...data.start };
    this.checkpoint = { x: data.checkpoint.x + data.checkpoint.w / 2, y: data.checkpoint.y };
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
    return this.data.camera;
  }
}
