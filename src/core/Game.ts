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
import { DynamicPlatforms } from '../levels/DynamicPlatforms';
import { loadLevel, LevelData, LevelPortal } from '../levels/LevelLoader';
import { KeyboardInput } from '../input/KeyboardInput';
import { TouchInput } from '../input/TouchInput';
import { FocusManager } from '../input/FocusManager';
import { GamepadActions, createActions } from '../input/InputManager';
import { Camera } from '../rendering/Camera';
import { GameRenderer, PlayerRender } from '../rendering/GameRenderer';
import { PlayerState } from '../player/PlayerState';
import { ThreeBackground } from '../rendering/Background';
import { LevelTheme, getTheme } from '../levels/LevelTheme';
import { HUD } from '../ui/HUD';
import { AudioManager } from '../systems/AudioManager';
import { shop } from '../systems/Shop';

export interface GameOptions {
  showDebug?: boolean;
  // Fired (with the newly-selected index) whenever the active level changes —
  // used to keep the level-select tab's highlight in sync.
  onLevelChange?: (index: number) => void;
  // Fired whenever the music on/off state changes (button or M key) so the
  // account system can auto-save the preference per account.
  onMusicChanged?: (on: boolean) => void;
}

export class Game {
  private container: HTMLElement;
  private events = new EventBus();
  private time = new Time();
  private config: PhysicsConfig = { ...DEFAULT_CONFIG };
  private world: PhysicsWorld;
  private player!: Player;
  private level!: LevelManager;
  // Drives dynamic platform kinds (mover/crumble/blink/bounce/conveyor/ice).
  // Rebuilt on every loadLevel; null until the first level is loaded.
  private dynamics: DynamicPlatforms | null = null;

  /** Reset the dynamic-platform phase clock to zero. The race wiring calls
   *  this at race start so the host's shadow simulation and the guest's local
   *  simulation share the same t=0 reference for movers / blinkers. */
  resetDynamicTime(): void {
    if (this.dynamics) this.dynamics.time = 0;
  }

  private loop: GameLoop;

  private keyboard = new KeyboardInput();
  private touch = new TouchInput();
  private focus = new FocusManager(document.body);
  private onKeyToggleMusic: (on: boolean) => void = () => void 0;

  private cam = new Camera();
  private renderer!: GameRenderer;
  private bg!: ThreeBackground;
  private hud!: HUD;
  private audio = new AudioManager();

  // Multiplayer race session (null in single-player). Set via setRaceSession().
  private raceSession: {
    update(dt: number, actions: GamepadActions, bodyX: number, bodyY: number, dead: boolean, finished: boolean): void;
    updateCountdown(dt: number): void;
    remoteState: { x: number; y: number; dead: boolean } | null;
    isHost: boolean;
  } | null = null;

  /** Attach a RaceSession so the physics loop can drive it. */
  setRaceSession(rs: NonNullable<Game['raceSession']>): void {
    this.raceSession = rs;
  }

  // Read-only accessors for the multiplayer layer (RaceSession) so it can reuse
  // the physics config, the renderer (to draw the rival ghost) and the live
  // player body without exposing the internals for mutation.
  get configRef(): PhysicsConfig {
    return this.config;
  }
  get rendererRef(): GameRenderer {
    return this.renderer;
  }
  get playerRef(): Player {
    return this.player;
  }
  get levelRef(): LevelManager {
    return this.level;
  }

  private prevBody = new PhysicsBody();
  private trail: { x: number; y: number; life: number; h: number }[] = [];

  private flow = 0;
  private combo = 1;
  private comboTimer = 0;
  private readonly comboWindow = 1.4;

  private runTime = 0;
  private deaths = 0;
  private shards = 0;
  private finished = false;
  private respawnTimer = 0;
  private cpIndex = 0;
  private gravityFlipped = false;
  private gravityFlipT = 0; // seconds since the flip (for the transition effect)
  private readonly gravityFlipDur = 0.35; // seconds the flip transition lasts

  // Portal checkpoints: when the player passes a portal, its respawn point is
  // recorded here (indexed by cpIndex). These are unified with the level's plaza
  // checkpoints in respawnAtCheckpoint().
  private portalCps: LevelPortal[] = [];

  private levelData: LevelData;
  private theme: LevelTheme;
  private showDebug: boolean;
  private currentLevelIndex = 0;
  private onLevelChange?: (index: number) => void;
  private onMusicChanged?: (on: boolean) => void;

  constructor(container: HTMLElement, levelRaw: unknown, options: GameOptions = {}) {
    this.container = container;
    this.levelData = loadLevel(levelRaw);
    this.theme = getTheme(this.levelData.id);
    this.showDebug = options.showDebug ?? false;
    this.onLevelChange = options.onLevelChange;
    this.onMusicChanged = options.onMusicChanged;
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
    this.theme = getTheme(this.levelData.id);
    // Apply the region's visual theme to both the 2D renderer and the Three.js
    // background (sky + particles). Called on every level load / restart so the
    // look follows the active level.
    this.renderer.setTheme(this.theme);
    this.bg.setTheme(this.theme);
    // Keep the music in sync with the active region (Training Grounds plays the
    // synthwave track; the others fall back to the ambient drone). No-op if the
    // AudioContext hasn't started yet (start() kicks it off).
    this.audio.playMusicForRegion(this.theme.id);
    this.level = new LevelManager(this.levelData, this.world);
    // Dynamic platform behaviors (movers, crumbling, blinking, pads, belts, ice).
    this.dynamics = new DynamicPlatforms(this.level.collision, {
      onBounce: () => {
        this.audio.jump();
        this.hud.flash('BOING');
        this.addFlow(15);
      },
      onCrumble: () => this.audio.land(),
    });
    this.portalCps = this.levelData.portals ?? [];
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
      onJetpack: () => this.audio.jetpack(),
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
    // Start the region's music (procedural synthwave for Training Grounds, the
    // ambient drone elsewhere). Called here, on the START gesture, so the
    // browser's autoplay policy lets the AudioContext run.
    this.audio.playMusicForRegion(this.theme.id);
    this.audio.startAmbient();
    // Music on/off button: toggling mutes only the music bus (SFX stay on) and
    // flips the button label. `M` does the same from the keyboard. The change is
    // reported via onMusicChanged so the account system can auto-save it.
    this.hud.setMusicToggle(() => {
      const next = !this.audio.isMusicEnabled;
      this.audio.setMusicEnabled(next);
      this.onMusicChanged?.(next);
      return next;
    });
    this.hud.setMusicState(this.audio.isMusicEnabled);
    this.onKeyToggleMusic = (on: boolean) => {
      if (on) this.hud.toggleMusic();
    };
    this.keyboard.setToggleMusicListener(this.onKeyToggleMusic);
    this.loop.start();
  }

  /**
   * Apply a persisted music preference (e.g. when an account logs in). Safe to
   * call before start() — the audio manager remembers the flag and applies it
   * once the context is ready.
   */
  setMusicPreference(on: boolean): void {
    this.audio.setMusicEnabled(on);
    this.hud.setMusicState(on);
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

    // Gravity flip (Q): a visual vertical mirror of the world. Physics is
    // unchanged — gravity still pulls toward the bottom of the screen and the
    // player stays upright (the renderer counter-flips the character).
    // Gated: only usable once the player has UNLOCKED it in the shop.
    if (actions.gravityPressed && shop.isUnlocked('gravity') && !this.finished && !this.player.isDead) {
      this.gravityFlipped = !this.gravityFlipped;
      this.gravityFlipT = 0;
      this.audio.gravityFlip();
      this.hud.flash(this.gravityFlipped ? 'GRAVITY FLIPPED' : 'GRAVITY NORMAL');
      this.updateHUD();
    }

    // Grapple (T): launch the player toward the on-screen target. The target is
    // the camera focus (the centre of the view), which is where the player
    // "aims"; the launch is capped to the grapple range and keeps its momentum
    // bounded by the global speed cap. Gated: only usable once UNLOCKED in the
    // shop (pressing T while locked just nudges the HUD so the player notices).
    if (actions.grapplePressed && !this.finished && !this.player.isDead) {
      if (!shop.isUnlocked('grapple')) {
        this.hud.flash('GRAPPLE LOCKED — BUY IN SHOP');
      } else {
      const b = this.player.body;
      const tx = this.cam.x;
      const ty = this.cam.y;
      const dx = tx - b.cx;
      const dy = ty - b.cy;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.5) {
        const dirx = dx / dist;
        const diry = dy / dist;
        // A strong burst toward the target (bounded by the global speed cap).
        b.setSpeedInDirection(dirx, diry, this.config.grappleVelocity, this.config.maxSpeed);
        this.audio.grapple();
        this.hud.flash('GRAPPLE');
        this.addFlow(35);
      }
      }
    }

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

    // Sync shop gating: the jetpack only charges/fires once the player has
    // UNLOCKED it (Grapple & Gravity are gated at their input sites above).
    this.player.movement.jetpackEnabled = shop.isUnlocked('jetpack');

    // Run the movement controller (handles abilities + physics + collisions).
    this.player.movement.step(actions);

    // Advance dynamic platforms (mover carry, crumble/blink state machines,
    // conveyor push, bounce launch, ice friction) after collision resolution.
    this.dynamics?.step(dt, this.player.body, this.player.movement);

    // Multiplayer race: drive the session each physics step.
    if (this.raceSession) {
      const b = this.player.body;
      this.raceSession.updateCountdown(dt);
      this.raceSession.update(dt, actions, b.cx, b.cy, this.player.isDead, this.finished);
    }

    // Keep the interpolated "previous" body for the renderer.
    this.syncPrevBody();

    // Trail effect.
    this.pushTrail();
    this.updateTrail(dt);

    // Combo / flow.
    this.updateCombo(dt);

    // World interactions.
    this.checkCheckpoint();
    this.checkPortals();
    this.checkCollectibles();
    this.checkFinish();
    this.checkKillPlane();
    this.checkHazards();

    // Camera follows the player (velocity look-ahead).
    const b = this.player.body;
    this.cam.update(b.cx, b.cy, b.vel.x, b.vel.y, dt);

    // Debug / test hook: expose the live player + camera position so headless
    // probes (and the console) can verify movement and boundless behavior.
    (window as any).__player = {
      x: b.cx, y: b.cy, vx: b.vel.x, vy: b.vel.y, onGround: b.onGround,
      camX: this.cam.x, camY: this.cam.y, boundless: this.level.boundless,
    };

    // Advance the gravity-flip transition timer (drives the screen flash effect).
    if (this.gravityFlipT < this.gravityFlipDur) {
      this.gravityFlipT += dt;
    }

    this.updateHUD();
  }

  private pushTrail(): void {
    const b = this.player.body;
    const speed = b.speed();
    if (speed > this.config.maxRunSpeed * 1.2 || this.player.movement.dash.active) {
      // Anchor the trail to the body (bottom = feet, plus the body height) so the
      // trail is rendered as a body-shaped afterimage riding on the player.
      this.trail.push({ x: b.cx, y: b.pos.y, life: 1, h: b.h });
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
    const cps = this.level.checkpoints;
    if (cps.length === 0) return;
    const b = this.player.body;
    // Any un-reached checkpoint can be triggered (no strict ordering): the
    // player does NOT have to clear every earlier checkpoint to set a later
    // one. Respawn uses the furthest one reached, so progress is never lost.
    for (let i = 0; i < cps.length; i++) {
      if (i < this.cpIndex) continue; // already reached
      const cp = cps[i];
      // Trigger when the player's center is within a small horizontal band of the
      // checkpoint and its feet are near the checkpoint plaza height. cp.y is the
      // plaza's base; the player stands with feet a few units above it, so the
      // vertical band is generous (feet between cp.y-6 and cp.y+10).
      if (Math.abs(b.cx - cp.x) < 3 && b.pos.y < cp.y + 10 && b.pos.y > cp.y - 6) {
        this.cpIndex = Math.max(this.cpIndex, i + 1);
        this.level.cpIndex = this.cpIndex; // keep the renderer's beacon highlight in sync
        this.audio.checkpoint();
        this.hud.flash('CHECKPOINT ' + (i + 1) + '/' + cps.length);
        break;
      }
    }
  }

  private checkPortals(): void {
    const ports = this.levelData.portals;
    if (!ports || ports.length === 0) return;
    const b = this.player.body;
    // A portal triggers when the player's body overlaps its trigger region. We
    // scan in order and take the first un-reached portal, then teleport and set
    // its auto-checkpoint. The teleport moves the player to a distinct section,
    // so they won't overlap the same portal again next frame.
    for (let i = 0; i < ports.length; i++) {
      if (i < this.cpIndex) continue; // already passed
      const p = ports[i];
      const overlaps =
        b.pos.x < p.x + p.w && b.pos.x + b.w > p.x && b.pos.y < p.y + p.h && b.pos.y + b.h > p.y;
      if (!overlaps) continue;
      this.cpIndex = Math.max(this.cpIndex, i + 1);
      this.level.cpIndex = this.cpIndex; // keep the renderer's beacon highlight in sync
      this.teleportTo(p);
      this.audio.checkpoint();
      this.hud.flash('CHECKPOINT ' + (i + 1) + '/' + ports.length);
      this.addFlow(15);
      break;
    }
  }

  private teleportTo(p: LevelPortal): void {
    const b = this.player.body;
    // Move the body to the portal target (top-left so the feet land on the
    // second-section floor) and clear all momentum so they start the new
    // section fresh.
    b.pos.x = p.target.x - b.w / 2;
    b.pos.y = p.target.y;
    b.vel.x = 0;
    b.vel.y = 0;
    this.player.movement.respawn(b.pos.x, b.pos.y);
    this.cam.teleport(b.cx, b.cy);
    this.syncPrevBody();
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
        // Coins (kind:'coin') add to the shop balance; shards are the score.
        if (c.kind === 'coin') {
          shop.addCoins(1);
        }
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
        // Clearing a level pays a coin bonus (on top of any coins picked up
        // along the course). This is the main source of shop currency.
        const bonus = 5;
        shop.addCoins(bonus);
        this.hud.flash(`COURSE CLEARED  +${bonus} COINS`);
        this.showWinBanner();
      }
    }
  }

  private checkKillPlane(): void {
    const b = this.player.body;
    // While gravity is flipped, the bottom screen edge is NOT lethal: the player
    // just keeps falling through the floor into the void instead of dying.
    if (this.gravityFlipped) return;
    if (b.pos.y < this.level.killY) this.kill();
  }

  // Spikes are lethal on touch. The hitbox is a little smaller than the drawn
  // spike (inset at the sides, only the lower part of the spike counts) so
  // grazing a tip is forgiven.
  private checkHazards(): void {
    if (this.player.isDead) return;
    const b = this.player.body;
    const x0 = b.pos.x + 0.15, x1 = b.pos.x + b.w - 0.15;
    const y0 = b.pos.y, y1 = b.pos.y + b.h;
    for (const p of this.level.collision.getPlatforms()) {
      if (p.kind !== 'hazard' || p.disabled) continue;
      if (x0 < p.x + p.w - 0.1 && x1 > p.x + 0.1 && y0 < p.y + p.h * 0.7 && y1 > p.y) {
        this.kill();
        return;
      }
    }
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
    const cps = this.level.checkpoints;
    // Respawn at the most recent checkpoint reached (cpIndex-1); if none reached,
    // respawn at the start. cpIndex === 0 means "start". Checkpoints may be
    // portals (which carry their own respawn point) or level plazas.
    let sx: number;
    let sy: number;
    if (this.cpIndex > 0) {
      const pcp = this.portalCps[this.cpIndex - 1];
      if (pcp) {
        sx = pcp.respawn.x;
        sy = pcp.respawn.y + 2; // respawn.y is the floor top; spawn feet just above it
      } else {
        const cp = cps[this.cpIndex - 1];
        sx = cp.x;
        sy = cp.y + 6; // feet at the checkpoint plaza top so the player lands safely
      }
    } else {
      sx = this.level.start.x;
      sy = this.level.start.y;
    }
    const x = sx - this.config.playerWidth / 2;
    const y = sy;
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
    this.cpIndex = 0;
    this.level.cpIndex = 0;
    this.gravityFlipped = false;
    this.gravityFlipT = 0;
    this.removeWinBanner();
    this.cam.snap(this.player.body.cx, this.player.body.cy);
    this.syncPrevBody();
    this.updateHUD();
  }

  /**
   * Load a DIFFERENT level (from the level-select tab) and start a fresh run.
   * `data` is the raw LevelData for the new level and `index` is its position in
   * the campaign (used for the tab highlight). Replaces the active level and
   * resets every per-run value, exactly like a restart but for a new course.
   */
  switchToLevel(data: LevelData, index: number): void {
    this.levelData = loadLevel(data);
    this.currentLevelIndex = index;
    this.loadLevel();
    this.runTime = 0;
    this.deaths = 0;
    this.shards = 0;
    this.flow = 0;
    this.combo = 1;
    this.finished = false;
    this.respawnTimer = 0;
    this.cpIndex = 0;
    this.level.cpIndex = 0;
    this.gravityFlipped = false;
    this.gravityFlipT = 0;
    this.removeWinBanner();
    this.cam.snap(this.player.body.cx, this.player.body.cy);
    this.syncPrevBody();
    this.updateHUD();
    this.onLevelChange?.(index);
  }

  // ---------------- Render (independent of physics; uses interpolation) ------
  private renderFrame(dtReal: number): void {
    const b = this.player.body;
    this.bg.update(b.cx, b.cy, b.speed(), dtReal);
    // Apply the gravity-flip mirror to the world (the renderer counter-flips the
    // player so it stays upright).
    this.renderer.setGravityFlip(this.gravityFlipped);
    const pr: PlayerRender = {
      body: this.player.body,
      prevBody: this.prevBody,
      state: this.player.movement.state,
      facing: this.player.movement.facing,
      velX: b.vel.x,
      velY: b.vel.y,
      dashCharges: this.player.movement.dash.getCharges(),
      dashMax: this.config.dashMaxCharges,
      dead: this.player.isDead,
      jetpack: this.player.movement.state === PlayerState.Jetpacking,
      trail: this.trail,
      time: performance.now() / 1000,
    };
    this.renderer.render(this.level, this.cam, pr, this.loop.getAlpha());
    // Multiplayer: draw the rival ghost from the race session's latest state.
    if (this.raceSession) {
      const rs = this.raceSession.remoteState;
      if (rs) {
        this.renderer.setRemotePlayer({
          x: rs.x,
          y: rs.y,
          dead: rs.dead,
          name: this.raceSession.isHost ? 'RIVAL' : 'HOST',
        });
      }
    }
    // Gravity-flip transition effect (a quick screen-wide flash at the moment of
    // flipping). Drawn directly on the foreground canvas, above the world.
    this.drawGravityFlipFx();
  }

  // A brief full-screen flash + streaks that always fall toward the BOTTOM edge
  // of the screen (screen-down gravity is constant), so the transition reads on
  // both flipping up and flipping back down. No-op once the transition ends.
  private drawGravityFlipFx(): void {
    const k = this.gravityFlipT / this.gravityFlipDur;
    if (k >= 1) return;
    const ctx = this.renderer.canvasContext;
    if (!ctx) return;
    const { w, h } = this.renderer.canvasSize;
    ctx.save();
    // A quick flash that fades out over the transition.
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = `rgba(127,255,208,${(1 - k) * 0.18})`;
    ctx.fillRect(0, 0, w, h);
    // A few streaks that fall toward the bottom edge and fade.
    ctx.strokeStyle = `rgba(200,255,240,${(1 - k) * 0.5})`;
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const sxp = (i + 0.5) * (w / 5) + Math.sin(i * 3.1) * 20;
      const len = h * (0.3 + k * 0.5);
      const sy0 = -len + k * (h + len);
      ctx.beginPath();
      ctx.moveTo(sxp, sy0);
      ctx.lineTo(sxp, sy0 + len);
      ctx.stroke();
    }
    ctx.restore();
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
      grappleReady: true,
      time: this.runTime,
      flowScore: this.flow,
      combo: this.combo,
      maxSpeed: this.player.movement.maxSpeedRun,
      deaths: this.deaths,
      shards: this.shards,
      shardsTotal: this.level.collectibles.length,
      gravityFlipped: this.gravityFlipped,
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

