// BREAK THE LIMIT - keyboard input, mapped to logical actions.
//
// Default controls (GDD 11.3 + prototype section 4):
//   A / ArrowLeft  -> left
//   D / ArrowRight -> right
//   W / Space      -> jump
//   S / ArrowDown  -> slide
//   Shift / F      -> dash
//   T              -> grapple
//   Q              -> gravity switch
//   W (contextual) -> vault / interact  (handled as `vault`)
//   R              -> restart

import { GamepadActions } from './InputManager';

type KeyState = { down: boolean; pressed: boolean };

export class KeyboardInput {
  private keys = new Map<string, KeyState>();
  private attached = false;
  private musicListener: ((on: boolean) => void) | null = null;

  // Map of action -> key codes
  private map: Record<string, string[]> = {
    left: ['KeyA', 'ArrowLeft'],
    right: ['KeyD', 'ArrowRight'],
    jump: ['KeyW', 'Space', 'ArrowUp'],
    slide: ['KeyS', 'ArrowDown'],
    dash: ['ShiftLeft', 'ShiftRight', 'KeyF'],
    grapple: ['KeyT'],
    gravity: ['KeyQ'],
    vault: ['KeyW'], // contextual (same physical key as jump; movement resolves order)
    restart: ['KeyR'],
  };

  attach(target: Window): void {
    if (this.attached) return;
    this.attached = true;

    const onDown = (e: KeyboardEvent) => {
      // Prevent page scroll / default actions for keys we use.
      if (this.isGameKey(e.code)) {
        e.preventDefault();
      }
      // Music toggle (M) is a one-shot key, not a held game action.
      if (e.code === 'KeyM' && this.musicListener) {
        this.musicListener(true);
      }
      const k = this.keys.get(e.code);
      if (k) {
        if (!k.down) {
          k.pressed = true;
        }
        k.down = true;
      } else {
        this.keys.set(e.code, { down: true, pressed: true });
      }
    };

    const onUp = (e: KeyboardEvent) => {
      const k = this.keys.get(e.code);
      if (k) k.down = false;
    };

    const onBlur = () => {
      // Release everything when the window loses focus (avoids stuck keys).
      for (const k of this.keys.values()) {
        k.down = false;
        k.pressed = false;
      }
    };

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', onBlur);
    this._cleanup = () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', onBlur);
      this.attached = false;
    };
  }

  private _cleanup?: () => void;

  detach(): void {
    this._cleanup?.();
    this._cleanup = undefined;
    this.attached = false;
  }

  /** Register a one-shot callback fired when the music key (M) is pressed. */
  setToggleMusicListener(fn: (on: boolean) => void): void {
    this.musicListener = fn;
  }

  private isGameKey(code: string): boolean {
    return Object.values(this.map).some((codes) => codes.includes(code));
  }

  private readHeld(action: string): boolean {
    for (const code of this.map[action] ?? []) {
      if (this.keys.get(code)?.down) return true;
    }
    return false;
  }

  private readPressed(action: string): boolean {
    for (const code of this.map[action] ?? []) {
      if (this.keys.get(code)?.pressed) return true;
    }
    return false;
  }

  /** Poll the current action state and CLEAR edge-press flags. */
  poll(): GamepadActions {
    const a: GamepadActions = {
      left: this.readHeld('left'),
      right: this.readHeld('right'),
      jump: this.readHeld('jump'),
      jumpPressed: this.readPressed('jump'),
      dash: this.readHeld('dash'),
      dashPressed: this.readPressed('dash'),
      slide: this.readHeld('slide'),
      slidePressed: this.readPressed('slide'),
      grapple: this.readHeld('grapple'),
      grapplePressed: this.readPressed('grapple'),
      gravity: this.readHeld('gravity'),
      gravityPressed: this.readPressed('gravity'),
      vault: this.readHeld('vault'),
      vaultPressed: this.readPressed('vault'),
      restart: this.readHeld('restart'),
      restartPressed: this.readPressed('restart'),
    };
    // Clear edges after reading.
    for (const k of this.keys.values()) k.pressed = false;
    return a;
  }
}
