// BREAK THE LIMIT - focus manager.
//
// The game listens for keyboard input on the window/document, so the document
// MUST have keyboard focus for keys to arrive. The preview is served behind an
// auth proxy (Authelia) that pops up / redirects on re-auth. When that popup or
// redirect grabs focus and then closes, the browser does NOT hand focus back to
// our document, so the player's movement keys silently stop working.
//
// FocusManager keeps the document focused: it takes focus when the game starts
// and re-asserts it every time the window regains focus (focus/visibilitychange
// fire when a popup, tab switch, or auth redirect returns). This is what makes
// keyboard input work again right after the auth popup disappears.

export class FocusManager {
  private el: HTMLElement;
  private attached = false;

  constructor(el: HTMLElement = document.body) {
    this.el = el;
  }

  /** Take keyboard focus and keep it while the tab is visible. */
  attach(): void {
    if (this.attached) {
      this.claim();
      return;
    }
    this.attached = true;

    const onVisibility = () => {
      // When the tab becomes visible again (auth popup closed, tab switched
      // back), make sure the game document has keyboard focus.
      if (!document.hidden) this.claim();
    };
    const onFocus = () => this.claim();

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', onFocus);

    this._cleanup = () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', onFocus);
      this.attached = false;
    };

    this.claim();
  }

  private _cleanup?: () => void;

  detach(): void {
    this._cleanup?.();
    this._cleanup = undefined;
    this.attached = false;
  }

  /** Put keyboard focus on the game element (best-effort; may need a click on
   *  some mobile browsers, but desktop/webauth popups are the target here). */
  private claim(): void {
    const el = this.el as HTMLElement & { focus?: (o?: FocusOptions) => void };
    if (typeof el.focus === 'function') {
      try {
        el.focus({ preventScroll: true });
      } catch {
        /* ignore */
      }
    }
  }
}
