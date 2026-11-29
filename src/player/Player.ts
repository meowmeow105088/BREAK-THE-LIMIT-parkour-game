// BREAK THE LIMIT - Player: the high-level entity.
//
// A Player owns its physics body and its MovementController. The controller
// owns the movement *abilities*; the Player is the thing that exists in the
// world, gets reset, dies, and is rendered. Keeping these separate means the
// movement logic is reusable and testable on its own.

import { PhysicsBody } from '../physics/PhysicsBody';
import { PhysicsWorld } from '../physics/PhysicsWorld';
import { PhysicsConfig } from '../physics/PhysicsConfig';
import { MovementController, PlayerEvents } from './MovementController';
import { PlayerState } from './PlayerState';

export class Player {
  body: PhysicsBody;
  movement: MovementController;

  constructor(x: number, y: number, world: PhysicsWorld, config: PhysicsConfig, events: PlayerEvents = {}) {
    this.body = new PhysicsBody();
    this.body.w = config.playerWidth;
    this.body.h = config.playerHeight;
    this.body.reset(x, y);

    this.movement = new MovementController(this.body, world, config, events);
  }

  get state(): PlayerState {
    return this.movement.state;
  }

  get x(): number {
    return this.body.pos.x;
  }
  get y(): number {
    return this.body.pos.y;
  }
  get speed(): number {
    return this.body.speed();
  }
  get isDead(): boolean {
    return this.movement.isDead;
  }

  reset(x: number, y: number): void {
    this.movement.respawn(x, y);
  }

  respawn(x: number, y: number): void {
    this.movement.respawn(x, y);
  }
}
