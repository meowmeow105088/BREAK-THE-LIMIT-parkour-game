// BREAK THE LIMIT - touch input for mobile (GDD: "Controller and touchscreen
// layouts should also be supported").
//
// On touch devices we render on-screen buttons (handled by the UI) that feed
// logical actions here. The buttons dispatch 'btltouch' CustomEvents with an
// action name + down state; this class merges them with keyboard into the same
// action set.

import { GamepadActions } from './InputManager';

export class TouchInput {
  private held = new Set<string>();
  private pressed = new Set<string>();
  private attached = false;

  attach(): void {
    if (this.attached) return;
    this.attached = true;
    window.addEventListener('btltouch', this.onEvt as EventListener);
  }

  private onEvt = (e: Event): void => {
    const detail = (e as CustomEvent).detail as { action: string; down: boolean } | undefined;
    if (!detail) return;
    if (detail.down) {
      if (!this.held.has(detail.action)) this.pressed.add(detail.action);
      this.held.add(detail.action);
    } else {
      this.held.delete(detail.action);
    }
  };

  detach(): void {
    window.removeEventListener('btltouch', this.onEvt as EventListener);
    this.held.clear();
    this.pressed.clear();
    this.attached = false;
  }

  /** Merge held touch actions into an existing action set. */
  merge(actions: GamepadActions): void {
    const apply = (name: string, field: keyof GamepadActions) => {
      if (this.held.has(name)) (actions[field] as boolean) = true;
    };
    apply('left', 'left');
    apply('right', 'right');
    apply('jump', 'jump');
    apply('dash', 'dash');
    apply('slide', 'slide');
    if (this.pressed.has('jump')) actions.jumpPressed = true;
    if (this.pressed.has('dash')) actions.dashPressed = true;
    if (this.pressed.has('slide')) actions.slidePressed = true;
  }

  clearPressed(): void {
    this.pressed.clear();
  }
}
