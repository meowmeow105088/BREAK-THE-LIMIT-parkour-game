// BREAK THE LIMIT - HUD (GDD 11.1).
//
// A lightweight DOM overlay (crisper than canvas text and cheaper to update).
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
}

export class HUD {
  private root: HTMLDivElement;
  private els: Record<string, HTMLElement> = {};

  constructor(container: HTMLElement) {
    this.root = document.createElement('div');
    this.root.className = 'hud';
    this.root.innerHTML = `
      <div class="hud-top-left">
        <div class="hud-level" id="hud-level">—</div>
        <div class="hud-region" id="hud-region">—</div>
      </div>
      <div class="hud-top-right">
        <div class="hud-time" id="hud-time">0.00s</div>
        <div class="hud-deaths" id="hud-deaths">Deaths 0</div>
      </div>
      <div class="hud-bottom-left">
        <div class="hud-speed"><span id="hud-speed">0.0</span> <span class="unit">u/s</span></div>
        <div class="hud-dash" id="hud-dash">DASH ▮▮▮</div>
        <div class="hud-grapple" id="hud-grapple">GRAPPLE ●</div>
      </div>
      <div class="hud-bottom-right">
        <div class="hud-score">FLOW <span id="hud-score">0</span></div>
        <div class="hud-combo" id="hud-combo">×1</div>
        <div class="hud-shards" id="hud-shards">◆ 0/0</div>
        <div class="hud-pr" id="hud-pr">PR 0.0</div>
      </div>
      <div class="hud-controls" id="hud-controls">
        A/D move · W/Space jump · Shift/F dash · S slide · R restart
      </div>
    `;
    container.appendChild(this.root);

    const ids = ['hud-level', 'hud-region', 'hud-time', 'hud-deaths', 'hud-speed', 'hud-dash', 'hud-grapple', 'hud-score', 'hud-combo', 'hud-shards', 'hud-pr'];
    for (const id of ids) this.els[id] = this.root.querySelector('#' + id)!;
  }

  update(d: HudData): void {
    this.els['hud-level'].textContent = d.level;
    this.els['hud-region'].textContent = d.region;
    this.els['hud-time'].textContent = d.time.toFixed(2) + 's';
    this.els['hud-deaths'].textContent = 'Deaths ' + d.deaths;
    this.els['hud-speed'].textContent = d.speed.toFixed(1);
    const pips = '▮'.repeat(d.dashCharges) + '▯'.repeat(Math.max(0, d.dashMax - d.dashCharges));
    this.els['hud-dash'].textContent = 'DASH ' + pips;
    this.els['hud-grapple'].textContent = d.grappleReady ? 'GRAPPLE ●' : 'GRAPPLE ○';
    this.els['hud-grapple'].style.color = d.grappleReady ? '#7fffd0' : '#445';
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
