// BREAK THE LIMIT - MusicEngine (procedural Web Audio, Region 1: Training Grounds).
//
// The game ships NO audio files (see AudioManager: "synthesized at runtime").
// This engine composes and performs a ~2-minute instrumental SYNTHWAVE track in
// real time, so it is a perfect seamless loop and needs no asset download.
//
// Track (per the brief):
//   * atmospheric synthwave pads + bright arpeggio / supersaw lead melody
//   * punchy electronic drums (kick / snare / hat) + a driving rhythmic bassline
//   * mysterious -> adventurous -> exciting, "the beginning of a journey"
//   * energy + percussion build up as the track develops, then resolves
//   * 140 BPM, 32-bar phrase (~110.8s), instrumental, loops seamlessly
//
// Implementation: the classic "A Tale of Two Clocks" look-ahead scheduler. A JS
// interval fires every ~25ms and schedules any notes whose Web-Audio start time
// falls inside a small window ahead of ctx.currentTime. Because notes are placed
// on the sample-accurate Web-Audio clock (not setInterval), the timing is tight.
// The arrangement is a fixed 32-bar phrase and scheduling is a pure function of
// (phrase position), so when the phrase wraps the audio is continuous -> a
// seamless loop.

const BPM = 140;
const SIX = 60 / BPM / 4; // seconds per sixteenth note = 0.10714...
const STEPS_PER_BAR = 16;
const BARS = 32; // ~110.8s, then loops seamlessly

// A2 / E2 / G2 / B2 / D3 / F#3 / A3 (A-minor / Dorian flavour)
const A2 = 110.0, E2 = 82.407, G2 = 98.0, B2 = 123.471, D3 = 146.832, Fs3 = 185.0, A3 = 220.0;

interface Note { step: number; freq: number; len: number; } // len in sixteenth units

// Lead melody (bright supersaw). One phrase = 4 bars = 64 sixteenths. The
// repeating 1-1-1 pattern with rests is the "call-and-response" hook; the final
// 3-step note gives the phrase a sense of landing.
const LEAD: Note[][] = [
  [{ step: 0, freq: A3, len: 1 }, { step: 2, freq: A3, len: 1 }, { step: 4, freq: A3, len: 1 }, { step: 8, freq: A3, len: 1 }, { step: 12, freq: A3, len: 3 }],
  [{ step: 0, freq: B2, len: 1 }, { step: 2, freq: B2, len: 1 }, { step: 4, freq: B2, len: 1 }, { step: 8, freq: B2, len: 1 }, { step: 12, freq: A3, len: 3 }],
  [{ step: 0, freq: G2, len: 1 }, { step: 2, freq: G2, len: 1 }, { step: 4, freq: G2, len: 1 }, { step: 8, freq: G2, len: 1 }, { step: 12, freq: E2, len: 3 }],
  [{ step: 0, freq: E2, len: 1 }, { step: 2, freq: E2, len: 1 }, { step: 4, freq: E2, len: 1 }, { step: 8, freq: E2, len: 1 }, { step: 12, freq: D3, len: 3 }],
];

// Bright arpeggio (eighth notes) - "the journey". One bar = 16 steps.
const ARP: Note[][] = [
  [{ step: 0, freq: A3, len: 1 }, { step: 2, freq: B2, len: 1 }, { step: 4, freq: D3, len: 1 }, { step: 6, freq: B2, len: 1 }, { step: 8, freq: A3, len: 1 }, { step: 10, freq: B2, len: 1 }, { step: 12, freq: D3, len: 1 }, { step: 14, freq: B2, len: 1 }],
  [{ step: 0, freq: A3, len: 1 }, { step: 2, freq: B2, len: 1 }, { step: 4, freq: E2, len: 1 }, { step: 6, freq: B2, len: 1 }, { step: 8, freq: A3, len: 1 }, { step: 10, freq: B2, len: 1 }, { step: 12, freq: E2, len: 1 }, { step: 14, freq: B2, len: 1 }],
  [{ step: 0, freq: G2, len: 1 }, { step: 2, freq: B2, len: 1 }, { step: 4, freq: D3, len: 1 }, { step: 6, freq: B2, len: 1 }, { step: 8, freq: G2, len: 1 }, { step: 10, freq: B2, len: 1 }, { step: 12, freq: D3, len: 1 }, { step: 14, freq: B2, len: 1 }],
  [{ step: 0, freq: E2, len: 1 }, { step: 2, freq: G2, len: 1 }, { step: 4, freq: B2, len: 1 }, { step: 6, freq: G2, len: 1 }, { step: 8, freq: E2, len: 1 }, { step: 10, freq: G2, len: 1 }, { step: 12, freq: B2, len: 1 }, { step: 14, freq: G2, len: 1 }],
];

// Chord changes (every 2 bars) for the pad: [root, third, fifth].
// Am -> Em -> F# major -> D minor -> (repeat). 16 changes across 32 bars.
const CHORDS: [number, number, number][] = [
  [A2, B2, E2], [A2, B2, E2], // Am
  [E2, G2, B2], [E2, G2, B2], // Em
  [Fs3, B2, E2], [Fs3, B2, E2], // F# major (the "adventure lift")
  [D3, E2, A2], [D3, E2, A2], // D minor
  [A2, B2, E2], [A2, B2, E2], // Am
  [E2, G2, B2], [E2, G2, B2], // Em
  [Fs3, B2, E2], [Fs3, B2, E2], // F# major
  [D3, E2, A2], [A2, B2, E2], // D minor -> Am (resolves into the loop)
];

// Rhythmic bassline. One bar = 16 steps.
const BASS: Note[][] = [
  [{ step: 0, freq: A2, len: 3 }, { step: 3, freq: A2, len: 1 }, { step: 4, freq: A2, len: 3 }, { step: 7, freq: A2, len: 1 }, { step: 8, freq: B2, len: 3 }, { step: 11, freq: B2, len: 1 }, { step: 12, freq: A2, len: 3 }],
  [{ step: 0, freq: E2, len: 3 }, { step: 3, freq: E2, len: 1 }, { step: 4, freq: E2, len: 3 }, { step: 7, freq: E2, len: 1 }, { step: 8, freq: G2, len: 3 }, { step: 11, freq: G2, len: 1 }, { step: 12, freq: E2, len: 3 }],
  [{ step: 0, freq: Fs3, len: 3 }, { step: 3, freq: Fs3, len: 1 }, { step: 4, freq: Fs3, len: 3 }, { step: 7, freq: Fs3, len: 1 }, { step: 8, freq: B2, len: 3 }, { step: 11, freq: B2, len: 1 }, { step: 12, freq: Fs3, len: 3 }],
  [{ step: 0, freq: D3, len: 3 }, { step: 3, freq: D3, len: 1 }, { step: 4, freq: D3, len: 3 }, { step: 7, freq: D3, len: 1 }, { step: 8, freq: A2, len: 3 }, { step: 11, freq: A2, len: 1 }, { step: 12, freq: D3, len: 3 }],
];

// Energy gate for each of the 32 bars. 0 = pads + arp only (mysterious),
// 1 = + kick + bass, 2 = + snare + 8th hats (adventurous), 3 = + 16th hats + rim
// (exciting). This is the "gradually introduce more energy & percussion" build.
function barEnergy(bar: number): number {
  if (bar < 4) return 0;
  if (bar < 12) return 1;
  if (bar < 24) return 2;
  if (bar < 30) return 3;
  return 1; // bars 30-31: pull back so the loop resolves -> seamless
}

export class MusicEngine {
  private ctx: BaseAudioContext;
  private out: GainNode;
  private timer: number | null = null;
  private nextStep = 0; // absolute step (unbounded while playing)
  private nextTime = 0; // Web-Audio time for nextStep
  private readonly lookahead = 0.12; // schedule ~120ms ahead
  private readonly tickMs = 25; // re-check for due notes every 25ms
  private noiseBuf: AudioBuffer;

  constructor(ctx: BaseAudioContext, dest: AudioNode) {
    this.ctx = ctx;
    this.out = ctx.createGain();
    this.out.gain.value = 0.85;
    // A gentle low-cut keeps the kick from muddying the SFX bus, and a soft
    // compressor keeps the whole mix clean at higher volumes.
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 30;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 24;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;
    this.out.connect(hp).connect(comp).connect(dest);
    this.noiseBuf = this.makeNoise();
  }

  private makeNoise(): AudioBuffer {
    const len = Math.floor(this.ctx.sampleRate * 0.2);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  start(): void {
    if (this.timer !== null) return;
    this.nextStep = 0;
    this.nextTime = this.ctx.currentTime + 0.06; // small pre-roll
    this.timer = window.setInterval(() => this.tick(), this.tickMs);
  }

  stop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  get isPlaying(): boolean {
    return this.timer !== null;
  }

  private tick(): void {
    const ahead = this.ctx.currentTime + this.lookahead;
    while (this.nextTime < ahead) {
      this.scheduleStep(this.nextStep, this.nextTime);
      this.nextStep += 1;
      this.nextTime += SIX;
    }
  }

  private scheduleStep(step: number, t: number): void {
    const bar = Math.floor(step / STEPS_PER_BAR) % BARS; // wraps -> seamless
    const s = step % STEPS_PER_BAR; // 0..15 within the bar
    const e = barEnergy(bar);

    // Pads (always): a warm supersaw chord, one every 2 bars (32 steps).
    if (step % 32 === 0) {
      const [r, th, f] = CHORDS[Math.floor(step / 32) % CHORDS.length];
      this.padChord(r, th, f, t, 32 * SIX);
    }

    // Arp (always): bright eighths.
    const arpBar = bar % ARP.length;
    for (const n of ARP[arpBar]) {
      if (n.step === s) this.arp(t, n.freq, SIX * 1.6);
    }

    // Bass (energy >= 1).
    if (e >= 1) {
      const bassBar = bar % BASS.length;
      for (const n of BASS[bassBar]) {
        if (n.step === s) this.bass(t, n.freq, SIX * n.len * 0.92);
      }
    }

    // Drums.
    if (e >= 1) {
      if (s % 4 === 0) this.kick(t, e === 3 ? 1.0 : 0.85);
      if (e === 3 && s === 14) this.kick(t, 0.7);
    }
    if (e >= 2 && (s === 4 || s === 12)) this.snare(t, 0.8);
    if (e >= 2 && s % 2 === 0) this.hat(t, 0.16, s % 4 === 2);
    if (e === 3) {
      if (s % 2 === 1) this.hat(t, 0.1, true);
      if (s === 3 || s === 11) this.rim(t, 0.3);
    }
  }


  // ---------------- voices ----------------
  private padChord(f1: number, f2: number, f3: number, t: number, dur: number): void {
    const g = this.ctx.createGain();
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(900, t);
    lp.frequency.linearRampToValueAtTime(1600, t + dur * 0.5);
    lp.frequency.linearRampToValueAtTime(700, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + dur * 0.25);
    g.gain.setValueAtTime(0.16, t + dur * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(lp).connect(this.out);
    for (const f of [f1, f2, f3]) {
      this.sawPair(f, t, dur, g, 0.06);
      this.sawPair(f * 2, t, dur, g, 0.03); // octave sparkle
    }
  }

  // A detuned saw pair (two oscillators slightly apart) -> the classic
  // synthwave "supersaw" width, feeding the given gain node.
  private sawPair(freq: number, t: number, dur: number, dest: AudioNode, amp: number): void {
    for (const det of [-7, 7]) {
      const o = this.ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = freq;
      o.detune.value = det;
      const og = this.ctx.createGain();
      og.gain.value = amp;
      o.connect(og).connect(dest);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  }

  private arp(t: number, freq: number, dur: number): void {
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = freq;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2200;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp).connect(g).connect(this.out);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  private bass(t: number, freq: number, dur: number): void {
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = freq;
    const o2 = this.ctx.createOscillator();
    o2.type = 'square';
    o2.frequency.value = freq / 2;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(600, t);
    lp.frequency.exponentialRampToValueAtTime(180, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp);
    o2.connect(lp);
    lp.connect(g).connect(this.out);
    o.start(t); o.stop(t + dur + 0.02);
    o2.start(t); o2.stop(t + dur + 0.02);
  }


  // ---------------- drums ----------------
  private kick(t: number, vel: number): void {
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.9 * vel, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g).connect(this.out);
    o.start(t);
    o.stop(t + 0.3);
  }

  private snare(t: number, vel: number): void {
    const n = this.noise();
    const nf = this.ctx.createBiquadFilter();
    nf.type = 'highpass';
    nf.frequency.value = 1800;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.5 * vel, t + 0.003);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    n.connect(nf).connect(ng).connect(this.out);
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(190, t);
    o.frequency.exponentialRampToValueAtTime(120, t + 0.1);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.28 * vel, t + 0.003);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(og).connect(this.out);
    o.start(t); o.stop(t + 0.14);
  }

  private hat(t: number, vol: number, open: boolean): void {
    const n = this.noise();
    const f = this.ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 7000;
    const g = this.ctx.createGain();
    const dur = open ? 0.12 : 0.04;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f).connect(g).connect(this.out);
  }

  private rim(t: number, vel: number): void {
    const o = this.ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = 1700;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12 * vel, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    o.connect(g).connect(this.out);
    o.start(t);
    o.stop(t + 0.04);
  }

  private noise(): AudioBufferSourceNode {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = false;
    return src;
  }

  dispose(): void {
    this.stop();
    this.out.disconnect();
  }
}

