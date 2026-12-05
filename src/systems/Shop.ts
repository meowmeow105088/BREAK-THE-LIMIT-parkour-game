// BREAK THE LIMIT - Shop / progression system.
//
// The player earns COINS for clearing levels (and for grabbing coin pickups on
// the course). Coins are spent in the shop to permanently UNLOCK abilities:
//
//   grapple      (T)            - launch toward the crosshair
//   gravity      (Q)            - flip gravity (world mirror)
//   jetpack      (hold W)       - sustained upward thrust
//
// All three abilities already exist in the movement code; this module only owns
// whether the player has PAID for them. State (coins + unlocked set) persists
// across sessions in localStorage so progress is never lost. The Game reads the
// unlocks to gate the abilities and the HUD/shop UI read the coin total.

export type AbilityId = 'grapple' | 'gravity' | 'jetpack';

export interface ShopItem {
  id: AbilityId;
  name: string;
  desc: string;
  cost: number;
  key: string; // the control that uses the ability
  accent: string;
}

// The shop catalogue. Costs ramp so the player has a few levels of grind before
// the last ability.
export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'grapple',
    name: 'GRAPPLE',
    desc: 'Fire a hook toward the crosshair and launch across the arena.',
    cost: 10,
    key: 'T',
    accent: '#7fe9ff',
  },
  {
    id: 'gravity',
    name: 'GRAVITY SHIFT',
    desc: 'Flip gravity — run on the ceiling and reorient the world.',
    cost: 25,
    key: 'Q',
    accent: '#ffd84d',
  },
  {
    id: 'jetpack',
    name: 'JETPACK',
    desc: 'Hold jump to ignite the jetpack and fly upward.',
    cost: 50,
    key: 'W (hold)',
    accent: '#ff9a3c',
  },
];

const STORE_KEY = 'btl.shop.v1';

export interface ShopState {
  coins: number;
  unlocked: AbilityId[];
}

export class Shop {
  private coinTotal = 0;
  private unlocked = new Set<AbilityId>();
  private listeners: ((s: ShopState) => void)[] = [];
  private accountKey: string | null = null; // per-account slot (set by AccountManager)

  constructor() {
    this.load();
  }

  /** Attach the shop to an account slot so future saves go to that account. */
  bindAccount(key: string): void {
    this.accountKey = key;
    this.load();
  }

  private load(): void {
    // Always start from a clean slate so switching accounts / logging out never
    // leaks the previous account's progress into the new one.
    this.coinTotal = 0;
    this.unlocked.clear();
    try {
      // Prefer the per-account slot; fall back to the legacy shared slot.
      const key = this.accountKey ? 'btl.acct.' + this.accountKey + '.v1' : STORE_KEY;
      const raw = this.accountKey
        ? this.readAccountShop(key)
        : localStorage.getItem(key);
      if (!raw) return;
      const d = JSON.parse(raw) as Partial<ShopState> & { shop?: Partial<ShopState> };
      const s = d.shop ?? d;
      this.coinTotal = Math.max(0, Number(s.coins) || 0);
      for (const id of s.unlocked ?? []) {
        if (SHOP_ITEMS.some((i) => i.id === id)) this.unlocked.add(id as AbilityId);
      }
    } catch {
      /* corrupt / unavailable storage: start fresh */
    }
    this.emit();
  }

  private readAccountShop(slotKey: string): string | null {
    try {
      const raw = localStorage.getItem(slotKey);
      if (!raw) return null;
      const d = JSON.parse(raw) as { shop?: ShopState };
      return d.shop ? JSON.stringify(d.shop) : null;
    } catch {
      return null;
    }
  }

  private persist(): void {
    try {
      if (this.accountKey) {
        // Write the shop into the account's save blob (AccountManager owns the slot).
        const slotKey = 'btl.acct.' + this.accountKey + '.v1';
        let blob: { shop?: ShopState; musicOn?: boolean; updatedAt?: number } = {};
        try {
          const raw = localStorage.getItem(slotKey);
          if (raw) blob = JSON.parse(raw);
        } catch { /* fresh blob */ }
        blob.shop = this.snapshot();
        blob.updatedAt = Date.now();
        localStorage.setItem(slotKey, JSON.stringify(blob));
      } else {
        localStorage.setItem(STORE_KEY, JSON.stringify(this.snapshot()));
      }
    } catch {
      /* storage may be blocked; progression still works for the session */
    }
  }

  snapshot(): ShopState {
    return { coins: this.coinTotal, unlocked: [...this.unlocked] };
  }

  get coins(): number {
    return this.coinTotal;
  }

  isUnlocked(id: AbilityId): boolean {
    return this.unlocked.has(id);
  }

  /** Award coins (e.g. from clearing a level). Returns the amount added. */
  addCoins(amount: number): number {
    const n = Math.max(0, Math.round(amount));
    this.coinTotal += n;
    this.persist();
    this.emit();
    return n;
  }

  /**
   * Try to buy an item. Returns true on success. Fails (and reports "locked
   * already") if it is already unlocked or if the player can't afford it.
   */
  buy(id: AbilityId): boolean {
    if (this.unlocked.has(id)) return false;
    const item = SHOP_ITEMS.find((i) => i.id === id);
    if (!item) return false;
    if (this.coinTotal < item.cost) return false;
    this.coinTotal -= item.cost;
    this.unlocked.add(id);
    this.persist();
    this.emit();
    return true;
  }

  /** Wipe all progress (used by the "reset" affordance in the shop). */
  reset(): void {
    this.coinTotal = 0;
    this.unlocked.clear();
    this.persist();
    this.emit();
  }

  subscribe(fn: (s: ShopState) => void): () => void {
    this.listeners.push(fn);
    fn(this.snapshot());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== fn);
    };
  }

  private emit(): void {
    const s = this.snapshot();
    for (const l of this.listeners) l(s);
  }
}

// A single shared shop instance for the whole game session.
export const shop = new Shop();
