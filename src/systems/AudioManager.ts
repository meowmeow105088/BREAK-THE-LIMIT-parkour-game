// BREAK THE LIMIT - AudioManager (Web Audio API, GDD 12.3).
//
// Sound effects are synthesized at runtime (no audio files needed for the
// prototype). Each movement ability gets a distinct short cue, matching the
// list in the design doc: jump, double jump, dash, wall run, wall jump, vault,
// landing, collectibles, checkpoints. Region music is now a fully procedural
// synthwave track (see MusicEngine) that performs in real time, so it is a
// seamless loop and still needs no audio assets.

import { MusicEngine } from './MusicEngine';

export class AudioManager {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private enabled = true;
  private ambientStarted = false;
  // The current region's procedural track. Only the first level (Training
  // Grounds) has a composed track so far; the others keep the ambient drone.
  private music: MusicEngine | null = null;
  private musicRegion: string | null = null;
  private musicEnabled = true;

  /** Must be called from a user gesture (browser autoplay policy). */
  init(): void {
    if (this.ctx) return;
    try {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.35;
      this.master.connect(this.ctx.destination);
      // Music rides on its own bus (kept at a lower level than SFX) so the two
      // don't fight; both feed the master. Respect any music preference that was
      // applied before init() (e.g. a restored account's saved musicOn=false).
      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = this.musicEnabled ? 0.9 : 0;
      this.musicBus.connect(this.master);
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
  gravityFlip(): void {
    // A quick "whoosh" that sweeps down then back up — the sense of the world
    // rotating over.
    this.blip(900, 0.28, 'sawtooth', 0.3, 140);
    window.setTimeout(() => this.blip(200, 0.22, 'sine', 0.3, 760), 90);
  }
  grapple(): void {
    // A fast "zip" as the hook fires and the player is pulled toward the target.
    this.blip(300, 0.16, 'square', 0.32, 980);
    window.setTimeout(() => this.blip(1100, 0.1, 'sine', 0.28, 1600), 50);
  }
  jetpack(): void {
    // A short ignition "thump" + whoosh as the jetpack fires.
    this.blip(120, 0.12, 'sawtooth', 0.3, 60);
    window.setTimeout(() => this.blip(500, 0.14, 'sawtooth', 0.22, 1400), 25);
  }

  /** A gentle looping ambient pad (region music placeholder). */
  startAmbient(): void {
    if (!this.ctx || !this.master || this.ambientStarted) return;
    this.ambientStarted = true;
    // Route the drone through the music bus so the music on/off toggle controls
    // it too (the toggle mutes the bus, not the SFX master).
    const bus = this.musicBus ?? this.master;
    const t = this.ctx.currentTime;
    const pad = this.ctx.createGain();
    pad.gain.value = 0.05;
    pad.connect(bus);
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

  /**
   * Start the procedural synthwave track for a region. Only regions that have a
   * composed track (currently just the Training Grounds) play music; the others
   * fall back to the ambient drone. Call from a user gesture (the START button)
   * so the AudioContext is allowed to run. Re-calling with the same region is a
   * no-op; switching regions stops the current track and starts the new one.
   */
  playMusicForRegion(regionId: string): void {
    if (!this.ctx || !this.musicBus) {
      // Context not ready yet (init not called); remember intent and start the
      // drone instead so there is always *something* playing.
      this.startAmbient();
      return;
    }
    if (this.musicRegion === regionId && this.music) return;
    this.stopMusic();
    if (regionId === 'training-grounds' && this.musicEnabled) {
      this.music = new MusicEngine(this.ctx, this.musicBus);
      this.musicRegion = regionId;
      // Only run the ambient drone when there is no composed track.
      this.ambientStarted = false;
      this.music.start();
    } else {
      // No composed track for this region (or music is toggled off): use the drone.
      this.musicRegion = null;
      this.startAmbient();
    }
  }

  /** Stop any playing track (music or ambient) without closing the context. */
  stopMusic(): void {
    this.music?.stop();
    this.music = null;
    this.musicRegion = null;
  }

  get musicRegionId(): string | null {
    return this.musicRegion;
  }

  /** Toggle the region music only (SFX stay on). Returns the new state. */
  setMusicEnabled(on: boolean): boolean {
    this.musicEnabled = on;
    if (this.musicBus) this.musicBus.gain.value = on ? 0.9 : 0;
    if (on) {
      // (Re)start the current region's track. No-op if nothing is playing yet or
      // if the region has no composed track (the drone is already running).
      if (this.musicRegion === 'training-grounds' && !this.music) {
        if (this.ctx && this.musicBus) this.music = new MusicEngine(this.ctx, this.musicBus);
      }
      this.music?.start();
    } else {
      this.music?.stop();
    }
    return this.musicEnabled;
  }

  get isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  dispose(): void {
    this.music?.dispose();
    this.music = null;
    this.ctx?.close().catch(() => void 0);
    this.ctx = null;
  }
}
