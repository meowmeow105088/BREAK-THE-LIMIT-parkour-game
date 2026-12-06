// BREAK THE LIMIT - RaceSession: orchestrates a 2-player online race.
//
// One instance per Game. It owns the multiplayer lifecycle:
//   1. Connect (host or guest) via the NetAdapter.
//   2. Build the SAME extreme course on both sides from the room key's seed.
//   3. Run the countdown, stream inputs/positions, and detect finishes.
//   4. Declare the winner (HOST-AUTHORITATIVE) and show the result.
//
// Anti-cheat: the physics is deterministic, so the HOST replays the guest's
// input stream into a shadow MovementController. The guest can only "finish"
// when its shadow body actually crosses the finish line — a claim that the
// shadow never reaches is rejected. Winner = the first VALIDATED finish the
// host observes (its own finish is validated locally).
//
// The session draws its own UI overlays (waiting / countdown / race HUD /
// result) so it stays loosely coupled from the single-player Game internals.

import { NetAdapter } from '../net/NetAdapter';
import {
  Role,
  RaceMsg,
  packInput,
  unpackInput,
  seedFromKey,
} from '../net/RaceProtocol';
import { generateRaceLevel } from '../levels/RaceLevel';
import { LevelData } from '../levels/LevelLoader';
import { PhysicsWorld } from '../physics/PhysicsWorld';
import { LevelManager } from '../levels/LevelManager';
import { PhysicsConfig } from '../physics/PhysicsConfig';
import { PhysicsBody } from '../physics/PhysicsBody';
import { MovementController } from '../player/MovementController';
import { DynamicPlatforms } from '../levels/DynamicPlatforms';
import { GamepadActions, createActions } from '../input/InputManager';
import { shop } from '../systems/Shop';

export interface RaceCallbacks {
  onLevelReady(data: LevelData): void;
  onCountdown(n: number): void;
  onStart(): void;
  onFinish(localTimeMs: number, opponentTimeMs: number | null, won: boolean, winnerName: string): void;
  onRacerLost(): void;
}

interface RemoteState {
  x: number;
  y: number;
  dead: boolean;
}

export class RaceSession {
  private net = new NetAdapter();
  private role: Role = 'guest';
  private key = '';
  private cb: RaceCallbacks;
  private config: PhysicsConfig;
  private container: HTMLElement;

  private levelData: LevelData | null = null;
  private shadowWorld: PhysicsWorld | null = null;
  private shadowLevel: LevelManager | null = null;
  private shadow: MovementController | null = null;
  private shadowDynamics: DynamicPlatforms | null = null;

  private remote: RemoteState | null = null; // guest's live body (host-side)
  private guestFinished = false;
  private guestFinishMs: number | null = null;
  private guestInput: GamepadActions = createActions();

  private started = false;
  private finished = false; // race decided
  private raceTimeMs = 0;
  private lastInputSent = 0;
  private lastStateSent = 0;
  private lastPing = 0;
  private pingMs = 0;

  // ---- UI ----
  private overlay: HTMLElement | null = null;
  private hud: HTMLElement | null = null;
  private localName = 'YOU';
  private remoteName = 'RIVAL';

  constructor(container: HTMLElement, config: PhysicsConfig, cb: RaceCallbacks) {
    this.container = container;
    this.config = config;
    this.cb = cb;
    this.net.onStatus = (s, detail) => this.onStatus(s, detail);
    this.net.onMessage = (m) => this.onMessage(m);
    // Latency probe every 1.5s.
    setInterval(() => {
      if (this.net.state === 'connected' && !this.finished) this.net.send({ t: 'ping', at: Date.now() });
    }, 1500);
  }

  // ---------------- Connection ----------------
  private buildLevel(): void {
    const data = generateRaceLevel(seedFromKey(this.key));
    this.levelData = data;
    this.cb.onLevelReady(data);
    if (this.role === 'host') {
      // Host builds the shadow world for anti-cheat re-simulation.
      this.shadowWorld = new PhysicsWorld(this.config);
      this.shadowLevel = new LevelManager(data, this.shadowWorld);
      const body = new PhysicsBody();
      body.w = this.config.playerWidth;
      body.h = this.config.playerHeight;
      body.reset(this.shadowLevel.start.x, this.shadowLevel.start.y);
      this.shadow = new MovementController(body, this.shadowWorld, this.config);
      // Mirror the course's dynamic platform behaviours inside the shadow world
      // so the re-simulation matches what the guest actually experiences
      // (movers carry, crumbles/blinks phase, pads launch, belts push, ice
      // slides). It only steps once the race starts, matching the guest's
      // t=0-at-start reference (the guest resets its own clock in onStart).
      this.shadowDynamics = new DynamicPlatforms(this.shadowLevel.collision);
    }
  }

  /** Host a room with the given key. */
  host(key: string): void {
    this.role = 'host';
    this.key = key;
    this.localName = 'HOST';
    this.buildLevel();
    this.showOverlay('HOSTING', `Share the key with your racer:\n\n${key}`, 'waiting');
    void this.net.host(key);
  }

  /** Join a room using the given key. */
  join(key: string): void {
    this.role = 'guest';
    this.key = key;
    this.localName = 'GUEST';
    this.buildLevel();
    this.showOverlay('JOINING', `Connecting to room ${key}…`, 'waiting');
    void this.net.join(key);
  }

  private onStatus(s: 'idle' | 'signalling' | 'connected' | 'error', detail?: string): void {
    if (s === 'connected') {
      if (this.role === 'guest') {
        // Guest announces itself so the host can start.
        this.net.send({ t: 'hello', name: this.localName });
        this.updateOverlay('CONNECTED — waiting for the host to start…', 'waiting');
      }
      // Host updates its overlay when the guest's `hello` arrives.
    } else if (s === 'error') {
      if (!this.finished) {
        this.updateOverlay(`CONNECTION LOST\n${detail ?? ''}`, 'error');
        this.cb.onRacerLost();
      }
    }
  }

  private onMessage(m: RaceMsg): void {
    switch (m.t) {
      case 'hello': // guest -> host
        this.remoteName = (m.name as string) || 'RIVAL';
        this.updateOverlay(`RACER CONNECTED — press START RACE to go.`, 'ready');
        break;
      case 'welcome': // host -> guest
        this.remoteName = (m.name as string) || 'RIVAL';
        break;
      case 'count': // host -> guest
        this.cb.onCountdown(m.n as number);
        break;
      case 'start': // host -> guest
        this.beginRace();
        break;
      case 'state': {
        // host -> guest: the host's live body (what the guest sees as the rival).
        this.remote = { x: m.x as number, y: m.y as number, dead: !!m.dead };
        break;
      }
      case 'input': {
        // guest -> host: replay into the shadow for anti-cheat.
        this.guestInput = unpackInput(m.bits as number);
        break;
      }
      case 'finish': {
        // A racer reported finishing. The host validates; the guest trusts the host's result.
        if (this.role === 'guest') {
          // Only the host declares the winner; guest waits for `result`.
          if (m.winner === this.localName) this.pendingWin = true;
        }
        break;
      }
      case 'result':
        this.applyResult(m as { t: string; winner: string; me: boolean; myTimeMs: number; oppTimeMs: number | null });
        break;
      case 'ping':
        this.net.send({ t: 'pong', at: m.at as number });
        break;
      case 'pong':
        this.pingMs = Math.max(0, Date.now() - (m.at as number));
        break;
    }
  }

  private pendingWin = false;

  private applyResult(r: { winner: string; me: boolean; myTimeMs: number; oppTimeMs: number | null }): void {
    if (this.finished) return;
    this.finished = true;
    this.hideHud();
    this.cb.onFinish(r.myTimeMs, r.oppTimeMs, r.me, r.winner);
    this.showResult(r.me, r.winner, r.myTimeMs, r.oppTimeMs);
  }

  private beginRace(): void {
    if (this.started) return;
    this.started = true;
    this.raceTimeMs = 0;
    this.hideOverlay();
    this.cb.onStart();
    this.showHud();
  }

  // ---------------- Per-frame update (called by the Game every physics step) --
  /**
   * Advance the race one physics step. `dt` is the fixed step (1/60).
   * `localActions` is the local player's polled input (also used for the shadow).
   * `localFinished` tells us whether the local player just crossed the finish.
   */
  update(dt: number, localActions: GamepadActions, localBodyX: number, localBodyY: number, localDead: boolean, localFinished: boolean): void {
    if (!this.started || this.finished) return;
    this.raceTimeMs += dt * 1000;
    const now = Date.now();

    if (this.role === 'host') {
      // Anti-cheat: replay the guest's input into the shadow body.
      if (this.shadow && !this.guestFinished) {
        this.shadow.jetpackEnabled = shop.isUnlocked('jetpack');
        this.shadow.step(this.guestInput);
        // Same order as the live Game loop: dynamics step right after the
        // movement controller resolves collisions.
        this.shadowDynamics?.step(dt, this.shadow.body, this.shadow);
        const sb = this.shadow.body;
        const f = this.shadowLevel!.finish;
        if (
          sb.pos.x < f.x + f.w && sb.pos.x + sb.w > f.x &&
          sb.pos.y < f.y + f.h && sb.pos.y + sb.h > f.y
        ) {
          // The guest's shadow reached the finish — a VALID finish.
          this.guestFinished = true;
          this.guestFinishMs = this.raceTimeMs;
        }
        if (this.shadow.isDead) {
          // Respawn the shadow at the start so it can keep racing.
          const sw = this.config.playerWidth;
          this.shadow.respawn(this.shadowLevel!.start.x - sw / 2, this.shadowLevel!.start.y);
        }
      }
      // Send the host's live body to the guest (what they see as the rival).
      if (now - this.lastStateSent > 33) {
        this.lastStateSent = now;
        this.net.send({ t: 'state', x: localBodyX, y: localBodyY, dead: localDead });
      }
      // Host declares the winner from the two validated finishes.
      this.hostResolve(localFinished, localBodyX);
    } else {
      // Guest: stream our input to the host for validation.
      if (now - this.lastInputSent > 33) {
        this.lastInputSent = now;
        this.net.send({ t: 'input', bits: packInput(localActions) });
      }
      // If the guest crosses the finish, ask the host to validate.
      if (localFinished) {
        this.net.send({ t: 'finish', who: 'guest', frame: Math.round(this.raceTimeMs) });
      }
    }
    // Update the race HUD (rival marker + times).
    this.updateHud(localBodyX);
  }

  private hostResolve(localFinished: boolean, _localX: number): void {
    if (this.finished) return;
    const iFinished = localFinished; // host's own local finish (validated locally)
    const gFinished = this.guestFinished;
    if (!iFinished && !gFinished) return;
    let winner: string;
    let iWin: boolean;
    if (iFinished && gFinished) {
      iWin = (this.raceTimeMs || 0) <= (this.guestFinishMs ?? Infinity);
      winner = iWin ? this.localName : this.remoteName;
    } else {
      iWin = iFinished;
      winner = iWin ? this.localName : this.remoteName;
    }
    this.finished = true;
    const myTimeMs = Math.round(this.raceTimeMs);
    const oppTimeMs = gFinished ? Math.round(this.guestFinishMs!) : null;
    this.hideHud();
    this.cb.onFinish(myTimeMs, oppTimeMs, iWin, winner);
    // Broadcast the authoritative result to both sides.
    this.net.send({ t: 'result', winner, me: iWin, myTimeMs, oppTimeMs });
    this.showResult(iWin, winner, myTimeMs, oppTimeMs);
  }

  // ---------------- Countdown (host-driven, in lockstep) ----------------
  private countStep = 0;
  private countAccum = 0;
  private counting = false;

  /** Host only: begin the 3-2-1-0 countdown. */
  startRace(): void {
    if (this.role !== 'host' || this.counting || this.finished) return;
    this.counting = true;
    this.countStep = 3;
    this.countAccum = 0;
    this.cb.onCountdown(3);
  }

  /** Host only: advance the countdown one physics step. */
  updateCountdown(dt: number): void {
    if (!this.counting) return;
    this.countAccum += dt;
    if (this.countAccum >= 1) {
      this.countAccum = 0;
      this.countStep -= 1;
      if (this.countStep > 0) {
        this.cb.onCountdown(this.countStep);
        this.net.send({ t: 'count', n: this.countStep });
      } else {
        this.counting = false;
        this.beginRace();
        this.net.send({ t: 'start' });
        this.net.send({ t: 'welcome', name: this.localName });
      }
    }
  }

  /** The remote player's latest known world position (for the renderer). */
  get remoteState(): RemoteState | null {
    return this.remote;
  }

  get isHost(): boolean {
    return this.role === 'host';
  }

  /** The authoritative room key (server-issued for hosts, entered for guests). */
  get roomKey(): string {
    return this.key;
  }

  get ping(): number {
    return this.pingMs;
  }

  // ---------------- UI (self-contained overlays) ----------------
  private showOverlay(title: string, body: string, kind: 'waiting' | 'ready' | 'error'): void {
    this.hideOverlay();
    const el = document.createElement('div');
    el.style.cssText =
      'position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;' +
      'font-family:ui-monospace,monospace;color:#eaf2ff;text-align:center;background:rgba(8,10,24,0.82);';
    el.innerHTML =
      `<div style="font-size:15px;letter-spacing:.18em;color:#7fe9ff;">MULTIPLAYER RACE</div>` +
      `<h1 style="margin:0;font-size:30px;color:#7fffd0;letter-spacing:.06em;">${title}</h1>` +
      `<p style="font-size:15px;color:#bcd;white-space:pre-wrap;margin:8px 24px;">${body}</p>`;
    if (kind === 'ready' && this.role === 'host') this.appendStartBtn(el);
    document.body.appendChild(el);
    this.overlay = el;
  }

  private appendStartBtn(el: HTMLElement): void {
    const btn = document.createElement('button');
    btn.textContent = 'START RACE';
    btn.style.cssText =
      'margin-top:14px;cursor:pointer;font-family:inherit;font-size:16px;font-weight:800;letter-spacing:.1em;' +
      'color:#0b0e1a;background:#7fffd0;border:none;border-radius:10px;padding:12px 30px;box-shadow:0 0 22px rgba(127,255,208,.5);';
    btn.addEventListener('click', () => this.startRace());
    el.appendChild(btn);
  }

  private updateOverlay(body: string, kind: 'waiting' | 'ready' | 'error'): void {
    if (!this.overlay) {
      this.showOverlay('STATUS', body, kind);
      return;
    }
    const p = this.overlay.querySelector('p');
    if (p) p.textContent = body;
    const stale = this.overlay.querySelector('button');
    if (stale && !(kind === 'ready' && this.role === 'host')) stale.remove();
    if (kind === 'ready' && this.role === 'host' && !this.overlay.querySelector('button')) {
      this.appendStartBtn(this.overlay);
    }
  }

  private hideOverlay(): void {
    if (this.overlay) {
      this.overlay.remove();
      this.overlay = null;
    }
  }

  private showHud(): void {
    this.hideHud();
    const el = document.createElement('div');
    el.style.cssText =
      'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:41;pointer-events:none;' +
      'font-family:ui-monospace,monospace;color:#cfe9ff;text-align:center;' +
      'background:rgba(10,14,30,0.6);border:1px solid #22314f;border-radius:10px;padding:6px 18px;';
    el.innerHTML =
      `<span style="color:#7fffd0;font-weight:800;">YOU</span> <b class="r-time">0.00s</b>` +
      ` &nbsp;·&nbsp; <span style="color:#ff8fb0;font-weight:800;">RIVAL</span> <b class="r-opp">—</b>` +
      ` &nbsp;·&nbsp; <span style="color:#6a8;">${this.pingMs}ms</span>`;
    document.body.appendChild(el);
    this.hud = el;
  }

  private updateHud(_localX: number): void {
    if (!this.hud) return;
    const t = this.hud.querySelector('.r-time');
    if (t) t.textContent = (this.raceTimeMs / 1000).toFixed(2) + 's';
    const o = this.hud.querySelector('.r-opp');
    if (o) o.textContent = this.guestFinished && this.guestFinishMs != null ? (this.guestFinishMs / 1000).toFixed(2) + 's' : '—';
  }

  private hideHud(): void {
    if (this.hud) {
      this.hud.remove();
      this.hud = null;
    }
  }

  private showResult(won: boolean, winnerName: string, myTimeMs: number, oppTimeMs: number | null): void {
    this.hideOverlay();
    this.hideHud();
    const el = document.createElement('div');
    el.style.cssText =
      'position:fixed;inset:0;z-index:42;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;' +
      'font-family:ui-monospace,monospace;color:#fff;text-align:center;background:rgba(8,10,24,0.86);';
    const color = won ? '#7fffd0' : '#ff8fb0';
    el.innerHTML =
      `<h1 style="margin:0;font-size:44px;letter-spacing:.1em;color:${color};">${won ? 'VICTORY' : 'DEFEAT'}</h1>` +
      `<p style="font-size:16px;color:#bcd;">Winner: <b style="color:#7fffd0;">${winnerName}</b></p>` +
      `<p style="font-size:15px;color:#bcd;">Your time ${this.formatTime(myTimeMs)} &nbsp;·&nbsp; Rival ${oppTimeMs != null ? this.formatTime(oppTimeMs) : 'did not finish'}</p>` +
      `<button style="margin-top:14px;cursor:pointer;font-family:inherit;font-size:15px;font-weight:800;letter-spacing:.08em;color:#0b0e1a;background:#7fffd0;border:none;border-radius:8px;padding:11px 26px;">BACK TO MENU</button>`;
    el.querySelector('button')!.addEventListener('click', () => this.backToMenu());
    document.body.appendChild(el);
    this.overlay = el;
  }

  private formatTime(ms: number): string {
    return (ms / 1000).toFixed(2) + 's';
  }

  private backToMenu(): void {
    this.hideOverlay();
    this.hideHud();
    this.dispose();
    window.location.reload();
  }

  /** Stop timers and tear down the connection + UI. */
  dispose(): void {
    this.hideOverlay();
    this.hideHud();
    this.net.destroy();
    this.counting = false;
    this.finished = true;
  }
}
