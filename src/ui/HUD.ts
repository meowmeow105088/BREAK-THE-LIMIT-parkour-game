// BREAK THE LIMIT - HUD (GDD 11.1).
//
// A lightweight DOM overlay (crisper than canvas text and cheaper to update).
// Laid out like a classic side-scroller: one row of labelled columns across
// the top (level, flow score, shards, speed, deaths, time), with the ability
// readouts (dash / grapple / gravity) tucked in the bottom-left corner.
// Shows: current speed, region & level, dash charges, grapple availability,
// timer, medal target, flow score, combo multiplier — the full HUD list from
// the design doc. It also hosts the controls hint and the "restart" affordance.

export interface HudData {
  speed: number;
  region: string;
  level: string;
  dashCharges: number;
  dashMax: number;
  grappleReady: boolean;
  time: number; // seconds
  flowScore: number;
  combo: number;
  maxSpeed: number; // personal run record
  deaths: number;
  shards: number;
  shardsTotal: number;
  gravityFlipped: boolean; // true when the gravity-flip (Q) is active
}

export class HUD {
  private root: HTMLDivElement;
  private els: Record<string, HTMLElement> = {};
  private musicBtn: HTMLButtonElement | null = null;
  private musicOn = true;

  constructor(container: HTMLElement) {
    this.root = document.createElement('div');
    this.root.className = 'hud';
    this.root.innerHTML = `
      <div class="hud-bar">
        <div class="hud-col hud-col-level">
          <div class="hud-label">LEVEL</div>
          <div class="hud-level" id="hud-level">—</div>
          <div class="hud-region" id="hud-region">—</div>
        </div>
        <div class="hud-col">
          <div class="hud-label">FLOW</div>
          <div class="hud-value"><span class="hud-score" id="hud-score">0</span> <span class="hud-combo" id="hud-combo">×1</span></div>
        </div>
        <div class="hud-col">
          <div class="hud-label">SHARDS</div>
          <div class="hud-value hud-shards" id="hud-shards">◆ 0/0</div>
        </div>
        <div class="hud-col">
          <div class="hud-label">SPEED</div>
          <div class="hud-value hud-speed"><span id="hud-speed">0.0</span><span class="unit"> u/s</span></div>
          <div class="hud-pr" id="hud-pr">PR 0.0</div>
        </div>
        <div class="hud-col">
          <div class="hud-label">DEATHS</div>
          <div class="hud-value hud-deaths" id="hud-deaths">0</div>
        </div>
        <div class="hud-col">
          <div class="hud-label">TIME</div>
          <div class="hud-value hud-time" id="hud-time">0.00</div>
        </div>
      </div>
      <div class="hud-bottom-left">
        <div class="hud-dash" id="hud-dash">DASH ▮▮▮</div>
        <div class="hud-grapple" id="hud-grapple">GRAPPLE ●</div>
        <div class="hud-gravity" id="hud-gravity">GRAVITY ↓</div>
      </div>
      <div class="hud-music" id="hud-music">
        <button class="hud-music-btn" id="hud-music-btn" title="Toggle music (M)">🎵 MUSIC ON</button>
      </div>
      <div class="hud-controls" id="hud-controls">
        A/D move · W/Space jump · Shift/F dash · S slide · T grapple · Q gravity-flip · M music · R restart
      </div>
    `;
    container.appendChild(this.root);

    const ids = ['hud-level', 'hud-region', 'hud-time', 'hud-deaths', 'hud-speed', 'hud-dash', 'hud-grapple', 'hud-gravity', 'hud-score', 'hud-combo', 'hud-shards', 'hud-pr'];
    for (const id of ids) this.els[id] = this.root.querySelector('#' + id)!;

    // Music toggle button (pointer-events re-enabled since the HUD root is none).
    this.musicBtn = this.root.querySelector('#hud-music-btn') as HTMLButtonElement;
    if (this.musicBtn) {
      this.musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleMusic();
      });
    }
  }

  /**
   * Wire up the music toggle. The callback toggles the audio manager's music
   * state and returns the new on/off value, so the button label stays in sync.
   */
  setMusicToggle(toggle: () => boolean): void {
    this._toggle = toggle;
  }

  private _toggle: (() => boolean) | null = null;

  /** Flip the music state (via the wired callback) and update the label. */
  toggleMusic(): void {
    if (!this._toggle) return;
    this.musicOn = this._toggle();
    this.updateMusicBtn();
  }

  /** Reflect an externally-set music state (e.g. after audio init) on the button. */
  setMusicState(on: boolean): void {
    this.musicOn = on;
    this.updateMusicBtn();
  }

  private updateMusicBtn(): void {
    if (!this.musicBtn) return;
    this.musicBtn.textContent = this.musicOn ? '🎵 MUSIC ON' : '🔇 MUSIC OFF';
    this.musicBtn.classList.toggle('off', !this.musicOn);
  }

  update(d: HudData): void {
    this.els['hud-level'].textContent = d.level;
    this.els['hud-region'].textContent = d.region;
    this.els['hud-time'].textContent = d.time.toFixed(2);
    this.els['hud-deaths'].textContent = String(d.deaths);
    this.els['hud-speed'].textContent = d.speed.toFixed(1);
    const pips = '▮'.repeat(d.dashCharges) + '▯'.repeat(Math.max(0, d.dashMax - d.dashCharges));
    this.els['hud-dash'].textContent = 'DASH ' + pips;
    this.els['hud-grapple'].textContent = d.grappleReady ? 'GRAPPLE ●' : 'GRAPPLE ○';
    this.els['hud-grapple'].style.color = d.grappleReady ? '#7fffd0' : '#445';
    this.els['hud-gravity'].textContent = d.gravityFlipped ? 'GRAVITY ↑' : 'GRAVITY ↓';
    this.els['hud-gravity'].style.color = d.gravityFlipped ? '#ffd84d' : '#5f7a8a';
    this.els['hud-score'].textContent = String(d.flowScore);
    this.els['hud-combo'].textContent = '×' + d.combo;
    this.els['hud-combo'].style.color = d.combo > 1 ? '#ffd84d' : '#889';
    this.els['hud-shards'].textContent = '◆ ' + d.shards + '/' + d.shardsTotal;
    this.els['hud-pr'].textContent = 'PR ' + d.maxSpeed.toFixed(1);
  }

  flash(message: string): void {
    const el = document.createElement('div');
    el.className = 'hud-flash';
    el.textContent = message;
    this.root.appendChild(el);
    window.setTimeout(() => el.remove(), 1600);
  }

  dispose(): void {
    this.root.remove();
  }
}
