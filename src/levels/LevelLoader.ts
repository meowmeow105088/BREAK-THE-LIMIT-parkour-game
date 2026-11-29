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

export interface LevelData {
  id: string;
  name: string;
  region: string;
  description: string;
  width: number;
  height: number;
  start: { x: number; y: number };
  finish: { x: number; y: number; w: number; h: number };
  checkpoint: { x: number; y: number; w: number; h: number };
  killY: number;
  camera: { minX: number; maxX: number; minY: number; maxY: number };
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
