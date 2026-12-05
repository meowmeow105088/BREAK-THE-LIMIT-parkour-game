// BREAK THE LIMIT - Account manager (per-account save system).
//
// Players can create / log in to accounts. Every account's progress — shop coins,
// unlocked abilities, music preference — is stored in its OWN localStorage slot
// and auto-saved whenever it changes, so different accounts never share data.
//
// Storage layout (all versioned so the format can evolve):
//   btl.accounts.v1        -> string[]  list of account names
//   btl.session.v1         -> string    currently logged-in account name
//   btl.acct.<name>.v1     -> AccountData  that account's save blob
//
// The old shared shop slot (btl.shop.v1) is migrated into the active account on
// first run, so existing progress is not lost when accounts are introduced.

export interface AccountData {
  /** Shop progression for this account. */
  shop: { coins: number; unlocked: string[] };
  /** Whether region music was toggled on for this account. */
  musicOn: boolean;
  /** Last auto-save timestamp (ms since epoch). */
  updatedAt: number;
}

const ACCOUNTS_KEY = 'btl.accounts.v1';
const SESSION_KEY = 'btl.session.v1';
const LEGACY_SHOP_KEY = 'btl.shop.v1';
const ACCOUNT_PREFIX = 'btl.acct.';
const VERSION = '.v1';

export class AccountManager {
  private current: string | null = null;

  constructor() {
    // Resume the last session if it still points at an existing account.
    const session = this.readSession();
    if (session && this.exists(session)) {
      this.current = session;
    }
  }

  /** The logged-in account name, or null when playing as a guest. */
  get account(): string | null {
    return this.current;
  }

  /** All account names, in creation order. */
  list(): string[] {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((n): n is string => typeof n === 'string') : [];
    } catch {
      return [];
    }
  }

  exists(name: string): boolean {
    return this.list().includes(name);
  }

  /** Create a fresh account (no progress). Throws if the name is taken/invalid. */
  create(name: string): AccountData {
    const clean = this.normalize(name);
    if (!clean) throw new Error('Account name must be 1–16 characters.');
    if (this.exists(clean)) throw new Error('That account already exists.');
    const accounts = this.list();
    accounts.push(clean);
    this.write(ACCOUNTS_KEY, JSON.stringify(accounts));
    const data = this.emptyData();
    this.writeData(clean, data);
    this.login(clean);
    return data;
  }

  /** Log in to an existing account. Throws if it does not exist. */
  login(name: string): void {
    const clean = this.normalize(name);
    if (!this.exists(clean)) throw new Error('No account named "' + clean + '" exists.');
    this.current = clean;
    this.write(SESSION_KEY, clean);
  }

  /** Log out (guest mode). The account's data stays on disk untouched. */
  logout(): void {
    this.current = null;
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      /* storage may be blocked; session simply won't persist */
    }
  }

  /** Load an account's save blob (defaults when missing/corrupt). */
  loadData(name?: string): AccountData {
    const key = name ?? this.current;
    if (!key) return this.emptyData();
    try {
      const raw = localStorage.getItem(ACCOUNT_PREFIX + key + VERSION);
      if (!raw) return this.emptyData();
      const d = JSON.parse(raw) as Partial<AccountData>;
      return {
        shop: {
          coins: Math.max(0, Number(d.shop?.coins) || 0),
          unlocked: Array.isArray(d.shop?.unlocked) ? d.shop.unlocked.filter((u): u is string => typeof u === 'string') : [],
        },
        musicOn: d.musicOn !== false,
        updatedAt: Number(d.updatedAt) || 0,
      };
    } catch {
      return this.emptyData();
    }
  }

  /** Auto-save an account's blob (called whenever its progress changes). */
  saveData(data: AccountData, name?: string): void {
    const key = name ?? this.current;
    if (!key) return;
    const blob: AccountData = { ...data, updatedAt: Date.now() };
    this.writeData(key, blob);
  }

  /** Permanently delete an account and its save slot. Logs out if it was active. */
  delete(name: string): void {
    const clean = this.normalize(name);
    if (!this.exists(clean)) return;
    this.write(ACCOUNTS_KEY, JSON.stringify(this.list().filter((n) => n !== clean)));
    try {
      localStorage.removeItem(ACCOUNT_PREFIX + clean + VERSION);
    } catch {
      /* ignore */
    }
    if (this.current === clean) this.logout();
  }

  // ---- internals -------------------------------------------------------------

  private emptyData(): AccountData {
    return { shop: { coins: 0, unlocked: [] }, musicOn: true, updatedAt: 0 };
  }

  private normalize(name: string): string {
    return name.trim().replace(/\s+/g, ' ').slice(0, 16);
  }

  private readSession(): string | null {
    try {
      return localStorage.getItem(SESSION_KEY);
    } catch {
      return null;
    }
  }

  private write(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage may be blocked; the session just won't persist */
    }
  }

  private writeData(name: string, data: AccountData): void {
    this.write(ACCOUNT_PREFIX + name + VERSION, JSON.stringify(data));
  }

  /**
   * One-time migration: fold the old shared shop slot (btl.shop.v1) into the
   * active account (or create a "Player" account for it) so progress made
   * before accounts existed is not lost.
   */
  migrateLegacyShop(shopSnapshot: { coins: number; unlocked: string[] }): void {
    let legacy: { coins: number; unlocked: string[] } | null = null;
    try {
      const raw = localStorage.getItem(LEGACY_SHOP_KEY);
      if (raw) {
        const d = JSON.parse(raw) as { coins?: number; unlocked?: string[] };
        legacy = {
          coins: Math.max(0, Number(d.coins) || 0),
          unlocked: Array.isArray(d.unlocked) ? d.unlocked : [],
        };
        localStorage.removeItem(LEGACY_SHOP_KEY);
      }
    } catch {
      /* corrupt legacy slot: drop it */
    }
    if (!legacy) return;

    // Fold into the active account, or into a fresh "Player" account.
    let target = this.current;
    if (!target) {
      const accounts = this.list();
      target = accounts.includes('Player') ? 'Player 2' : 'Player';
      if (!this.exists(target)) {
        accounts.push(target);
        this.write(ACCOUNTS_KEY, JSON.stringify(accounts));
      }
      this.login(target);
    }
    const data = this.loadData(target);
    data.shop = legacy;
    this.saveData(data, target);
  }
}