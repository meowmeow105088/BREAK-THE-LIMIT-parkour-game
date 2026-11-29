// BREAK THE LIMIT - entry point.
//
// Boots the game into the #app container using the data-driven test level.
// Three.js renders the background; the 2D canvas renders the game world.

import { Game } from './core/Game';
import levelJson from './levels/data/test-level.json';

function boot(): void {
  const container = document.getElementById('app');
  if (!container) {
    throw new Error('#app container not found');
  }

  const debug = new URLSearchParams(window.location.search).get('debug') === '1';
  const startScreen = document.getElementById('start-screen');

  // Build the game once (safe to do eagerly: the level + renderer are ready and
  // paused). Starting the loop is gated behind the player pressing START, so the
  // world renders behind the start screen instead of playing immediately.
  const game = new Game(container, levelJson as unknown, { showDebug: debug });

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
