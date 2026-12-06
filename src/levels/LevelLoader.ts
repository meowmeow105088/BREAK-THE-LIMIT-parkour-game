// BREAK THE LIMIT - Level data types + loader.
//
// Levels are DATA-DRIVEN (GDD 13.5 / engineering decision #3): a new level can
// be added by dropping in a JSON file without touching the movement code. The
// loader turns raw JSON into a typed LevelData that the LevelManager builds.

// All platform kinds the game understands. The first eight are the original
// static kinds; the last seven are DYNAMIC platform types (see
// ../levels/DynamicPlatforms.ts):
//   mover    - patrols along an axis (sine motion) and carries the player
//   crumble  - shakes when touched, breaks away, respawns after a delay
//   bounce   - jump pad: launches the player upward on contact
//   ice      - near-frictionless surface
//   conveyor - belt that pushes the player along X while they stand on it
//   oneway   - pass-through from below; solid only when landing on top
//   blink    - phases in/out on a timer (solid only while visible)
export type PlatformKind =
  | 'ground' | 'platform' | 'wall' | 'hazard' | 'block' | 'checkpoint' | 'finish' | 'grapple'
  | 'mover' | 'crumble' | 'bounce' | 'ice' | 'conveyor' | 'oneway' | 'blink';

// Optional motion parameters for `mover` platforms. The platform oscillates
// around its authored (x, y) position: offset = range * sin(2*PI*speed*t + phase).
export interface MoverMove {
  axis?: 'x' | 'y'; // which axis to patrol (default 'x')
  range: number; // amplitude in world units
  speed: number; // cycles per second
  phase?: number; // phase offset in radians (stagger multiple movers)
}

// Optional blink parameters: the platform is solid for `on` seconds, then
// intangible for `off` seconds, repeating. `phase` staggers the cycle.
export interface BlinkCycle {
  on: number;
  off: number;
  phase?: number;
}

export interface LevelPlatform {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: PlatformKind;
  color?: string;
  // --- Dynamic behavior fields (all optional; only read by the matching kind) ---
  move?: MoverMove; // mover: patrol motion
  speed?: number; // conveyor: belt speed (units/s, sign = direction)
  bounce?: number; // bounce: launch velocity (default 22)
  blink?: BlinkCycle; // blink: on/off cycle
  crumbleDelay?: number; // crumble: seconds of standing before it breaks (default 0.45)
  respawnDelay?: number; // crumble: seconds broken before it re-forms (default 3)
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
