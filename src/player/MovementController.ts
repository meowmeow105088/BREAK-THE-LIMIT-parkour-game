// BREAK THE LIMIT - MovementController: the heart of the movement system.
//
// This orchestrates the movement abilities (jump, double jump, dash, wall run,
// wall jump, slide) and drives the physics update in the order the GDD
// prescribes (section 3 / "Physics update order"):
//
//   1. Read player input.
//   2. Decide which movement ability is active.
//   3. Apply acceleration and gravity.
//   4. Update velocity.
//   5. Move the player (delegate to PhysicsWorld).
//   6. Resolve horizontal collisions.
//   7. Resolve vertical collisions.
//   8. Update grounded / wall-contact states.
//   9. (camera & animations are handled by the render/update step outside)
//
// Design rules honoured here:
//  - Physics is independent of rendering (fixed timestep, external call).
//  - Abilities are independent modules (Jump, Dash, WallMovement, Slide).
//  - Momentum is preserved (abilities modify velocity, they don't erase it).

import { PhysicsBody } from '../physics/PhysicsBody';
import { PhysicsWorld } from '../physics/PhysicsWorld';
import { PhysicsConfig } from '../physics/PhysicsConfig';
import { GamepadActions } from '../input/InputManager';
import { PlayerState } from './PlayerState';
import { Jump, JumpContext } from './abilities/Jump';
import { Dash, DashContext } from './abilities/Dash';
import { WallMovement, WallContext } from './abilities/WallRun';
import { Slide, SlideContext } from './abilities/Slide';

export interface PlayerEvents {
  onJump?(doubled: boolean): void;
  onDash?(): void;
  onSlide?(): void;
  onWallJump?(): void;
  onWallRun?(): void;
  onLand?(): void;
  onJetpack?(): void;
  onStateChange?(state: PlayerState): void;
}

export class MovementController {
  body: PhysicsBody;
  world: PhysicsWorld;
  config: PhysicsConfig;

  // Ability modules (independent, per GDD 13.2).
  readonly jump = new Jump();
  readonly wall = new WallMovement();
  readonly slide = new Slide();
  dash!: Dash;

  // Input forgiveness timers.
  private coyote = 0;
  private jumpBuffer = 0;
  private slideBuffer = 0;
  private prevOnGround = false;
  private wasWallRunning = false;
  private doubleJumpUsed = true;
  private dead = false;
  private jetpackHold = 0; // seconds W has been held in the air (jetpack charge-up)
  private jetpackWasActive = false; // was the jetpack firing last frame (for release decel)

  state: PlayerState = PlayerState.Idle;
  facing = 1;
  maxSpeedRun = 0;

  // Shop gating: whether the jetpack (hold W) is UNLOCKED. The Game sets this
  // from the shop before each step. When false, holding W never charges/fires
  // the jetpack (the jump/double-jump still work as normal).
  jetpackEnabled = true;

  // Surface friction multiplier set by DynamicPlatforms each physics step
  // (ice platforms drop this toward 0 so the player slides). 1 = normal.
  groundFrictionScale = 1;

  private events: PlayerEvents;

  constructor(body: PhysicsBody, world: PhysicsWorld, config: PhysicsConfig, events: PlayerEvents = {}) {
    this.body = body;
    this.world = world;
    this.config = config;
    this.dash = new Dash(config);
    this.events = events;
  }

  get isDead(): boolean {
    return this.dead;
  }

  kill(): void {
    this.dead = true;
    this.setState(PlayerState.Dead);
  }

  respawn(x: number, y: number): void {
    this.dead = false;
    this.body.reset(x, y);
    this.coyote = 0;
    this.jumpBuffer = 0;
    this.slideBuffer = 0;
    this.prevOnGround = false;
    this.wasWallRunning = false;
    this.doubleJumpUsed = true;
    this.dash.reset(this.config);
    this.wall.reset();
    this.slide.reset();
    this.maxSpeedRun = 0;
    this.jetpackHold = 0;
    this.jetpackWasActive = false;
    this.groundFrictionScale = 1;
    this.setState(PlayerState.Idle);
  }

  private setState(s: PlayerState): void {
    if (this.state === s) return;
    this.state = s;
    this.events.onStateChange?.(s);
  }

  /** Current effective height ratio (reduced while sliding). */
  heightRatio(): number {
    return this.slide.active ? this.config.slideHeightRatio : 1;
  }

  private applyHeight(): void {
    const ratio = this.heightRatio();
    const newH = this.config.playerHeight * ratio;
    if (Math.abs(newH - this.body.h) < 0.0001) return;
    const bottom = this.body.pos.y; // anchor to bottom
    this.body.h = newH;
    this.body.pos.y = bottom;
  }

  private jumpCtx(): JumpContext {
    return {
      body: this.body,
      config: this.config,
      canDoubleJump: !this.doubleJumpUsed,
      consumeDoubleJump: () => (this.doubleJumpUsed = true),
      hasCoyote: this.coyote > 0,
      jumpBuffered: this.jumpBuffer > 0,
      clearJumpBuffer: () => (this.jumpBuffer = 0),
    };
  }

  private wallCtx(): WallContext {
    return {
      body: this.body,
      config: this.config,
      wallDir: this.body.wallDir,
      jumpBuffered: this.jumpBuffer > 0,
      clearJumpBuffer: () => (this.jumpBuffer = 0),
      directionX: this.facing,
    };
  }

  /**
   * Advance the player by one FIXED timestep using polled input `actions`.
   * Returns the collision result for camera/effects.
   */
  step(actions: GamepadActions): { grounded: boolean; wallDir: number; onCeiling: boolean } {
    if (this.dead) {
      return { grounded: this.body.onGround, wallDir: this.body.wallDir, onCeiling: this.body.onCeiling };
    }

    const { body, config } = this;
    const dt = 1 / config.physicsHz;

    // ---- 1. Read input, derive facing & direction ----
    let dir = 0;
    if (actions.left) dir -= 1;
    if (actions.right) dir += 1;
    if (dir !== 0) this.facing = dir;

    if (actions.jumpPressed) this.jumpBuffer = config.jumpBuffer;
    if (actions.slidePressed) this.slideBuffer = config.inputBuffer;

    // ---- 2. Decide which ability is active (priority order) ----
    // Dash (works grounded + airborne).
    if (actions.dashPressed) {
      const dctx: DashContext = {
        body,
        config,
        directionX: this.facing,
        canDash: true,
        hasCharges: this.dash.getCharges() > 0,
        consumeCharge: () => void 0,
      };
      if (this.dash.tryDash(dctx, dt)) this.events.onDash?.();
    }

    // ---- 3. Apply acceleration & gravity (tuned by state) ----
    const dashing = this.dash.active;
    // Jetpack: hold W continuously for `jetpackHoldTime` (2s) before it fires.
    // The hold time counts while W is held, on the ground OR in the air (W is
    // the jump key, so a grounded player can charge up). It only resets when W
    // is released (or while dashing). Once fully charged, the jetpack fires
    // regardless of ground contact: the lift exceeds gravity, so it launches
    // the player upward from the ground or sustains flight in the air.
    if (actions.jump && !dashing && this.jetpackEnabled) {
      this.jetpackHold += dt;
    } else {
      this.jetpackHold = 0;
    }
    const jetpack = this.jetpackEnabled && this.jetpackHold >= config.jetpackHoldTime;
    if (!dashing) {
      if (jetpack) {
        // Charged & W still held: sustained upward lift (long jump) + boost
        // toward the facing direction. Overrides gravity & air control.
        body.vel.y += config.jetpackLift * dt;
        body.vel.x += this.facing * config.jetpackBoost * dt;
        if (body.speed() > config.jetpackMaxSpeed) {
          const s = config.jetpackMaxSpeed / body.speed();
          body.vel.x *= s;
          body.vel.y *= s;
        }
        this.events.onJetpack?.();
      } else {
        const accel = body.onGround ? config.groundAcceleration : config.airAcceleration;
        if (dir !== 0) {
          body.vel.x += dir * accel * dt;
          // On ground, clamp to running speed; fast momentum from abilities is
          // preserved (we do NOT cap it).
          if (body.onGround) {
            if (dir > 0 && body.vel.x > config.maxRunSpeed) body.vel.x = config.maxRunSpeed;
            if (dir < 0 && body.vel.x < -config.maxRunSpeed) body.vel.x = -config.maxRunSpeed;
          }
        } else if (body.onGround) {
          const f = config.groundFriction * this.groundFrictionScale * dt;
          body.vel.x = body.vel.x > 0 ? Math.max(0, body.vel.x - f) : Math.min(0, body.vel.x + f);
        } else {
          const f = config.airFriction * dt;
          body.vel.x = body.vel.x > 0 ? Math.max(0, body.vel.x - f) : Math.min(0, body.vel.x + f);
        }

        // Gravity (not while wall running; wall run tunes vertical motion itself).
        if (!this.wall.isWallRunning()) {
          body.vel.y -= config.gravity * dt;
          if (body.vel.y < -config.maxFallSpeed) body.vel.y = -config.maxFallSpeed;
        }
      }
    }

    // ---- 4. Abilities that modify velocity ----
    // Don't consume the double jump while the jetpack is actively firing.
    if (!jetpack) {
      const jres = this.jump.tryJump(this.jumpCtx());
      if (jres.jumped) {
        this.events.onJump?.(jres.doubled);
        this.dash.update(dt, config);
      }
    }

    if (this.wall.tryWallJump(this.wallCtx())) this.events.onWallJump?.();

    if (this.slideBuffer > 0) {
      const sctx: SlideContext = {
        body,
        config,
        directionX: this.facing,
        slidePressed: true,
        canSlide: body.onGround,
      };
      if (this.slide.trySlide(sctx)) this.events.onSlide?.();
      this.slideBuffer -= dt;
    }

    // ---- 5-7. Move & resolve collisions (axis split + sub-stepping) ----
    const result = this.world.stepBody(body);

    // ---- 8. Update contact / ability state after collision ----
    const grounded = body.onGround;

    if (grounded) {
      this.coyote = config.coyoteTime;
    } else {
      this.coyote = Math.max(0, this.coyote - dt);
    }

    if (grounded) {
      this.doubleJumpUsed = false;
      this.slide.onLand();
    } else {
      this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
      this.slide.onAirborne();
    }

    this.wall.updateWallRun(this.wallCtx(), dt);
    if (this.wall.isWallRunning() && !this.wasWallRunning) this.events.onWallRun?.();
    this.wasWallRunning = this.wall.isWallRunning();

    if (grounded && !this.prevOnGround) {
      this.events.onLand?.();
      this.slide.onLand();
    }
    this.prevOnGround = grounded;

    this.dash.update(dt, config);

    const speed = body.speed();
    if (speed > this.maxSpeedRun) this.maxSpeedRun = speed;

    // Jetpack release: the moment W is let go (or the player lands), instantly
    // drop speed to normal run speed so the "insanely fast" velocity does not
    // carry over into normal movement.
    if (this.jetpackWasActive && !jetpack && !dashing) {
      const speed = body.speed();
      if (speed > config.maxRunSpeed) {
        const s = config.maxRunSpeed / speed;
        body.vel.x *= s;
        body.vel.y *= s;
      }
    }
    this.jetpackWasActive = jetpack;

    // ---- 9. State machine ----
    this.resolveState(dir, grounded, dashing, this.wall.isWallRunning(), jetpack);

    this.applyHeight();

    return { grounded, wallDir: body.wallDir, onCeiling: body.onCeiling };
  }

  private resolveState(dir: number, grounded: boolean, dashing: boolean, wallRunning: boolean, jetpack: boolean): void {
    if (this.dead) return this.setState(PlayerState.Dead);
    if (dashing) return this.setState(PlayerState.Dashing);
    if (jetpack) return this.setState(PlayerState.Jetpacking);
    if (this.wall.isWallJumping()) return this.setState(PlayerState.WallJumping);
    if (wallRunning) return this.setState(PlayerState.WallRunning);
    if (this.slide.active && grounded) return this.setState(PlayerState.Sliding);
    if (!grounded) {
      if (this.body.vel.y > 0.5) return this.setState(PlayerState.Jumping);
      return this.setState(PlayerState.Falling);
    }
    if (dir !== 0 || Math.abs(this.body.vel.x) > 0.5) return this.setState(PlayerState.Running);
    return this.setState(PlayerState.Idle);
  }
}

