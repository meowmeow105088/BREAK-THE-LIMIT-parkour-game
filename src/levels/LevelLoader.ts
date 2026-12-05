// BREAK THE LIMIT - Level data types + loader.
//
// Levels are DATA-DRIVEN (GDD 13.5 / engineering decision #3): a new level can
// be added by dropping in a JSON file without touching the movement code. The
// loader turns raw JSON into a typed LevelData that the LevelManager builds.

export interface LevelPlatform {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: 'ground' | 'platform' | 'wall' | 'hazard' | 'block' | 'checkpoint' | 'finish' | 'grapple';
  color?: string;
}

export interface LevelCollectible {
  x: number;
  y: number;
  kind?: string;
}

export interface LevelPortal {
  // Trigger region (where the player must overlap to be teleported).
  x: number;
  y: number;
  w: number;
  h: number;
  // World-space point the player is moved to on entry (the second-section spawn).
  target: { x: number; y: number };
  // Respawn point set when the portal is entered (auto-checkpoint).
  respawn: { x: number; y: number };
}

export interface LevelData {
  id: string;
  name: string;
  region: string;
  description: string;
  width: number;
  height: number;
  start: { x: number; y: number };
  finish: { x: number; y: number; w: number; h: number };
  checkpoint?: { x: number; y: number; w: number; h: number };
  checkpoints?: { x: number; y: number; w: number; h: number }[];
  // Optional teleports that also act as auto-checkpoints. Each portal moves the
  // player to a second section when their body overlaps its trigger region.
  portals?: LevelPortal[];
  killY: number;
  camera: { minX: number; maxX: number; minY: number; maxY: number };
  // When true, the level is "boundless": there are no walls, no left/right/up
  // limits, and the camera follows the player infinitely. Only the bottom void
  // line (killY) remains as a boundary. All gameplay (checkpoints, shards,
  // finish) is unaffected.
  boundless?: boolean;
  platforms: LevelPlatform[];
  collectibles: LevelCollectible[];
}

export function loadLevel(raw: unknown): LevelData {
  const d = raw as LevelData;
  if (!d || !d.platforms || !d.start) {
    throw new Error('Invalid level data: missing required fields.');
  }
  return d;
}
