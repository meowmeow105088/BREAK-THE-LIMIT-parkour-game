// BREAK THE LIMIT - entry point.
//
// Boots the game into the #app container using the data-driven campaign. The
// level-select tab (mid-right edge) lets the player jump to any region, from the
// Training Grounds (the original parkour course) through the seven campaign
// regions. Three.js renders the background; the 2D canvas renders the world.

import { Game } from './core/Game';
import { LevelSelect } from './ui/LevelSelect';
import { ShopUI } from './ui/ShopUI';
import { AccountUI } from './ui/AccountUI';
import { shop } from './systems/Shop';
import { AccountManager } from './systems/AccountManager';
import { LEVELS, LevelMeta } from './levels/levels';
import { RaceSession } from './race/RaceSession';
import { sanitizeKey } from './net/RaceProtocol';
import { getTheme } from './levels/LevelTheme';

function boot(): void {
  const container = document.getElementById('app');
  if (!container) {
    throw new Error('#app container not found');
  }

  const debug = new URLSearchParams(window.location.search).get('debug') === '1';
  const startScreen = document.getElementById('start-screen');
  const startLevel: LevelMeta = LEVELS[0]; // Training Grounds

  // ---- Accounts: per-account save system ----
  // Each account keeps its own coins / unlocked abilities / music preference in
  // its own localStorage slot, auto-saved on every change. The old shared shop
  // slot is migrated into an account on first run so existing progress survives.
  const accounts = new AccountManager();
  accounts.migrateLegacyShop(shop.snapshot());
  if (accounts.account) {
    // Resume the saved session: point the shop at that account's slot (it
    // reloads coins + unlocks from it) and remember the music preference.
    shop.bindAccount(accounts.account);
  }

  // Build the game once (safe to do eagerly: the level + renderer are ready and
  // paused). Starting the loop is gated behind the player pressing START, so the
  // world renders behind the start screen instead of playing immediately.
  const game = new Game(container, startLevel.data, {
    showDebug: debug,
    onLevelChange: (index) => {
      levelSelect.setLevel(index);
      levelSelect.close();
    },
    onMusicChanged: (on) => {
      // Auto-save the music preference for the logged-in account.
      const acct = accounts.account;
      if (!acct) return;
      const data = accounts.loadData(acct);
      data.musicOn = on;
      accounts.saveData(data, acct);
    },
  });

  // Level-select tab on the middle of the right edge (GDD 11.2). Clicking a row
  // swaps the active level; the onLevelChange callback above keeps the highlight
  // in sync and closes the panel.
  const levelSelect = new LevelSelect(container, (meta) => {
    game.switchToLevel(meta.data, meta.index);
  });

  // Shop tab on the middle of the LEFT edge (mirrors the level-select tab).
  // Coins are earned by clearing levels / grabbing coins; spent here to unlock
  // Grapple (T), Gravity Shift (Q) and Jetpack (hold W).
  const shopUI = new ShopUI(container, shop);

  // Account chip (top-right): create / log in / switch / log out / delete.
  // Switching accounts reloads that account's save state into the shop + audio.
  const accountUI = new AccountUI(container, accounts, shop, {
    onAccountChanged: (account, data) => {
      if (account) {
        shop.bindAccount(account);
        game.setMusicPreference(data.musicOn);
      } else {
        // Logged out -> guest mode: reset to defaults for this session.
        shop.bindAccount('__guest__');
        game.setMusicPreference(true);
      }
    },
  });
  // If a session was resumed, apply its music preference now.
  if (accounts.account) {
    game.setMusicPreference(accounts.loadData().musicOn);
  }

  // ---- Multiplayer (frontend/backend) matchmaking + online race ----
  // The MULTIPLAYER RACE button opens a room-code screen. Hosting or joining
  // starts a RaceSession, which talks to the Node race server (room relay +
  // authoritative state) and builds the same extreme course on both sides.
  wireMultiplayer(container, game);

  // Expose the running game for headless DevTools tests (only in debug mode).
  if (debug) {
    (window as unknown as { __game?: unknown }).__game = game;
  }

  // Allow toggling debug with a key without a reload.
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyB') {
      // (Debug overlay is set at boot via ?debug=1; rebuild to toggle.)
      window.location.search = debug ? '' : '?debug=1';
      window.location.reload();
    }
  });

  const begin = (): void => {
    if (startScreen) startScreen.classList.add('hidden');
    game.start();
    // Only mark booted once the game loop is actually running. From this point
    // on, boot errors are expected runtime errors (logged, not shown).
    (window as unknown as { __btlBooted?: boolean }).__btlBooted = true;
  };

  if (startScreen) {
    const startBtn = document.getElementById('start-btn');
    startBtn?.addEventListener('click', begin);
    // Pressing a primary movement key / jump also starts the game.
    const startKeys = new Set(['Space', 'Enter', 'KeyW', 'KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight']);
    const onKey = (e: KeyboardEvent) => {
      if (startKeys.has(e.code)) {
        e.preventDefault();
        begin();
        window.removeEventListener('keydown', onKey, true);
      }
    };
    window.addEventListener('keydown', onKey, true);
  } else {
    begin();
  }
}

// Start on next frame so the DOM is ready.
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

// -----------------------------------------------------------------------------
// Multiplayer: the room-code screen + online race.
//
// The start screen's MULTIPLAYER RACE button opens #mp-screen. From there the
// player either hosts a fresh room (a key is generated and shown) or joins with
// a friend's key. Either way a RaceSession is started; it builds the SAME
// extreme course on both sides (from the key's seed) and runs the race.
// -----------------------------------------------------------------------------
function wireMultiplayer(container: HTMLElement, game: Game): void {
  const mpScreen = document.getElementById('mp-screen');
  const startScreen = document.getElementById('start-screen');
  const mpBtn = document.getElementById('multiplayer-btn');
  if (!mpScreen || !mpBtn) return;

  const modeBtns = Array.from(mpScreen.querySelectorAll<HTMLButtonElement>('.mp-tab'));
  const keyEl = mpScreen.querySelector<HTMLDivElement>('#mp-key')!;
  const input = mpScreen.querySelector<HTMLInputElement>('#mp-input')!;
  const goBtn = mpScreen.querySelector<HTMLButtonElement>('#mp-go')!;
  const statusEl = mpScreen.querySelector<HTMLParagraphElement>('#mp-status')!;
  const backBtn = mpScreen.querySelector<HTMLButtonElement>('#mp-back')!;

  let mode: 'host' | 'join' = 'host';
  let hostKey = ''; // filled with the server-issued key when hosting

  const setStatus = (msg: string, err = false): void => {
    statusEl.textContent = msg;
    statusEl.classList.toggle('err', err);
  };

  const render = (): void => {
    for (const b of modeBtns) b.classList.toggle('active', b.dataset.mp === mode);
    goBtn.textContent = mode === 'host' ? 'HOST' : 'JOIN';
    if (mode === 'host') {
      keyEl.textContent = hostKey;
      keyEl.style.display = '';
      input.style.display = 'none';
      setStatus('Host a room — share this key with your rival. They enter it to join.');
    } else {
      keyEl.textContent = '';
      keyEl.style.display = 'none';
      input.style.display = '';
      setStatus('Enter the 6-character room key from your rival.');
    }
  };

  const open = (): void => {
    render();
    startScreen?.classList.add('hidden');
    mpScreen.classList.remove('hidden');
  };
  const close = (): void => {
    mpScreen.classList.add('hidden');
    startScreen?.classList.remove('hidden');
  };

  mpBtn.addEventListener('click', open);
  backBtn?.addEventListener('click', close);
  for (const b of modeBtns) {
    b.addEventListener('click', () => {
      mode = (b.dataset.mp as 'host' | 'join') ?? 'host';
      render();
    });
  }
  input.addEventListener('input', () => {
    // Uppercase + filter as the player types.
    const cleaned = sanitizeKey(input.value);
    if (cleaned !== input.value) input.value = cleaned;
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') start();
  });

  goBtn.addEventListener('click', start);

  function start(): void {
    if (mode === 'host') {
      render();
      keyEl.textContent = '…';
      keyEl.style.display = '';
      input.style.display = 'none';
      setStatus('Creating room with the race server…');
      // Ask the server for a fresh authoritative key, then host with it.
      void (async () => {
        try {
          // Absolute /api path (NOT relative): the app is served under the
          // /localhost/3200/ prefix, so a RELATIVE 'api/race/create' resolves to
          // /localhost/3200/api/race/create, which Vite's server.proxy does not
          // match (it only matches /api) -> 404 -> the key never appears. The
          // absolute path is same-origin, so no prefix escape / password popup.
          const res = await fetch('/api/race/create', { method: 'POST' });
          if (!res.ok) throw new Error('CREATE_FAILED');
          const data = (await res.json()) as { key: string };
          hostKey = data.key;
          keyEl.textContent = hostKey; // show the server-issued key
          setStatus(`Room ${hostKey} created — share it with your rival.`);
          await begin('host', hostKey);
        } catch {
          hostKey = '';
          keyEl.textContent = 'NO KEY';
          setStatus('Could not reach the race server. Start it (npm run server), reload, then try again.', true);
        }
      })();
    } else {
      const key = sanitizeKey(input.value);
      if (key.length < 4) {
        setStatus('Enter a room key (at least 4 characters).', true);
        return;
      }
      void begin('join', key);
    }
  }

  // Build the race course on top of the existing Game and hand it to a
  // RaceSession that runs the connection + race lifecycle. For hosts the key
  // already came from the server (it is the authoritative room id AND the
  // level seed); for guests it is the key they entered.
  async function begin(role: 'host' | 'join', key: string): Promise<void> {
    // Leave the matchmaking screen the moment a race starts. It is a fixed,
    // full-screen overlay (z-index 21) that would otherwise stay on top and hide
    // the race course that is being loaded underneath — it would look like the
    // game never loaded.
    mpScreen?.classList.add('hidden');
    if (role === 'join') setStatus('Connecting to room…');
    const session = new RaceSession(container, game.configRef, {
      onLevelReady: (data) => {
        game.switchToLevel(data, -1);
        game.rendererRef.setTheme(getTheme(data.id));
        game.start();
        game.setRaceSession(session);
        (window as unknown as { __race?: unknown }).__race = session;
      },
      onCountdown: () => void 0, // the race HUD/overlay handles the visuals
      onStart: () => game.resetDynamicTime(), // re-sync mover/blink phase at race start
      onFinish: () => void 0, // RaceSession shows its own result overlay
      onRacerLost: () => void 0,
    });
    if (role === 'host') session.host(key);
    else session.join(key);
  }
}
