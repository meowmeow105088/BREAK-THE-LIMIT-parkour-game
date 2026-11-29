// BREAK THE LIMIT - input abstraction.
//
// Keyboard and touch input are merged into a single set of logical actions so
// the movement code never cares which device produced the input. Actions
// follow GDD section 11.3 (default keyboard controls), with the prototype
// additions from section 4 (W/Space jump, f/Shift dash).

export interface GamepadActions {
  left: boolean;
  right: boolean;
  jump: boolean; // held
  jumpPressed: boolean; // this frame
  dash: boolean; // held
  dashPressed: boolean;
  slide: boolean;
  slidePressed: boolean;
  grapple: boolean;
  grapplePressed: boolean;
  gravity: boolean;
  gravityPressed: boolean;
  vault: boolean;
  vaultPressed: boolean;
  restart: boolean;
  restartPressed: boolean;
}

export function createActions(): GamepadActions {
  return {
    left: false,
    right: false,
    jump: false,
    jumpPressed: false,
    dash: false,
    dashPressed: false,
    slide: false,
    slidePressed: false,
    grapple: false,
    grapplePressed: false,
    gravity: false,
    gravityPressed: false,
    vault: false,
    vaultPressed: false,
    restart: false,
    restartPressed: false,
  };
}

export function cloneActions(a: GamepadActions): GamepadActions {
  return { ...a };
}
