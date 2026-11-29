
// BREAK THE LIMIT - Physics Configuration
//
// Raw tuning values are stored as integers (GDD): distances in world units,
// velocities in world units/second, durations in milliseconds, ratios in
// percentages. The `PhysicsConfig` exposed to the game holds the DERIVED,
// ready-to-use values (durations in seconds, percentages as multipliers) so
// the movement code can use them directly without unit conversion.

// --- Raw tuning values (GDD "Initial physics settings" table) ---
const RAW = {
  playerWidth: 1,
  playerHeight: 2,

  gravity: 28,
  maxRunSpeed: 9,
  groundAcceleration: 55,
  airAcceleration: 18,
  groundFriction: 45,
  airFriction: 1,
  maxFallSpeed: 25000,

  jumpVelocity: 12,
  doubleJumpVelocity: 10,
  jumpCutPercent: 50,
  gravityJumpCutPercent: 170,

  dashVelocity: 19,
  dashDurationMs: 160,
  dashCooldownMs: 150,
  dashMaxCharges: 3,
  dashChargeRegen: 1,

  wallRunSpeed: 13,
  wallRunAccel: 30,
  wallRunMaxTimeMs: 1600,
  wallJumpX: 11,
  wallJumpY: 12,
  wallStickGripPercent: 40,

  slideSpeedPercent: 125,
  slideDecel: 6,
  slideDurationMs: 900,
  slideHeightPercent: 60,

  coyoteTimeMs: 100,
  jumpBufferMs: 120,
  inputBufferMs: 120,

  maxSpeed: 25000,
  physicsHz: 60,
  maxSubSteps: 8,
};

export interface PhysicsConfig {

  // --- Player body size ---
  playerWidth: number;
  playerHeight: number;

  // --- Core movement ---
  gravity: number;
  maxRunSpeed: number;
  groundAcceleration: number;
  airAcceleration: number;
  groundFriction: number;
  airFriction: number;
  maxFallSpeed: number;

  // --- Jumping (derived: multipliers / seconds) ---
  jumpVelocity: number;
  doubleJumpVelocity: number;
  jumpCut: number;
  gravityJumpCut: number;

  // --- Dash ---
  dashVelocity: number;
  dashDuration: number;
  dashCooldown: number;
  dashMaxCharges: number;
  dashChargeRegen: number;

  // --- Wall running / wall jumping (derived) ---
  wallRunSpeed: number;
  wallRunAccel: number;
  wallRunMaxTime: number;
  wallJumpX: number;
  wallJumpY: number;
  wallStickGrip: number;

  // --- Sliding (derived) ---
  slideSpeed: number;
  slideDecel: number;
  slideDuration: number;
  slideHeightRatio: number;

  // --- Input forgiveness (derived: seconds) ---
  coyoteTime: number;
  jumpBuffer: number;
  inputBuffer: number;

  // --- Momentum ---
  maxSpeed: number;

  // --- Fixed timestep ---
  physicsHz: number;
  maxSubSteps: number;
}

export const DEFAULT_CONFIG: PhysicsConfig = {

  // Player body
  playerWidth: RAW.playerWidth,
  playerHeight: RAW.playerHeight,

  // Core movement
  gravity: RAW.gravity,
  maxRunSpeed: RAW.maxRunSpeed,
  groundAcceleration: RAW.groundAcceleration,
  airAcceleration: RAW.airAcceleration,
  groundFriction: RAW.groundFriction,
  airFriction: RAW.airFriction,
  maxFallSpeed: RAW.maxFallSpeed,

  // Jumping (percent -> multiplier)
  jumpVelocity: RAW.jumpVelocity,
  doubleJumpVelocity: RAW.doubleJumpVelocity,
  jumpCut: RAW.jumpCutPercent / 100,
  gravityJumpCut: RAW.gravityJumpCutPercent / 100,

  // Dash (milliseconds -> seconds)
  dashVelocity: RAW.dashVelocity,
  dashDuration: RAW.dashDurationMs / 1000,
  dashCooldown: RAW.dashCooldownMs / 1000,
  dashMaxCharges: RAW.dashMaxCharges,
  dashChargeRegen: RAW.dashChargeRegen,

  // Wall running / wall jumping (milliseconds -> seconds, percent -> multiplier)
  wallRunSpeed: RAW.wallRunSpeed,
  wallRunAccel: RAW.wallRunAccel,
  wallRunMaxTime: RAW.wallRunMaxTimeMs / 1000,
  wallJumpX: RAW.wallJumpX,
  wallJumpY: RAW.wallJumpY,
  wallStickGrip: RAW.wallStickGripPercent / 100,

  // Sliding (percent -> multiplier, milliseconds -> seconds)
  slideSpeed: RAW.slideSpeedPercent / 100,
  slideDecel: RAW.slideDecel,
  slideDuration: RAW.slideDurationMs / 1000,
  slideHeightRatio: RAW.slideHeightPercent / 100,

  // Input forgiveness (milliseconds -> seconds)
  coyoteTime: RAW.coyoteTimeMs / 1000,
  jumpBuffer: RAW.jumpBufferMs / 1000,
  inputBuffer: RAW.inputBufferMs / 1000,

  // Momentum
  maxSpeed: RAW.maxSpeed,

  // Physics loop
  physicsHz: RAW.physicsHz,
  maxSubSteps: RAW.maxSubSteps,
};

export function cloneConfig(
  src: PhysicsConfig
): PhysicsConfig {
  return { ...src };
}
