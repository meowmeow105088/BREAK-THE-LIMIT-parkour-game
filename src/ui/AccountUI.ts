// BREAK THE LIMIT - Account UI (DOM overlay).
//
// An account chip pinned to the TOP-RIGHT corner shows who is logged in. Clicking
// it opens a panel to create / log in / switch / log out / delete accounts. All
// progress (coins, abilities, music) auto-saves per account via AccountManager,
// so each account keeps its own data. Built with the same DOM-overlay approach
// as the HUD / ShopUI.

import { AccountManager, AccountData } from '../systems/AccountManager';
import { Shop, ShopState } from '../systems/Shop';

export interface AccountUIOptions {
  /** Called after an account is switched (or logged out) so the game can reload
   *  that account's save state (shop + music preference). */
  onAccountChanged: (account: string | null, data: AccountData) => void;
}

export class AccountUI {
  private root: HTMLDivElement;
  private chip: HTMLButtonElement;
  private panel: HTMLDivElement;
  private accounts: AccountManager;
  private shop: Shop;
  private opts: AccountUIOptions;
  private open = false;
  private backdrop: (e: MouseEvent) => void;

  constructor(container: HTMLElement, accounts: AccountManager, shop: Shop, opts: AccountUIOptions) {
    this.accounts = accounts;
    this.shop = shop;
    this.opts = opts;

    this.root = document.createElement('div');
    this.root.className = 'account';
    this.root.style.cssText =
      'position:fixed;top:14px;right:14px;z-index:26;font-family:ui-monospace,monospace;';

    // The chip: shows the logged-in account (or GUEST) and opens the panel.
    this.chip = document.createElement('button');
    this.chip.id = 'account-chip';
    this.chip.style.cssText =
      'cursor:pointer;pointer-events:auto;font-family:inherit;font-size:12px;font-weight:800;' +
      'letter-spacing:.08em;color:#7fe9ff;background:rgba(10,14,30,0.7);border:1px solid #22314f;' +
      'border-radius:10px;padding:8px 14px;box-shadow:0 0 14px rgba(127,233,255,0.2);' +
      'transition:all .15s ease;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
    this.chip.addEventListener('mouseenter', () => { this.chip.style.background = 'rgba(20,30,55,0.95)'; });
    this.chip.addEventListener('mouseleave', () => { this.chip.style.background = 'rgba(10,14,30,0.7)'; });
    this.chip.addEventListener('click', (e) => { e.stopPropagation(); this.toggle(); });

    this.panel = document.createElement('div');
    this.panel.id = 'account-panel';
    this.panel.style.cssText =
      'position:absolute;top:44px;right:0;width:280px;max-height:70vh;overflow:auto;padding:14px;' +
      'border-radius:12px;border:1px solid #22314f;background:rgba(8,12,26,0.96);' +
      'box-shadow:0 8px 40px rgba(0,0,0,0.55);opacity:0;visibility:hidden;' +
      'transition:opacity .18s ease, transform .18s ease;transform:translateY(-6px);';

    this.root.appendChild(this.chip);
    this.root.appendChild(this.panel);
    container.appendChild(this.root);

    this.backdrop = (e: MouseEvent) => {
      if (this.open && e.target instanceof Node && !this.panel.contains(e.target) && e.target !== this.chip) {
        this.close();
      }
    };
    window.addEventListener('mousedown', this.backdrop);

    this.render();
  }

  /** Rebuild the panel contents + chip label from the current account state. */
  private render(): void {
    const current = this.accounts.account;
    this.chip.textContent = current ? '👤 ' + current : '👤 GUEST';
    this.chip.style.color = current ? '#7fe9ff' : '#8ea0c8';

    this.panel.innerHTML = '';

    const header = document.createElement('div');
    header.textContent = 'ACCOUNT';
    header.style.cssText =
      'font-size:11px;font-weight:800;letter-spacing:.18em;color:#7fe9ff;margin:2px 4px 10px;';
    this.panel.appendChild(header);

    if (current) {
      this.renderLoggedIn(current);
    } else {
      this.renderLoggedOut();
    }
  }

  /** Panel shown while logged out: create an account or log in to one. */
  private renderLoggedOut(): void {
    const list = this.accounts.list();

    if (list.length > 0) {
      const label = document.createElement('div');
      label.textContent = 'LOG IN';
      label.style.cssText = 'font-size:10px;font-weight:800;letter-spacing:.12em;color:#8ea0c8;margin:0 4px 6px;';
      this.panel.appendChild(label);
      for (const name of list) {
        this.panel.appendChild(this.makeAccountRow(name, false));
      }
      const divider = document.createElement('div');
      divider.style.cssText = 'height:1px;background:#22314f;margin:12px 0;';
      this.panel.appendChild(divider);
    }

    const createLabel = document.createElement('div');
    createLabel.textContent = 'CREATE ACCOUNT';
    createLabel.style.cssText = 'font-size:10px;font-weight:800;letter-spacing:.12em;color:#8ea0c8;margin:0 4px 6px;';
    this.panel.appendChild(createLabel);

    const input = document.createElement('input');
    input.id = 'account-name-input';
    input.placeholder = 'Account name…';
    input.maxLength = 16;
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.style.cssText =
      'width:100%;box-sizing:border-box;font-family:inherit;font-size:13px;font-weight:700;' +
      'color:#eaf2ff;background:rgba(10,14,30,0.7);border:1px solid #22314f;border-radius:9px;' +
      'padding:10px 12px;outline:none;margin-bottom:8px;';
    input.addEventListener('focus', () => { input.style.borderColor = '#7fe9ff'; });
    input.addEventListener('blur', () => { input.style.borderColor = '#22314f'; });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.doCreate(input);
    });
    this.panel.appendChild(input);

    const createBtn = document.createElement('button');
    createBtn.id = 'account-create-btn';
    createBtn.textContent = 'CREATE & LOG IN';
    createBtn.style.cssText =
      'width:100%;cursor:pointer;pointer-events:auto;font-family:inherit;font-size:12px;font-weight:800;' +
      'letter-spacing:.08em;color:#0b0e1a;background:#7fe9ff;border:none;border-radius:9px;padding:10px;';
    createBtn.addEventListener('click', (e) => { e.stopPropagation(); this.doCreate(input); });
    this.panel.appendChild(createBtn);

    const err = document.createElement('div');
    err.id = 'account-error';
    err.style.cssText = 'font-size:10px;color:#ff9db0;margin-top:6px;min-height:12px;';
    this.panel.appendChild(err);
  }

  /** Panel shown while logged in: account info + log out / delete. */
  private renderLoggedIn(name: string): void {
    const shop = this.shop.snapshot();

    const info = document.createElement('div');
    info.style.cssText =
      'padding:10px 12px;border-radius:10px;background:rgba(127,233,255,0.06);' +
      'border:1px solid rgba(127,233,255,0.2);margin-bottom:10px;';
    info.innerHTML =
      `<div style="font-size:14px;font-weight:800;color:#7fe9ff;">${this.escape(name)}</div>` +
      `<div style="font-size:11px;color:#9fb4d8;margin-top:4px;">◉ ${shop.coins} coins · ` +
      `${shop.unlocked.length} abilities unlocked</div>`;
    this.panel.appendChild(info);

    const logoutBtn = document.createElement('button');
    logoutBtn.id = 'account-logout-btn';
    logoutBtn.textContent = 'LOG OUT';
    logoutBtn.style.cssText =
      'width:100%;cursor:pointer;pointer-events:auto;font-family:inherit;font-size:12px;font-weight:800;' +
      'letter-spacing:.08em;color:#cfe9ff;background:#2a3550;border:none;border-radius:9px;' +
      'padding:10px;margin-bottom:8px;';
    logoutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.accounts.logout();
      this.opts.onAccountChanged(null, this.accounts.loadData());
      this.render();
    });
    this.panel.appendChild(logoutBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.id = 'account-delete-btn';
    deleteBtn.textContent = 'DELETE ACCOUNT';
    deleteBtn.style.cssText =
      'width:100%;cursor:pointer;pointer-events:auto;font-family:inherit;font-size:11px;font-weight:800;' +
      'letter-spacing:.08em;color:#ff9db0;background:transparent;border:1px solid #5a1a2a;' +
      'border-radius:9px;padding:9px;';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.confirm(`Delete account "${name}" and all its progress? This cannot be undone.`)) {
        this.accounts.delete(name);
        this.opts.onAccountChanged(null, this.accounts.loadData());
        this.render();
      }
    });
    this.panel.appendChild(deleteBtn);
  }

  /** A row for an existing account (log in button). */
  private makeAccountRow(name: string, active: boolean): HTMLElement {
    const row = document.createElement('div');
    row.style.cssText =
      'display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:9px;margin-bottom:6px;' +
      'border:1px solid ' + (active ? '#7fe9ff' : '#22314f') + ';background:rgba(10,14,30,0.5);';
    const label = document.createElement('span');
    label.textContent = (active ? '● ' : '') + name;
    label.style.cssText =
      'flex:1;font-size:13px;font-weight:700;color:' + (active ? '#7fe9ff' : '#eaf2ff') + ';' +
      'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
    row.appendChild(label);
    if (!active) {
      const btn = document.createElement('button');
      btn.textContent = 'LOG IN';
      btn.style.cssText =
        'cursor:pointer;pointer-events:auto;font-family:inherit;font-size:10px;font-weight:800;' +
        'letter-spacing:.06em;color:#0b0e1a;background:#7fe9ff;border:none;border-radius:7px;padding:6px 12px;';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.accounts.login(name);
        this.opts.onAccountChanged(name, this.accounts.loadData(name));
        this.render();
      });
      row.appendChild(btn);
    }
    return row;
  }

  private doCreate(input: HTMLInputElement): void {
    const err = this.panel.querySelector('#account-error');
    try {
      this.accounts.create(input.value);
      this.opts.onAccountChanged(this.accounts.account, this.accounts.loadData());
      this.render();
    } catch (e) {
      if (err) err.textContent = e instanceof Error ? e.message : String(e);
    }
  }

  private escape(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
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
      this.panel.style.transform = 'translateY(0)';
    } else {
      this.panel.style.opacity = '0';
      this.panel.style.visibility = 'hidden';
      this.panel.style.transform = 'translateY(-6px)';
    }
  }

  dispose(): void {
    window.removeEventListener('mousedown', this.backdrop);
    this.root.remove();
  }
}