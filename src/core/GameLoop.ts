
// BREAK THE LIMIT - GameLoop
// Fixed 60Hz physics, independent of rendering FPS.

export interface LoopCallbacks {
  onPhysics(dt: number): void;
  onRender(dtReal: number): void;
}

// Physics settings
const PHYSICS_HZ = 60;
const MAX_SUBSTEPS = 8;
const MAX_FRAME_GAP = 0.25;
const MILLISECONDS_PER_SECOND = 1000;

export class GameLoop {
  private hz: number;
  private stepTime: number;
  private accumulator = 0;
  private last = 0;
  private running = false;
  private maxSubSteps: number;
  private alpha = 0;
  private rafId = 0;

  private cb: LoopCallbacks;

  constructor(
    hz: number = PHYSICS_HZ,
    cb: LoopCallbacks,
    maxSubSteps = MAX_SUBSTEPS
  ) {
    this.hz = hz;
    this.stepTime = 1 / hz;
    this.maxSubSteps = maxSubSteps;
    this.cb = cb;
  }

  start(): void {
    if (this.running) return;

    this.running = true;
    this.last = performance.now();

    this.rafId = requestAnimationFrame(this.frame);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }

  reset(): void {
    this.accumulator = 0;
    this.alpha = 0;
  }

  getAlpha(): number {
    return this.alpha;
  }

  private frame = (now: number): void => {
    if (!this.running) return;

    this.rafId = requestAnimationFrame(this.frame);

    let dtReal =
      (now - this.last) / MILLISECONDS_PER_SECOND;

    this.last = now;

    // Prevent huge frame gaps.
    if (dtReal > MAX_FRAME_GAP) {
      dtReal = MAX_FRAME_GAP;
    }

    this.accumulator += dtReal;

    let steps = 0;

    while (this.accumulator >= this.stepTime) {
      this.cb.onPhysics(this.stepTime);

      this.accumulator -= this.stepTime;
      steps++;

      if (steps >= this.maxSubSteps) {
        // Prevent a spiral of death.
        this.accumulator = 0;
        break;
      }
    }

    this.alpha = this.accumulator / this.stepTime;

    this.cb.onRender(dtReal);
  };
}
