// BREAK THE LIMIT - central timing source.
// GameLoop advances this; rendering reads it to draw interpolated positions.

export class Time {
  /** Elapsed game time in seconds (advances with the fixed physics clock). */
  game = 0;
  /** Elapsed real time in seconds (wall clock). */
  real = 0;
  /** Accumulated sub-step remainder (0..1) used for render interpolation. */
  alpha = 0;

  reset(): void {
    this.game = 0;
    this.real = 0;
    this.alpha = 0;
  }
}
