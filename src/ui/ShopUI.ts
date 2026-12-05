// BREAK THE LIMIT - Shop UI (DOM overlay).
// A tab pinned to the middle of the LEFT edge (mirroring the level-select tab on
// the right). Clicking it opens a panel with the coin total and the three
// purchasable abilities. Buying spends coins and persists via the Shop system.
// Built with the same DOM-overlay approach as the HUD / level select.

import { SHOP_ITEMS, Shop, ShopState } from '../systems/Shop';

export class ShopUI {
  private root: HTMLDivElement;
  private tab: HTMLButtonElement;
  private panel: HTMLDivElement;
  private coinEl: HTMLElement;
  private rows = new Map<string, HTMLElement>();
  private open = false;
  private shop: Shop;
  private backdrop: (e: MouseEvent) => void;
  private unsubscribe: () => void;

  constructor(container: HTMLElement, shop: Shop) {
    this.shop = shop;
    this.root = document.createElement('div');
    this.root.className = 'shop';
    this.root.style.cssText =
      'position:fixed;top:50%;left:0;transform:translateY(-50%);' +
      'z-index:25;font-family:ui-monospace,monospace;';

    this.tab = document.createElement('button');
    this.tab.id = 'shop-tab';
    this.tab.textContent = 'SHOP';
    this.tab.style.cssText =
      'cursor:pointer;pointer-events:auto;border:1px solid #22314f;border-left:none;' +
      'border-radius:0 10px 10px 0;padding:14px 8px 14px 10px;margin-left:14px;' +
      'background:rgba(10,14,30,0.7);color:#ffd84d;font-family:inherit;font-size:12px;' +
      'font-weight:800;letter-spacing:.14em;writing-mode:vertical-rl;' +
      'box-shadow:0 0 14px rgba(255,216,77,0.25);transition:all .15s ease;';
    this.tab.addEventListener('mouseenter', () => {
      this.tab.style.background = 'rgba(40,32,12,0.92)';
      this.tab.style.color = '#fff';
    });
    this.tab.addEventListener('mouseleave', () => {
      this.tab.style.background = 'rgba(10,14,30,0.7)';
      this.tab.style.color = '#ffd84d';
    });
    this.tab.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });

    this.panel = document.createElement('div');
    this.panel.id = 'shop-panel';
    this.panel.style.cssText =
      'position:absolute;left:14px;top:50%;transform:translateY(-50%) translateX(-20px);' +
      'width:300px;max-height:80vh;overflow:auto;padding:14px;border-radius:12px;' +
      'border:1px solid #3a2e12;background:rgba(12,10,4,0.95);' +
      'box-shadow:0 8px 40px rgba(0,0,0,0.55);opacity:0;visibility:hidden;' +
      'transition:opacity .18s ease, transform .18s ease;';

    const header = document.createElement('div');
    header.textContent = 'ABILITIES';
    header.style.cssText =
      'font-size:11px;font-weight:800;letter-spacing:.18em;color:#ffd84d;margin:2px 4px 4px;';
    this.panel.appendChild(header);

    this.coinEl = document.createElement('div');
    this.coinEl.id = 'shop-coins';
    this.coinEl.style.cssText =
      'display:flex;align-items:center;gap:8px;font-size:15px;font-weight:800;' +
      'color:#ffd84d;margin:2px 4px 12px;padding:8px 10px;border-radius:9px;' +
      'background:rgba(255,216,77,0.08);border:1px solid rgba(255,216,77,0.25);';
    this.panel.appendChild(this.coinEl);

    for (const item of SHOP_ITEMS) this.panel.appendChild(this.makeRow(item));

    const reset = document.createElement('button');
    reset.textContent = 'reset progress';
    reset.style.cssText =
      'display:block;width:100%;margin-top:6px;cursor:pointer;pointer-events:auto;' +
      'font-family:inherit;font-size:10px;letter-spacing:.1em;color:#8a6a3a;' +
      'background:transparent;border:1px solid #3a2e12;border-radius:8px;padding:6px;';
    reset.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.confirm('Reset all coins and unlocked abilities?')) this.shop.reset();
    });
    this.panel.appendChild(reset);

    this.root.appendChild(this.tab);
    this.root.appendChild(this.panel);
    container.appendChild(this.root);

    this.backdrop = (e: MouseEvent) => {
      if (this.open && e.target instanceof Node && !this.panel.contains(e.target)) this.close();
    };
    window.addEventListener('mousedown', this.backdrop);
    this.unsubscribe = this.shop.subscribe((s) => this.refresh(s));
  }
  private makeRow(item: (typeof SHOP_ITEMS)[number]): HTMLElement {
    const row = document.createElement('div');
    row.className = 'shop-item';
    row.dataset.id = item.id;
    row.style.cssText =
      'border:1px solid #2a230f;border-radius:10px;padding:10px 11px;margin:0 0 9px;' +
      'background:rgba(24,20,8,0.6);transition:all .12s ease;';
    row.innerHTML =
      `<div style="display:flex;align-items:center;gap:8px;">` +
      `<span style="font-size:13px;font-weight:800;color:${item.accent};">${item.name}</span>` +
      `<span style="font-size:9px;color:#7a6a3a;margin-left:auto;letter-spacing:.08em;">[${item.key}]</span>` +
      `</div>` +
      `<div style="font-size:10px;color:#b7a878;margin:4px 0 8px;line-height:1.35;">${item.desc}</div>` +
      `<div style="display:flex;align-items:center;justify-content:space-between;">` +
      `<span class="shop-price" style="font-size:13px;font-weight:800;color:#ffd84d;">◉ ${item.cost}</span>` +
      `<button class="shop-buy" style="cursor:pointer;pointer-events:auto;font-family:inherit;` +
      `font-size:11px;font-weight:800;letter-spacing:.06em;color:#0b0e1a;background:#ffd84d;` +
      `border:none;border-radius:7px;padding:7px 14px;">BUY</button></div>`;
    const buyBtn = row.querySelector('.shop-buy') as HTMLButtonElement;
    buyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.shop.buy(item.id)) this.tab.textContent = 'SHOP ✓';
    });
    this.rows.set(item.id, row);
    return row;
  }

  /** Keep coin total + buy-button states in sync with shop state. */
  private refresh(s: ShopState): void {
    this.coinEl.innerHTML = `◉ ${s.coins} coins`;
    for (const item of SHOP_ITEMS) {
      const row = this.rows.get(item.id)!;
      const owned = s.unlocked.includes(item.id);
      const affordable = s.coins >= item.cost;
      const btn = row.querySelector('.shop-buy') as HTMLButtonElement;
      const price = row.querySelector('.shop-price') as HTMLElement;
      if (owned) {
        btn.textContent = 'OWNED';
        btn.style.background = '#2a6b52';
        btn.style.color = '#cfe';
        btn.style.cursor = 'default';
        price.style.color = '#6fe0b0';
        row.style.borderColor = item.accent + '55';
      } else {
        btn.textContent = affordable ? 'BUY' : 'TOO POOR';
        btn.style.background = affordable ? '#ffd84d' : '#3a331f';
        btn.style.color = affordable ? '#0b0e1a' : '#8a7a4a';
        btn.style.cursor = affordable ? 'pointer' : 'not-allowed';
        price.style.color = affordable ? '#ffd84d' : '#7a6a3a';
        row.style.borderColor = '#2a230f';
      }
    }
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
      this.tab.style.boxShadow = '0 0 18px rgba(255,216,77,0.5)';
    } else {
      this.panel.style.opacity = '0';
      this.panel.style.visibility = 'hidden';
      this.panel.style.transform = 'translateY(-50%) translateX(-20px)';
      this.tab.style.color = '#ffd84d';
      this.tab.style.boxShadow = '0 0 14px rgba(255,216,77,0.25)';
    }
  }

  dispose(): void {
    this.unsubscribe();
    window.removeEventListener('mousedown', this.backdrop);
    this.root.remove();
  }
}
