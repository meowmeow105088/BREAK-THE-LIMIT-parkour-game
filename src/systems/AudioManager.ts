// BREAK THE LIMIT - AudioManager (Web Audio API, GDD 12.3).
//
// Sound effects are synthesized at runtime (no audio files needed for the
// prototype). Each movement ability gets a distinct short cue, matching the
// list in the design doc: jump, double jump, dash, wall run, wall jump, vault,
// landing, collectibles, checkpoints. A simple ambient drone is the stand-in
// for region music.

export class AudioManager {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private enabled = true;
  private ambientStarted = false;

  /** Must be called from a user gesture (browser autoplay policy). */
  init(): void {
    if (this.ctx) return;
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.35;
      this.master.connect(this.ctx.destination);
    } catch {
      this.ctx = null;
    }
  }

  resume(): void {
    this.ctx?.resume().catch(() => void 0);
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    if (this.master) this.master.gain.value = on ? 0.35 : 0;
  }

  get isReady(): boolean {
    return !!this.ctx && this.enabled;
  }

  private blip(freq: number, dur: number, type: OscillatorType, vol = 0.5, sweepTo?: number): void {
    if (!this.isReady || !this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (sweepTo !== undefined) osc.frequency.exponentialRampToValueAtTime(Math.max(1, sweepTo), t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  jump(): void {
    this.blip(320, 0.12, 'square', 0.35, 520);
  }
  doubleJump(): void {
    this.blip(420, 0.12, 'square', 0.35, 720);
  }
  dash(): void {
    this.blip(900, 0.18, 'sawtooth', 0.3, 300);
  }
  wallRun(): void {
    this.blip(200, 0.1, 'triangle', 0.25, 260);
  }
  wallJump(): void {
    this.blip(360, 0.14, 'square', 0.35, 620);
  }
  slide(): void {
    this.blip(160, 0.2, 'sawtooth', 0.25, 90);
  }
  vault(): void {
    this.blip(280, 0.1, 'triangle', 0.3, 420);
  }
  land(): void {
    this.blip(120, 0.08, 'sine', 0.3, 80);
  }
  collect(): void {
    this.blip(880, 0.12, 'sine', 0.4, 1320);
    window.setTimeout(() => this.blip(1320, 0.12, 'sine', 0.35, 1760), 60);
  }
  checkpoint(): void {
    this.blip(660, 0.15, 'sine', 0.35, 990);
  }
  finish(): void {
    this.blip(523, 0.12, 'square', 0.4);
    window.setTimeout(() => this.blip(659, 0.12, 'square', 0.4), 110);
    window.setTimeout(() => this.blip(784, 0.2, 'square', 0.4), 220);
  }
  death(): void {
    this.blip(300, 0.3, 'sawtooth', 0.35, 60);
  }

  /** A gentle looping ambient pad (region music placeholder). */
  startAmbient(): void {
    if (!this.ctx || !this.master || this.ambientStarted) return;
    this.ambientStarted = true;
    const t = this.ctx.currentTime;
    const pad = this.ctx.createGain();
    pad.gain.value = 0.05;
    pad.connect(this.master);
    const freqs = [110, 165, 220];
    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.connect(pad);
      osc.start(t);
    }
    // Slow LFO on the pad.
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.1;
    lfoGain.gain.value = 0.03;
    lfo.connect(lfoGain).connect(pad.gain);
    lfo.start(t);
  }

  dispose(): void {
    this.ctx?.close().catch(() => void 0);
    this.ctx = null;
  }
}
