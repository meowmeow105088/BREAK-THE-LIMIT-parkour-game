// BREAK THE LIMIT - Level Select (GDD 11.2 "Level Select").
//
// A slim tab pinned to the MIDDLE of the right edge of the screen. Clicking it
// slides out a vertical list of the campaign levels (one per GDD region, starting
// with the Training Grounds). Clicking a row switches to that level and closes
// the panel. The currently-active level is highlighted in its region colour.
//
// Built with the same DOM-overlay approach as the HUD (crisper than canvas text,
// cheap to update). It is pointer-events:auto so it can be clicked while the
// game canvas keeps running underneath.

import { LEVELS, LevelMeta } from '../levels/levels';

export class LevelSelect {
  private container: HTMLElement;
  private root: HTMLDivElement;
  private tab: HTMLButtonElement;
  private panel: HTMLDivElement;
  private rows: HTMLButtonElement[] = [];
  private current = 0;
  private open = false;
  private onSelect: (meta: LevelMeta) => void;
  private backdrop: (e: MouseEvent) => void;

  constructor(container: HTMLElement, onSelect: (meta: LevelMeta) => void) {
    this.container = container;
    this.onSelect = onSelect;

    this.root = document.createElement('div');
    this.root.className = 'level-select';
    this.root.style.cssText =
      'position:fixed;top:50%;right:0;transform:translateY(-50%);' +
      'z-index:25;font-family:ui-monospace,monospace;';

    // --- The tab (the little handle on the right edge) ---
    this.tab = document.createElement('button');
    this.tab.id = 'levels-tab';
    this.tab.textContent = 'LEVELS';
    this.tab.style.cssText =
      'cursor:pointer;pointer-events:auto;border:1px solid #22314f;border-right:none;' +
      'border-radius:10px 0 0 10px;padding:14px 8px 14px 10px;margin-right:14px;' +
      'background:rgba(10,14,30,0.7);color:#7fe9ff;font-family:inherit;font-size:12px;' +
      'font-weight:800;letter-spacing:.14em;writing-mode:vertical-rl;' +
      'box-shadow:0 0 14px rgba(127,255,208,0.25);transition:all .15s ease;';
    this.tab.addEventListener('mouseenter', () => {
      this.tab.style.background = 'rgba(20,34,60,0.92)';
      this.tab.style.color = '#dff';
    });
    this.tab.addEventListener('mouseleave', () => {
      this.tab.style.background = 'rgba(10,14,30,0.7)';
      this.tab.style.color = '#7fe9ff';
    });
    this.tab.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });

    // --- The panel (the list that slides in) ---
    this.panel = document.createElement('div');
    this.panel.id = 'levels-panel';
    this.panel.style.cssText =
      'position:absolute;right:14px;top:50%;transform:translateY(-50%) translateX(20px);' +
      'width:248px;max-height:76vh;overflow:auto;padding:12px;border-radius:12px;' +
      'border:1px solid #22314f;background:rgba(9,13,28,0.94);' +
      'box-shadow:0 8px 40px rgba(0,0,0,0.5);opacity:0;visibility:hidden;' +
      'transition:opacity .18s ease, transform .18s ease;';

    const header = document.createElement('div');
    header.textContent = 'SELECT LEVEL';
    header.style.cssText =
      'font-size:11px;font-weight:800;letter-spacing:.18em;color:#7fe9ff;margin:2px 4px 10px;';
    this.panel.appendChild(header);

    for (const meta of LEVELS) {
      const row = this.makeRow(meta);
      this.panel.appendChild(row);
      this.rows.push(row);
    }

    this.root.appendChild(this.tab);
    this.root.appendChild(this.panel);
    container.appendChild(this.root);

    // Clicking empty space (the game canvas) closes the panel so the play area
    // stays fully interactive. Rows and the tab stopPropagation via their own
    // handlers, so this only fires on a genuine "outside" click.
    this.backdrop = (e: MouseEvent) => {
      const p = this.panel;
      if (this.open && e.target instanceof Node && !p.contains(e.target)) this.close();
    };
    window.addEventListener('mousedown', this.backdrop);

    this.refresh();
  }

  private makeRow(meta: LevelMeta): HTMLButtonElement {
    const b = document.createElement('button');
    b.className = 'level-row';
    b.dataset.index = String(meta.index);
    b.style.cssText =
      'display:block;width:100%;text-align:left;cursor:pointer;pointer-events:auto;' +
      'font-family:inherit;border:1px solid #1c2740;border-radius:9px;' +
      'background:rgba(16,22,42,0.7);padding:9px 11px;margin:0 0 7px;transition:all .12s ease;';
    b.innerHTML =
      `<div style="display:flex;align-items:baseline;gap:8px;">` +
      `<span style="font-size:12px;font-weight:800;color:${meta.accent};">${String(meta.index + 1).padStart(2, '0')}</span>` +
      `<span style="font-size:13px;font-weight:700;color:#eaf2ff;">${meta.name}</span>` +
      `</div>` +
      `<div style="font-size:10px;color:#7f96c0;margin-top:2px;">${meta.region}</div>` +
      `<div style="display:flex;justify-content:space-between;margin-top:3px;">` +
      `<span style="font-size:9px;letter-spacing:.08em;color:${meta.accent};">${meta.difficulty.toUpperCase()}</span>` +
      `<span style="font-size:9px;color:#5f7196;font-style:italic;">${meta.tagline}</span>` +
      `</div>`;

    b.addEventListener('mouseenter', () => {
      if (this.current !== meta.index) {
        b.style.background = 'rgba(28,40,72,0.9)';
        b.style.borderColor = meta.accent;
      }
    });
    b.addEventListener('mouseleave', () => this.refresh());
    b.addEventListener('click', () => {
      this.current = meta.index;
      this.refresh();
      this.onSelect(meta);
    });
    return b;
  }

  /** Highlight the row whose index matches the active level. */
  private refresh(): void {
    for (const row of this.rows) {
      const i = Number(row.dataset.index);
      const active = i === this.current;
      const meta = LEVELS[i];
      row.style.background = active ? 'rgba(28,40,72,0.95)' : 'rgba(16,22,42,0.7)';
      row.style.borderColor = active ? meta.accent : '#1c2740';
      row.style.boxShadow = active ? `0 0 14px ${meta.accent}44` : 'none';
    }
  }

  setLevel(index: number): void {
    if (index === this.current) return;
    this.current = index;
    this.refresh();
  }

  toggle(): void {
    this.open = !this.open;
    this.applyOpen();
  }

  close(): void {
    this.open = false;
    this.applyOpen();
  }

  private applyOpen(): void {
    if (this.open) {
      this.panel.style.opacity = '1';
      this.panel.style.visibility = 'visible';
      this.panel.style.transform = 'translateY(-50%) translateX(0)';
      this.tab.style.color = '#fff';
      this.tab.style.boxShadow = '0 0 18px rgba(127,255,208,0.5)';
    } else {
      this.panel.style.opacity = '0';
      this.panel.style.visibility = 'hidden';
      this.panel.style.transform = 'translateY(-50%) translateX(20px)';
      this.tab.style.color = '#7fe9ff';
      this.tab.style.boxShadow = '0 0 14px rgba(127,255,208,0.25)';
    }
  }

  dispose(): void {
    window.removeEventListener('mousedown', this.backdrop);
    this.root.remove();
  }
}