// BREAK THE LIMIT - Game: top-level orchestrator.
//
// Wires the systems together: input -> movement controller -> physics -> world,
// plus camera, rendering (Three.js background + 2D game canvas), audio, HUD,
// score/combo, checkpoints, collectibles, finish trigger, and death/restart.
//
// This is the FIRST PLAYABLE BUILD scope from the GDD (section 15): one
// character, one test course, all core movement, momentum, collision, camera,
// and a restart button — built so it feels good to control before more is added.

import { EventBus } from './EventBus';
import { Time } from './Time';
import { GameLoop } from './GameLoop';
import { DEFAULT_CONFIG, PhysicsConfig } from '../physics/PhysicsConfig';
import { PhysicsWorld } from '../physics/PhysicsWorld';
import { PhysicsBody } from '../physics/PhysicsBody';
import { Player } from '../player/Player';
import { LevelManager } from '../levels/LevelManager';
import { loadLevel, LevelData } from '../levels/LevelLoader';
import { KeyboardInput } from '../input/KeyboardInput';
import { TouchInput } from '../input/TouchInput';
import { FocusManager } from '../input/FocusManager';
import { GamepadActions, createActions } from '../input/InputManager';
import { Camera } from '../rendering/Camera';
import { GameRenderer, PlayerRender } from '../rendering/GameRenderer';
import { ThreeBackground } from '../rendering/Background';
import { HUD } from '../ui/HUD';
import { AudioManager } from '../systems/AudioManager';

export interface GameOptions {
  showDebug?: boolean;
}

export class Game {
  private container: HTMLElement;
  private events = new EventBus();
  private time = new Time();
  private config: PhysicsConfig = { ...DEFAULT_CONFIG };
  private world: PhysicsWorld;
  private player!: Player;
  private level!: LevelManager;
  private loop: GameLoop;

  private keyboard = new KeyboardInput();
  private touch = new TouchInput();
  private focus = new FocusManager(document.body);

  private cam = new Camera();
  private renderer!: GameRenderer;
  private bg!: ThreeBackground;
  private hud!: HUD;
  private audio = new AudioManager();

  private prevBody = new PhysicsBody();
  private trail: { x: number; y: number; life: number }[] = [];

  private flow = 0;
  private combo = 1;
  private comboTimer = 0;
  private readonly comboWindow = 1.4;

  private runTime = 0;
  private deaths = 0;
  private shards = 0;
  private finished = false;
  private respawnTimer = 0;

  private levelData: LevelData;
  private showDebug: boolean;

  constructor(container: HTMLElement, levelRaw: unknown, options: GameOptions = {}) {
    this.container = container;
    this.levelData = loadLevel(levelRaw);
    this.showDebug = options.showDebug ?? false;
    this.world = new PhysicsWorld(this.config);
    this.loop = new GameLoop(this.config.physicsHz, {
      onPhysics: (dt) => this.physicsStep(dt),
      onRender: (dt) => this.renderFrame(dt),
    });
    this.setupDOM();
    this.loadLevel();
  }

  private setupDOM(): void {
    const bgCanvas = document.createElement('canvas');
    bgCanvas.id = 'bg-canvas';
    const fgCanvas = document.createElement('canvas');
    fgCanvas.id = 'fg-canvas';
    this.container.appendChild(bgCanvas);
    this.container.appendChild(fgCanvas);

    const style = (c: HTMLCanvasElement) => {
      c.style.position = 'absolute';
      c.style.inset = '0';
      c.style.width = '100%';
      c.style.height = '100%';
    };
    style(bgCanvas);
    style(fgCanvas);
    bgCanvas.style.zIndex = '1';
    fgCanvas.style.zIndex = '2';
    fgCanvas.style.pointerEvents = 'none';

    this.bg = new ThreeBackground(bgCanvas);
    this.renderer = new GameRenderer(fgCanvas, { showDebug: this.showDebug });
    this.hud = new HUD(this.container);

    const restart = document.createElement('button');
    restart.id = 'restart-btn';
    restart.textContent = '↻ Restart';
    restart.style.cssText =
      'position:fixed;top:12px;right:12px;z-index:6;pointer-events:auto;cursor:pointer;' +
      'font-family:ui-monospace,monospace;font-size:13px;font-weight:700;color:#0b0e1a;' +
      'background:#7fffd0;border:none;border-radius:8px;padding:8px 14px;' +
      'box-shadow:0 0 14px rgba(127,255,208,0.4);';
    restart.addEventListener('click', () => this.restartLevel());
    this.container.appendChild(restart);

    this.buildTouchControls();
    this.onResize();
    window.addEventListener('resize', this.onResize);

    const boot = document.getElementById('boot');
    if (boot) boot.classList.add('hidden');
  }

  private onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.bg.resize(w, h);
    this.renderer.resize(w, h, dpr);
    this.cam.setZoom(Math.max(28, Math.min(52, h / 16)));
  };


  private loadLevel(): void {
    this.level = new LevelManager(this.levelData, this.world);
    this.player = new Player(this.level.start.x, this.level.start.y, this.world, this.config, {
      onJump: (d) => {
        if (d) this.audio.doubleJump();
        else this.audio.jump();
        this.addFlow(d ? 25 : 10);
      },
      onDash: () => {
        this.audio.dash();
        this.addFlow(20);
      },
      onSlide: () => {
        this.audio.slide();
        this.addFlow(15);
      },
      onWallJump: () => {
        this.audio.wallJump();
        this.addFlow(25);
      },
      onWallRun: () => this.audio.wallRun(),
      onLand: () => this.audio.land(),
    });
    this.cam.setBounds(this.level.cameraBounds());
    this.cam.snap(this.player.body.cx, this.player.body.cy);
    this.syncPrevBody();
  }

  private buildTouchControls(): void {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (!isTouch) return;

    const btn = (label: string, action: string, css: string): HTMLElement => {
      const b = document.createElement('button');
      b.textContent = label;
      b.className = 'touch-btn';
      b.style.cssText = css;
      const press = (down: boolean) => (e: Event) => {
        e.preventDefault();
        this.audio.init();
        this.audio.resume();
        window.dispatchEvent(new CustomEvent('btltouch', { detail: { action, down } }));
      };
      b.addEventListener('touchstart', press(true), { passive: false });
      b.addEventListener('touchend', press(false));
      b.addEventListener('touchcancel', press(false));
      b.addEventListener('mousedown', press(true));
      b.addEventListener('mouseup', press(false));
      return b;
    };

    const base =
      'position:fixed;bottom:18px;z-index:6;width:64px;height:64px;border-radius:50%;' +
      'border:2px solid #4fd0e0;background:rgba(20,30,50,0.5);color:#dff;color:' +
      'font-size:22px;font-weight:700;pointer-events:auto;';
    this.container.appendChild(btn('◀', 'left', base + 'left:18px;'));
    this.container.appendChild(btn('▶', 'right', base + 'left:92px;'));
    this.container.appendChild(btn('A', 'jump', base + 'right:92px;'));
    this.container.appendChild(btn('D', 'dash', base + 'right:18px;'));
  }

  start(): void {
    this.keyboard.attach(window);
    this.touch.attach();
    this.focus.attach();
    this.audio.init();
    this.audio.resume();
    this.audio.startAmbient();
    this.loop.start();
  }

  private syncPrevBody(): void {
    this.prevBody.pos.x = this.player.body.pos.x;
    this.prevBody.pos.y = this.player.body.pos.y;
    this.prevBody.w = this.player.body.w;
    this.prevBody.h = this.player.body.h;
  }

  // ---------------- Fixed-timestep physics step (60Hz) ----------------
  private physicsStep(dt: number): void {
    this.time.game += dt;
    this.time.real += dt;

    // Poll input once per physics step.
    const actions: GamepadActions = this.keyboard.poll();
    this.touch.merge(actions);
    this.touch.clearPressed();

    // Restart (R) works even when finished.
    if (actions.restartPressed) this.restartLevel();

    if (this.finished) {
      this.updateTrail(dt);
      this.updateCombo(dt);
      return;
    }

    // Death -> respawn pause (GDD: fast restart).
    if (this.player.isDead) {
      this.respawnTimer -= dt;
      if (this.respawnTimer <= 0) {
        this.respawnAtCheckpoint();
      }
      this.updateTrail(dt);
      return;
    }

    this.runTime += dt;

    // Run the movement controller (handles abilities + physics + collisions).
    this.player.movement.step(actions);

    // Keep the interpolated "previous" body for the renderer.
    this.syncPrevBody();

    // Trail effect.
    this.pushTrail();
    this.updateTrail(dt);

    // Combo / flow.
    this.updateCombo(dt);

    // World interactions.
    this.checkCheckpoint();
    this.checkCollectibles();
    this.checkFinish();
    this.checkKillPlane();

    // Camera follows the player (velocity look-ahead).
    const b = this.player.body;
    this.cam.update(b.cx, b.cy, b.vel.x, b.vel.y, dt);

    this.updateHUD();
  }

  private pushTrail(): void {
    const b = this.player.body;
    const speed = b.speed();
    if (speed > this.config.maxRunSpeed * 1.2 || this.player.movement.dash.active) {
      this.trail.push({ x: b.cx, y: b.cy, life: 1 });
      if (this.trail.length > 40) this.trail.shift();
    }
  }

  private updateTrail(dt: number): void {
    for (const t of this.trail) t.life -= dt * 2.2;
    this.trail = this.trail.filter((t) => t.life > 0);
  }

  // ---------------- Scoring (GDD 8.2 Flow Score + combo) ----------------
  private addFlow(base: number): void {
    // Combo increases with consecutive actions within the window.
    this.comboTimer = this.comboWindow;
    this.flow += Math.round(base * this.combo);
    if (this.combo < 99) this.combo += 1;
    if (this.combo >= 3) this.hud.flash('COMBO ×' + this.combo);
  }

  private updateCombo(dt: number): void {
    this.comboTimer -= dt;
    if (this.comboTimer <= 0 && this.combo !== 1) {
      this.combo = 1;
    }
  }

  // ---------------- World interactions ----------------
  private checkCheckpoint(): void {
    const b = this.player.body;
    const cp = this.level.checkpoint;
    if (Math.abs(b.cx - cp.x) < 2 && b.pos.y < cp.y + 8 && b.pos.y > cp.y - 2) {
      // One-time chime.
      if ((this as unknown as { cpFlag?: boolean }).cpFlag !== true) {
        (this as unknown as { cpFlag?: boolean }).cpFlag = true;
        this.audio.checkpoint();
        this.hud.flash('CHECKPOINT');
      }
    }
  }

  private checkCollectibles(): void {
    const b = this.player.body;
    for (const c of this.level.collectibles) {
      if (c.collected) continue;
      if (Math.abs(b.cx - c.x) < 1 && Math.abs(b.cy - c.y) < 1) {
        c.collected = true;
        this.shards += 1;
        this.audio.collect();
        this.addFlow(30);
      }
    }
  }

  private checkFinish(): void {
    const b = this.player.body;
    const f = this.level.finish;
    if (b.pos.x < f.x + f.w && b.pos.x + b.w > f.x && b.pos.y < f.y + f.h && b.pos.y + b.h > f.y) {
      if (!this.finished) {
        this.finished = true;
        this.audio.finish();
        this.showWinBanner();
      }
    }
  }

  private checkKillPlane(): void {
    const b = this.player.body;
    if (b.pos.y < this.level.killY) this.kill();
  }

  private kill(): void {
    if (this.player.isDead) return;
    this.deaths += 1;
    this.player.movement.kill();
    this.audio.death();
    this.respawnTimer = 0.35;
    this.combo = 1;
    this.hud.flash('OOF');
  }

  private respawnAtCheckpoint(): void {
    const atCheckpoint = (this as unknown as { cpFlag?: boolean }).cpFlag === true;
    const startX = atCheckpoint ? this.level.checkpoint.x : this.level.start.x;
    const startY = atCheckpoint ? this.level.checkpoint.y : this.level.start.y;
    const x = startX - this.config.playerWidth / 2;
    const y = startY;
    this.player.movement.respawn(x, y);
    this.cam.snap(this.player.body.cx, this.player.body.cy);
    this.syncPrevBody();
    this.respawnTimer = 0;
  }

  private restartLevel(): void {
    this.loadLevel();
    this.runTime = 0;
    this.deaths = 0;
    this.shards = 0;
    this.flow = 0;
    this.combo = 1;
    this.finished = false;
    this.respawnTimer = 0;
    (this as unknown as { cpFlag?: boolean }).cpFlag = false;
    this.removeWinBanner();
    this.cam.snap(this.player.body.cx, this.player.body.cy);
    this.syncPrevBody();
    this.updateHUD();
  }

  // ---------------- Render (independent of physics; uses interpolation) ------
  private renderFrame(dtReal: number): void {
    const b = this.player.body;
    this.bg.update(b.cx, b.cy, b.speed(), dtReal);
    const pr: PlayerRender = {
      body: this.player.body,
      prevBody: this.prevBody,
      state: this.player.movement.state,
      facing: this.player.movement.facing,
      dashCharges: this.player.movement.dash.getCharges(),
      dashMax: this.config.dashMaxCharges,
      dead: this.player.isDead,
      trail: this.trail,
    };
    this.renderer.render(this.level, this.cam, pr, this.loop.getAlpha());
  }

  private winBanner: HTMLElement | null = null;

  private showWinBanner(): void {
    this.removeWinBanner();
    const el = document.createElement('div');
    el.className = 'win-banner';
    const medal = this.flow > 600 ? 'DIAMOND' : this.flow > 300 ? 'GOLD' : this.flow > 120 ? 'SILVER' : 'BRONZE';
    el.innerHTML =
      `<h1>COURSE CLEARED</h1>` +
      `<p>Flow Score: <b style="color:#7fffd0">${this.flow}</b> &nbsp;·&nbsp; Medal: <b>${medal}</b></p>` +
      `<p>Time ${this.runTime.toFixed(2)}s &nbsp;·&nbsp; Deaths ${this.deaths} &nbsp;·&nbsp; Shards ${this.shards}/${this.level.collectibles.length}</p>` +
      `<p>Top speed ${this.player.movement.maxSpeedRun.toFixed(1)} u/s</p>` +
      `<button id="win-restart">↻ Run Again</button>`;
    document.body.appendChild(el);
    el.querySelector('#win-restart')!.addEventListener('click', () => this.restartLevel());
    this.winBanner = el;
  }

  private removeWinBanner(): void {
    if (this.winBanner) {
      this.winBanner.remove();
      this.winBanner = null;
    }
  }

  private updateHUD(): void {
    this.hud.update({
      speed: this.player.body.speed(),
      region: this.level.region,
      level: this.level.name,
      dashCharges: this.player.movement.dash.getCharges(),
      dashMax: this.config.dashMaxCharges,
      grappleReady: false, // grapple arrives in a later stage
      time: this.runTime,
      flowScore: this.flow,
      combo: this.combo,
      maxSpeed: this.player.movement.maxSpeedRun,
      deaths: this.deaths,
      shards: this.shards,
      shardsTotal: this.level.collectibles.length,
    });
  }

  dispose(): void {
    this.loop.stop();
    this.keyboard.detach();
    this.touch.detach();
    this.focus.detach();
    window.removeEventListener('resize', this.onResize);
    this.bg.dispose();
    this.audio.dispose();
    this.hud.dispose();
    this.removeWinBanner();
  }
}

