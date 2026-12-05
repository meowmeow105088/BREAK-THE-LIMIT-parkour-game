// BREAK THE LIMIT - player movement states (GDD 5.4 Physics States).
//
// A proper state machine is the core of "Movement Prototype 2.0". Each frame
// the movement controller picks the state that best describes the player, and
// abilities branch on it. Transitions are driven by the controller, not by
// ad-hoc flags, so contradictory states (e.g. "grounded + wall running") cannot
// accidentally coexist.

export enum PlayerState {
  Idle = 'Idle',
  Running = 'Running',
  Jumping = 'Jumping',
  Falling = 'Falling',
  Sliding = 'Sliding',
  WallRunning = 'WallRunning',
  WallJumping = 'WallJumping',
  Dashing = 'Dashing',
  Grappling = 'Grappling',
  Jetpacking = 'Jetpacking',
  LedgeGrabbing = 'LedgeGrabbing',
  Vaulting = 'Vaulting',
  GravityInverted = 'GravityInverted',
  Dead = 'Dead',
}

export const STATE_LABEL: Record<PlayerState, string> = {
  [PlayerState.Idle]: 'IDLE',
  [PlayerState.Running]: 'RUN',
  [PlayerState.Jumping]: 'JUMP',
  [PlayerState.Falling]: 'FALL',
  [PlayerState.Sliding]: 'SLIDE',
  [PlayerState.WallRunning]: 'WALL RUN',
  [PlayerState.WallJumping]: 'WALL JUMP',
  [PlayerState.Dashing]: 'DASH',
  [PlayerState.Grappling]: 'GRAPPLE',
  [PlayerState.Jetpacking]: 'JETPACK',
  [PlayerState.LedgeGrabbing]: 'LEDGE',
  [PlayerState.Vaulting]: 'VAULT',
  [PlayerState.GravityInverted]: 'GRAVITY',
  [PlayerState.Dead]: 'DEAD',
};
