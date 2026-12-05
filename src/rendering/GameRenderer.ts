
// BREAK THE LIMIT - 2D canvas renderer for the GAME.
//
// Three.js renders the BACKGROUND (see Background.ts). Everything the player
// actually interacts with — platforms, the character, collectibles, effects and
// the debug overlay — is drawn here on a 2D canvas, on top of the background.
//
// It draws with INTERPOLATION between physics states (GDD 13.3): the renderer
// keeps the previous and current positions and blends by Time.alpha so the
// picture is smooth even when physics runs at a fixed 60Hz.

import { PhysicsBody } from '../physics/PhysicsBody';
import { CollisionWorld, Platform } from '../physics/CollisionWorld';
import { LevelManager } from '../levels/LevelManager';
import { Camera } from './Camera';
import { PlayerState, STATE_LABEL } from '../player/PlayerState';
import { LevelTheme, PlatformPalette, getTheme } from '../levels/LevelTheme';

export interface PlayerRender {
  body: PhysicsBody;
  prevBody: PhysicsBody;
  state: PlayerState;
  facing: number;
  velX: number;
  velY: number;
  dashCharges: number;
  dashMax: number;
  dead: boolean;
  jetpack: boolean;
  trail: { x: number; y: number; life: number; h: number }[];
  time: number;
}

export interface RenderOptions {
  showDebug?: boolean;
}

// A remote opponent's latest known world position (for multiplayer). The renderer
// draws this as a magenta "ghost" so the rival reads as a semi-transparent runner.
export interface RemotePlayer {
  x: number; // world-space centre x
  y: number; // world-space centre y
  dead: boolean;
  name: string;
}

export class GameRenderer {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  // Gravity-flip state (set by the game each frame). When true the world is
  // mirrored vertically about the screen centre; the player is counter-flipped
  // so it stays upright.
  private gravityFlip = false;
  get isGravityFlipped(): boolean {
    return this.gravityFlip;
  }
  // The active region's visual theme. The game calls setTheme() on level load /
  // switch; until then it falls back to the original training-ground look.
  private theme: LevelTheme = getTheme('training-grounds');
  private tileCache = new Map<string, CanvasPattern>();

  // Remote opponent (multiplayer). Set by the game each frame; null in
  // single-player, in which case nothing extra is drawn.
  private remote: RemotePlayer | null = null;
  setRemotePlayer(r: RemotePlayer | null): void {
    this.remote = r;
  }

  constructor(private canvas: HTMLCanvasElement, private opts: RenderOptions = {}) {
    this.ctx = canvas.getContext('2d')!;
  }

  // Swap the active theme (called by the game when the level changes). Clears
  // the per-theme tile cache so the new palette's pixel-art tiles are rebuilt.
  setTheme(theme: LevelTheme): void {
    this.theme = theme;
    this.tileCache.clear();
  }

  resize(w: number, h: number, dpr: number): void {
    this.w = w;
    this.h = h;
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Set the gravity-flip state (the game calls this every render frame).
  setGravityFlip(flipped: boolean): void {
    this.gravityFlip = flipped;
  }

  // Expose the 2D context and logical canvas size so the game can draw a
  // full-screen transition effect on top of the world (e.g. the gravity-flip
  // flash). The context already carries the devicePixelRatio transform, so
  // callers can use logical (CSS pixel) coordinates.
  get canvasContext(): CanvasRenderingContext2D {
    return this.ctx;
  }
  get canvasSize(): { w: number; h: number } {
    return { w: this.w, h: this.h };
  }

  private lerpBody(a: PhysicsBody, b: PhysicsBody, t: number) {
    const x = a.pos.x + (b.pos.x - a.pos.x) * t;
    const y = a.pos.y + (b.pos.y - a.pos.y) * t;
    return { x, y, w: b.w, h: b.h };
  }

  render(level: LevelManager, cam: Camera, player: PlayerRender, alpha: number): void {
    const ctx = this.ctx;
    const { w, h } = this;
    ctx.clearRect(0, 0, w, h);

    // Faint themed atmosphere behind the platforms (per-region foreground depth).
    this.drawDepthLayer(cam.x, cam.y, 0);

    const sx = (wx: number) => cam.worldToScreenX(wx, w);
    const sy0 = (wy: number) => cam.worldToScreenY(wy, h);
    // Gravity-flip (Q): mirror the world vertically about the screen centre so the
    // whole arena reads upside-down. The player is counter-flipped so it stays
    // upright, and gravity cues (under-glow / hazard spikes / island tapers /
    // finish motes) are drawn back toward the bottom edge.
    const flipped = this.gravityFlip;
    const sy = (wy: number) => (flipped ? h - sy0(wy) : sy0(wy));

    for (const p of level.collision.getPlatforms()) this.drawPlatform(p, sx, sy, cam.zoom);
    this.drawCheckpoints(level, sx, sy, cam.zoom);
    this.drawPortals(level, sx, sy, cam.zoom);
    this.drawFinish(level.finish, sx, sy, cam.zoom);

    for (const c of level.collectibles) {
      if (c.collected) continue;
      const px = sx(c.x);
      const py = sy(c.y);
      const pulse = 0.75 + 0.25 * Math.sin(performance.now() / 220);
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = this.theme.shard;
      ctx.shadowColor = this.theme.shard;
      ctx.shadowBlur = 14;
      const r = 0.35 * cam.zoom;
      ctx.beginPath();
      ctx.moveTo(px, py - r);
      ctx.lineTo(px + r * 0.7, py);
      ctx.lineTo(px, py + r);
      ctx.lineTo(px - r * 0.7, py);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    for (const t of player.trail) {
      const a = Math.max(0, t.life);
      const cx = sx(t.x);
      const by = sy(t.y); // foot level (bottom of the body)
      const H = (t.h > 0 ? t.h : 2) * cam.zoom; // full body height in px
      // Body-shaped afterimage (head -> core -> legs) so the trail reads as a
      // ghost of the player riding on it, not a streak stuck to the ground.
      const headW = H * 0.5 * (0.4 + 0.6 * a);
      const legW = H * 0.3 * (0.4 + 0.6 * a);
      const coreW = H * 0.22 * a;
      const legTop = by - H * 0.5;
      const headTop = by - H;
      const coreMidY = by - H * 0.5;
      ctx.fillStyle = '#7fe9ff';
      ctx.globalAlpha = a * 0.42; // head / legs (darker)
      ctx.fillRect(cx - headW / 2, headTop, headW, H * 0.22); // head
      ctx.fillRect(cx - legW / 2, legTop, legW, H * 0.5); // legs
      ctx.globalAlpha = a * 0.62; // core (brighter)
      ctx.fillRect(cx - coreW / 2, coreMidY - coreW / 2, coreW, coreW); // chest core
    }
    ctx.restore();

    this.drawPlayer(player, alpha, sx, sy, cam.zoom);

    if (this.remote) this.drawRemotePlayer(this.remote, sx, sy, cam.zoom);

    if (this.opts.showDebug) this.drawDebug(player, alpha, cam, sx, sy);
  }

  // A faint, theme-tinted atmosphere drawn on the 2D game canvas BEHIND the
  // platforms (called at the start of render()). In the WebGL path the full
  // procedural scene already fills the background, so this is just a subtle
  // glow + a couple of drifting ambient motes; in the 2D fallback it is what
  // gives each region a distinct foreground feel.
  private drawDepthLayer(worldX: number, worldY: number, dt: number): void {
    const ctx = this.ctx;
    const { w, h } = this;
    if (!w || !h) return;
    const t = performance.now() / 1000;
    const glow = this.theme.platform.glow;
    const glow2 = this.theme.ground.glow;
    // Bottom ambient glow (the "floor light" the region bleeds into).
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(0, h * 0.62, 0, h);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, GameRenderer.hexA(glow, 0.05 + 0.02 * Math.sin(t * 0.6)));
    ctx.fillStyle = g;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);
    // A slow vertical light beam near the player's horizontal position.
    const bx = w * 0.5 + Math.sin(worldX * 0.004) * w * 0.18;
    const beam = ctx.createLinearGradient(0, 0, 0, h);
    beam.addColorStop(0, GameRenderer.hexA(glow2, 0.04));
    beam.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = beam;
    ctx.fillRect(bx - w * 0.06, 0, w * 0.12, h * 0.5);
    // A few slow-drifting ambient motes (deterministic, parallax with worldX).
    for (let i = 0; i < 6; i++) {
      const h1 = GameRenderer.hash(i * 3.7 + 1);
      const h2 = GameRenderer.hash(i * 7.1 + 5);
      const px = ((h1 + worldX * 0.0004) % 1 + 1) % 1 * w;
      const py = (h2 + Math.sin(t * 0.2 + i) * 0.02) * h;
      const a = 0.04 + 0.03 * Math.sin(t * 0.8 + i);
      ctx.fillStyle = GameRenderer.hexA(i % 2 ? glow : glow2, Math.max(0.02, a));
      ctx.beginPath();
      ctx.arc(px, py, 2 + h2 * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawPlayer(player: PlayerRender, alpha: number, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    // The world is mirrored when gravity is flipped (see render()). To keep the
    // character UPRIGHT on screen, counter-flip it: apply an extra vertical mirror
    // about the screen centre, which cancels the world's mirror and leaves the
    // sprite drawn in its normal upright orientation.
    if (this.gravityFlip) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(0, this.h);
      ctx.scale(1, -1);
      this.doDrawPlayer(player, alpha, sx, sy, zoom);
      ctx.restore();
    } else {
      this.doDrawPlayer(player, alpha, sx, sy, zoom);
    }
  }

  private drawRemotePlayer(remote: RemotePlayer, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    // Body footprint matches the local player so the ghost reads as the same
    // character, just magenta + translucent. (w/h mirror config.playerWidth/Height.)
    const bw = 1.6 * zoom;
    const bh = 3 * zoom;
    const bx = sx(remote.x);
    const by = sy(remote.y) - bh; // remote.y is centre; draw the body above it
    const t = performance.now() / 1000;
    const pulse = 0.6 + 0.2 * Math.sin(t * 4);
    ctx.save();
    if (remote.dead) {
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#666';
      ctx.fillRect(bx - bw * 0.35, by + bh * 0.5, bw * 0.7, bh * 0.25);
      ctx.restore();
      return;
    }
    // Glow aura.
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(bx, by + bh * 0.5, 0, bx, by + bh * 0.5, bh * 1.1);
    g.addColorStop(0, `rgba(255,80,220,${0.28 * pulse})`);
    g.addColorStop(1, 'rgba(255,80,220,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, by + bh * 0.5, bh * 1.1, 0, Math.PI * 2);
    ctx.fill();
    // Body.
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = '#ff50dc';
    ctx.fillRect(bx - bw / 2, by, bw, bh);
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = '#ff9af0';
    ctx.fillRect(bx - bw / 2, by, bw, bh * 0.24); // head
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1, zoom * 0.08);
    ctx.strokeRect(bx - bw / 2, by, bw, bh);
    // Name tag above the ghost.
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#ff9af0';
    ctx.font = `bold ${Math.max(9, zoom * 0.34)}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(remote.name, bx, by - zoom * 0.3);
    ctx.restore();
  }

  private drawPlatform(p: Platform, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    const x = sx(p.x);
    const y = sy(p.y + p.h); // top edge
    const w = p.w * zoom;
    const h = p.h * zoom;
    const kind = p.kind ?? 'block';
    const themeMap = this.theme as unknown as Record<string, PlatformPalette>;
    const th = themeMap[kind] ?? this.theme.block;
    const isWall = kind === 'wall';
    const isHazard = kind === 'hazard';
    const isPlatform = kind === 'platform' || kind === 'grapple';
    const seed = p.id ?? Math.round(p.x * 7.13 + p.y * 3.7);
    const t = performance.now() / 1000;

    // Under-glow so the piece reads as "floating" / part of the arena. When
    // gravity is flipped the visual "down" is the top of the platform (world y),
    // so the glow is drawn back toward the bottom edge of the screen.
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const glowStart = this.gravityFlip ? y - h * 0.9 : y + h; // gradient start
    const ug = ctx.createLinearGradient(0, glowStart, 0, glowStart + h * 0.9);
    ug.addColorStop(0, GameRenderer.hexA(th.glow, 0.22));
    ug.addColorStop(1, GameRenderer.hexA(th.glow, 0));
    ctx.fillStyle = ug;
    ctx.fillRect(x - w * 0.06, glowStart, w * 1.12, h * 0.9);
    ctx.restore();

    // ---- 16x16 pixel-art face (1 world unit = 16 px) ----
    // Fill the face with the cached 16x16 pattern. The pattern is aligned to a
    // global pixel grid via setTransform so adjacent pieces share the same phase
    // and the tiles read as one continuous cracked-tech surface.
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 0.92;
    const pattern = this.tileCacheFor(this.theme, kind);
    const ox = Math.floor(x / 16) * 16;
    const oy = Math.floor(y / 16) * 16;
    const m = new DOMMatrix().translate(ox, oy);
    pattern.setTransform(m);
    ctx.fillStyle = pattern;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    if (isWall) {
      // Vertical energy conduits running up the wall (pixel-stepped).
      const pulse = 0.5 + 0.5 * Math.sin(t * 2 + seed);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = GameRenderer.hexA(th.glow, 0.18 + 0.16 * pulse);
      const stripW = Math.max(2, Math.floor(zoom * 0.18));
      ctx.fillRect(x + w - stripW, y, stripW, h);
      ctx.fillRect(x, y, stripW, h);
      // Glowing conduit core (a bright 1-px line of "energy").
      ctx.fillStyle = GameRenderer.hexA('#ffffff', 0.25 + 0.3 * pulse);
      ctx.fillRect(x + w - stripW - 1, y, 1, h);
      ctx.restore();
    }
    if (isHazard) {
      // Pulsing hazard field over the whole piece.
      const pulse = 0.5 + 0.5 * Math.sin(t * 6 + seed);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const hg = ctx.createLinearGradient(0, y, 0, y + h);
      hg.addColorStop(0, GameRenderer.hexA(th.glow, 0.28 + 0.2 * pulse));
      hg.addColorStop(1, GameRenderer.hexA(th.glow, 0.05));
      ctx.fillStyle = hg;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
      // Energy spikes rising from the surface (pixel-stepped). When gravity is
      // flipped they point toward the bottom edge of the screen (visual down).
      const spikes = Math.max(2, Math.round(p.w / 1.6));
      const sh = h * (0.35 + 0.3 * pulse);
      ctx.fillStyle = GameRenderer.hexA(th.glow, 0.9);
      ctx.beginPath();
      for (let i = 0; i < spikes; i++) {
        const gx = x + (w * (i + 0.5)) / spikes;
        const gw = (w / spikes) * 0.42;
        const syv = y + h * (0.4 + GameRenderer.hash(seed + i) * 0.3);
        if (this.gravityFlip) {
          // Base at top edge (y), tip pointing down (toward screen bottom).
          ctx.moveTo(gx - gw, y);
          ctx.lineTo(gx, y + sh);
          ctx.lineTo(gx + gw, y);
        } else {
          ctx.moveTo(gx - gw, syv);
          ctx.lineTo(gx, y + h - sh);
          ctx.lineTo(gx + gw, syv);
        }
        ctx.closePath();
      }
      ctx.fill();
    }

    // Top rim (the landable surface) - bright, glowing, pixel-aligned.
    const rim = Math.max(2, Math.floor(zoom * 0.14));
    ctx.fillStyle = th.top;
    ctx.fillRect(x, y, w, rim);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.shadowColor = th.glow;
    ctx.shadowBlur = zoom * 0.4;
    ctx.fillStyle = GameRenderer.hexA(th.glow, kind === 'platform' ? 0.9 : 0.7);
    ctx.fillRect(x, y, w, Math.max(2, Math.floor(zoom * 0.07)));
    ctx.restore();
    // Soft top sheen just under the rim.
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(x, y + rim, w, Math.max(2, Math.floor(zoom * 0.12)));

    // Side bevels for a beveled, non-boxy silhouette.
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(x, y, Math.max(2, Math.floor(zoom * 0.1)), h);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x + w - Math.max(2, Math.floor(zoom * 0.1)), y, Math.max(2, Math.floor(zoom * 0.1)), h);

    // Floating island: tapered base that narrows into the void below. When
    // gravity is flipped the "below" is the top edge of the screen, so the taper
    // points up.
    if (isPlatform) {
      const taper = Math.min(h * 0.85, 5 * zoom);
      ctx.fillStyle = th.faceD;
      ctx.beginPath();
      if (this.gravityFlip) {
        // Taper from the top edge (y) pointing up (toward screen top).
        ctx.moveTo(x + Math.max(2, zoom * 0.1), y);
        ctx.lineTo(x + w - Math.max(2, zoom * 0.1), y);
        ctx.lineTo(x + w * 0.68, y - taper);
        ctx.lineTo(x + w * 0.32, y - taper);
      } else {
        ctx.moveTo(x + Math.max(2, zoom * 0.1), y + h);
        ctx.lineTo(x + w - Math.max(2, zoom * 0.1), y + h);
        ctx.lineTo(x + w * 0.68, y + h + taper);
        ctx.lineTo(x + w * 0.32, y + h + taper);
      }
      ctx.closePath();
      ctx.fill();
      // Dangling energy motes under the island (toward visual down).
      const moteBase = this.gravityFlip ? y - taper : y + h + taper;
      const moteDir = this.gravityFlip ? -1 : 1;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        const mx = x + w * (0.25 + 0.5 * GameRenderer.hash(seed + i * 3));
        const my = moteBase + moteDir * taper * (0.4 + GameRenderer.hash(seed + i * 3 + 9) * 0.6) + Math.sin(t * 1.5 + i) * zoom * 0.06;
        const mr = Math.max(1, zoom * 0.05);
        ctx.fillStyle = GameRenderer.hexA(th.glow, 0.5);
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawCheckpoints(level: LevelManager, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    const cps = level.checkpoints;
    if (!cps || cps.length === 0) return;
    // cpIndex = one past the furthest reached checkpoint. Reached = i < cpIndex;
    // the furthest reached beacon (i === cpIndex - 1) gets the "next" highlight.
    const activeIndex = Math.max(0, level.cpIndex - 1);
    for (let i = 0; i < cps.length; i++) {
      const cp = cps[i];
      // Cull off-screen beacons (cheap; the camera already limits the view).
      const px = sx(cp.x);
      if (px < -40 || px > this.w + 40) continue;
      const baseY = sy(cp.y);
      const topY = sy(cp.y + 7);
      const reached = i < level.cpIndex;
      const isNext = i === activeIndex;
      // Pole + beacon head. Reached = solid green, next = pulsing cyan, future = dim.
      const col = reached ? 'rgba(120,255,180,0.95)' : isNext ? 'rgba(120,220,255,0.95)' : 'rgba(120,180,200,0.35)';
      const glow = isNext ? 18 + 8 * Math.sin(performance.now() / 250) : reached ? 10 : 0;
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.shadowColor = col;
      ctx.shadowBlur = glow;
      ctx.beginPath();
      ctx.moveTo(px, baseY);
      ctx.lineTo(px, topY);
      ctx.stroke();
      // Beacon head (diamond).
      ctx.fillStyle = col;
      const r = zoom * 0.32;
      ctx.beginPath();
      ctx.moveTo(px, topY - r);
      ctx.lineTo(px + r * 0.8, topY);
      ctx.lineTo(px, topY + r);
      ctx.lineTo(px - r * 0.8, topY);
      ctx.closePath();
      ctx.fill();
      // Number label so the player can see progress (e.g. 12/25).
      if (reached || isNext) {
        ctx.fillStyle = reached ? '#bfffe0' : '#cfeeff';
        ctx.font = `bold ${Math.max(8, zoom * 0.32)}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(String(i + 1), px, topY - r - zoom * 0.15);
      }
      ctx.restore();
    }
  }

  private drawPortals(level: LevelManager, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const portals = level.data.portals;
    if (!portals || portals.length === 0) return;
    const ctx = this.ctx;
    const t = performance.now() / 500;
    for (let i = 0; i < portals.length; i++) {
      const p = portals[i];
      const px = sx(p.x);
      if (px < -60 || px > this.w + 60) continue; // cull off-screen
      const y = sy(p.y + p.h);
      const wpx = p.w * zoom;
      const hpx = p.h * zoom;
      const reached = i < level.cpIndex;
      const isNext = i === Math.max(0, level.cpIndex - 1);
      // Portals use a warm magenta/energy palette so they read as distinct from
      // the teal checkpoint beacons and the green GOAL gate.
      const core = reached ? 'rgba(255,150,230,0.95)' : isNext ? 'rgba(255,90,200,0.95)' : 'rgba(200,90,170,0.55)';
      ctx.save();
      // Swirling energy field filling the gate.
      const g = ctx.createLinearGradient(px, y, px, y + hpx);
      g.addColorStop(0, 'rgba(255,120,210,0.30)');
      g.addColorStop(0.5, 'rgba(255,60,170,0.14)');
      g.addColorStop(1, 'rgba(255,120,210,0.30)');
      ctx.fillStyle = g;
      ctx.fillRect(px, y, wpx, hpx);
      // Flowing horizontal energy bands.
      ctx.globalCompositeOperation = 'lighter';
      const bands = 3;
      for (let b = 0; b < bands; b++) {
        const ph = (t * 0.55 + b / bands) % 1;
        const byy = y + hpx - ph * hpx;
        const bh = hpx * 0.16;
        const bg = ctx.createLinearGradient(px, byy, px, byy + bh);
        bg.addColorStop(0, 'rgba(255,255,255,0)');
        bg.addColorStop(0.5, 'rgba(255,190,235,0.5)');
        bg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = bg;
        ctx.fillRect(px, byy, wpx, bh);
      }
      ctx.globalCompositeOperation = 'source-over';
      // Glowing frame.
      ctx.strokeStyle = core;
      ctx.lineWidth = 3;
      ctx.shadowColor = core;
      ctx.shadowBlur = isNext ? 18 + 8 * Math.sin(t * 1.4) : reached ? 8 : 0;
      ctx.strokeRect(px, y, wpx, hpx);
      // Label.
      ctx.fillStyle = reached ? '#ffe3f4' : '#ffd9ef';
      ctx.font = `bold ${Math.max(9, zoom * 0.42)}px ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(reached ? 'PORTAL ' + (i + 1) : 'PORTAL', px + wpx / 2, y - zoom * 0.25);
      ctx.restore();
    }
  }

  private drawFinish(finish: { x: number; y: number; w: number; h: number }, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    // The finish gate (and its "GOAL" label) is counter-flipped when gravity is
    // flipped so it stays upright/readable, matching the upright player.
    const inner = () => this.doDrawFinish(finish, sx, sy, zoom);
    if (this.gravityFlip) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(0, this.h);
      ctx.scale(1, -1);
      inner();
      ctx.restore();
    } else {
      inner();
    }
  }

  private doDrawFinish(finish: { x: number; y: number; w: number; h: number }, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    const x = sx(finish.x);
    const y = sy(finish.y + finish.h);
    const wpx = finish.w * zoom;
    const hpx = finish.h * zoom;
    const t = performance.now() / 500;
    ctx.save();
    // Portal field filling the gate.
    const pg = ctx.createLinearGradient(x, y, x, y + hpx);
    pg.addColorStop(0, 'rgba(120,255,220,0.34)');
    pg.addColorStop(0.5, 'rgba(90,220,255,0.16)');
    pg.addColorStop(1, 'rgba(120,255,220,0.34)');
    ctx.fillStyle = pg;
    ctx.fillRect(x, y, wpx, hpx);
    // Energy beams flowing up through the portal.
    ctx.globalCompositeOperation = 'lighter';
    const beams = 3;
    for (let i = 0; i < beams; i++) {
      const ph = (t * 0.6 + i / beams) % 1;
      const byy = y + hpx - ph * hpx;
      const bh = hpx * 0.18;
      const bg = ctx.createLinearGradient(0, byy, 0, byy + bh);
      bg.addColorStop(0, 'rgba(255,255,255,0)');
      bg.addColorStop(0.5, 'rgba(190,255,240,0.5)');
      bg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = bg;
      ctx.fillRect(x, byy, wpx, bh);
    }
    // Rising motes.
    for (let i = 0; i < 5; i++) {
      const ph = (t * 0.5 + i * 0.2) % 1;
      const mx = x + wpx * (0.2 + 0.6 * ((i * 37) % 10) / 10);
      const my = y + hpx - ph * hpx;
      ctx.fillStyle = 'rgba(220,255,245,0.7)';
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(1, zoom * 0.06), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    // Glowing frame.
    ctx.strokeStyle = '#7fffd0';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#7fffd0';
    ctx.shadowBlur = 16 + Math.sin(t) * 6;
    ctx.strokeRect(x, y, wpx, hpx);
    ctx.fillStyle = '#eafff5';
    ctx.font = `bold ${Math.max(10, zoom * 0.5)}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('GOAL', x + wpx / 2, y - zoom * 0.3);
    ctx.restore();
  }

  // ---------------- Player: pixel-art character ----------------
  private static readonly PAL = {
    skin: '#9ff7ec',
    visor: '#0a1420',
    visorGlow: '#7fffd0',
    suit: '#2b3b63',
    suitL: '#4a63a0',
    suitD: '#1a2440',
    suitEdge: '#0a1122',
    skinEdge: '#053b34',
    accent: '#37e0c8',
    accentB: '#7fffd0',
    boot: '#131b30',
    bootEdge: '#050a14',
  };

  private px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string, edge?: string): void {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = Math.max(1, Math.min(w, h) * 0.14);
      ctx.strokeRect(x + ctx.lineWidth / 2, y + ctx.lineWidth / 2, w - ctx.lineWidth, h - ctx.lineWidth);
    }
  }

  // ---------------- Parkour arena theming ----------------
  private static readonly THEME: Record<string, { top: string; face: string; faceD: string; glow: string; line: string }> = {
    ground: { top: '#2c3c66', face: '#22304f', faceD: '#141f38', glow: '#66a3ff', line: 'rgba(120,170,255,0.12)' },
    platform: { top: '#1d3b44', face: '#152a33', faceD: '#0c1920', glow: '#37e0c8', line: 'rgba(80,220,200,0.12)' },
    wall: { top: '#352151', face: '#2a1b40', faceD: '#180f28', glow: '#b06bff', line: 'rgba(180,120,255,0.14)' },
    hazard: { top: '#5a1622', face: '#3a0f18', faceD: '#1c070d', glow: '#ff5577', line: 'rgba(255,90,120,0.16)' },
    block: { top: '#2c3a5c', face: '#22304c', faceD: '#131d31', glow: '#8aa8e0', line: 'rgba(150,180,240,0.12)' },
  };

  private static hash(n: number): number {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  // Multiply a #rrggbb colour by a factor (clamped 0..255). Used to derive the
  // 3 face bands / crack / seam tones from a theme's base face colour.
  private static shadeHex(hex: string, f: number): string {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m) return hex;
    const v = parseInt(m[1], 16);
    const r = Math.max(0, Math.min(255, Math.round(((v >> 16) & 255) * f)));
    const g = Math.max(0, Math.min(255, Math.round(((v >> 8) & 255) * f)));
    const b = Math.max(0, Math.min(255, Math.round((v & 255) * f)));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  }

  private static hexA(hex: string, a: number): string {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m) return hex;
    const v = parseInt(m[1], 16);
    return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${a})`;
  }

  // ---------------- 16x16 pixel-art tile textures ----------------
  // The world is rendered on a fixed pixel grid: one world unit = 16 pixels, so a
  // 1-unit-tall wall is exactly 16px and the character's limbs snap to the same
  // grid. Each platform kind gets a hand-designed 16x16 tile (seeded noise for a
  // "cracked tech" look) that is cached once and tiled across the face.
  private tileCacheFor(theme: LevelTheme, kind: string): CanvasPattern {
    const key = theme.id + ':' + kind;
    let pat = this.tileCache.get(key);

    if (pat) return pat;
    const pal = (theme as unknown as Record<string, PlatformPalette>)[kind] ?? theme.block;
    // Derive a full 8-tone tile palette from the theme's per-kind colours:
    // 3 face bands (lit->dark), a dark crack, an edge/seam, a bright rim, and
    // the neon accent. This keeps the pixel-art structure identical across
    // regions while the colours change per theme.
    const base = pal.face;
    const base2 = GameRenderer.shadeHex(pal.face, 0.82);
    const base3 = GameRenderer.shadeHex(pal.face, 0.6);
    const crack = GameRenderer.shadeHex(pal.face, 0.4);
    const edge = GameRenderer.shadeHex(pal.top, 0.85);
    const seam = GameRenderer.shadeHex(pal.face, 0.72);
    const edgeHi = pal.top;
    const accent = pal.glow;
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const g = c.getContext('2d')!;
    g.imageSmoothingEnabled = false;
    const P = (px: number, py: number, color: string) => {
      g.fillStyle = color;
      g.fillRect(px, py, 1, 1);
    };
    // Base fill: 3 tones in horizontal bands (lit top -> darker base) for depth.
    for (let y = 0; y < 16; y++) {
      const band = y < 4 ? base : y < 10 ? base2 : base3;
      g.fillStyle = band;
      g.fillRect(0, y, 16, 1);
      // Seeded dither so the base reads as textured, not a flat gradient.
      for (let x = 0; x < 16; x++) {
        if (GameRenderer.hash(y * 16 + x + (kind === 'wall' ? 55 : 0)) > 0.62) {
          g.fillStyle = base3;
          g.fillRect(x, y, 1, 1);
        }
      }
    }
    // Cracked-tech veins (a few jagged dark lines) - the "cooler" texture.
    const veins = kind === 'hazard' ? 3 : 2;
    for (let v = 0; v < veins; v++) {
      let vx = Math.floor(2 + GameRenderer.hash(v * 3.1 + 11) * 12);
      let vy = 0;
      while (vy < 16) {
        P(vx, vy, crack);
        vy++;
        const r = GameRenderer.hash(vx * 1.3 + vy * 2.7 + v);
        if (r > 0.7) vx += r > 0.85 ? 1 : -1;
        else if (r > 0.5) vx += r > 0.6 ? 0 : (r > 0.55 ? 1 : -1);
        vx = Math.max(0, Math.min(15, vx));
      }
    }
    // Vertical seams (tech panel joints) every ~4px.
    for (const sxp of [4, 9]) {
      for (let y = 1; y < 15; y++) if (GameRenderer.hash(sxp * 7 + y) > 0.45) P(sxp, y, seam);
    }
    // Top bevel highlight row (the lit, landable surface).
    for (let x = 0; x < 16; x++) {
      P(x, 0, edgeHi);
      if (GameRenderer.hash(x * 1.7) > 0.5) P(x, 1, edge);
    }
    // Left/right edge shading for a beveled, non-boxy silhouette.
    for (let y = 1; y < 15; y++) {
      P(0, y, edge);
      P(15, y, base3);
    }
    // Bottom shadow row.
    for (let x = 0; x < 16; x++) P(x, 15, crack);
    // A couple of accent pixels (energy nodes) for life.
    for (let n = 0; n < 4; n++) {
      const ax = Math.floor(GameRenderer.hash(n * 5.3 + 2) * 14) + 1;
      const ay = Math.floor(GameRenderer.hash(n * 9.1 + 7) * 13) + 2;
      P(ax, ay, accent);
    }
    const pattern = this.ctx.createPattern(c, 'repeat')!;
    this.tileCache.set(key, pattern);
    return pattern;
  }

  private doDrawPlayer(player: PlayerRender, alpha: number, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    const r = this.lerpBody(player.prevBody, player.body, alpha);
    const bx = sx(r.x);
    const by = sy(r.y + r.h);
    const bw = r.w * zoom;
    const bh = r.h * zoom;
    const t = player.time;
    const facing = player.facing;
    const v = { x: player.velX, y: player.velY };
    const P = GameRenderer.PAL;

    const dashing = player.state === PlayerState.Dashing;
    const jetpacking = player.state === PlayerState.Jetpacking;
    const sliding = player.state === PlayerState.Sliding;
    const wall = player.state === PlayerState.WallRunning || player.state === PlayerState.WallJumping;
    const airborne = player.state === PlayerState.Jumping || player.state === PlayerState.Falling;

    let accent = P.accent;
    let glow = P.accent;
    switch (player.state) {
      case PlayerState.Dashing: accent = '#c884ff'; glow = '#c884ff'; break;
      case PlayerState.WallRunning:
      case PlayerState.WallJumping: accent = '#8a5bff'; glow = '#a070ff'; break;
      case PlayerState.Sliding: accent = '#5fd0e0'; glow = '#5fd0e0'; break;
      case PlayerState.Jumping:
      case PlayerState.Falling: accent = '#7fffd0'; glow = '#7fe9ff'; break;
      default: break;
    }

    if (player.dead) {
      ctx.save();
      ctx.globalAlpha = 0.45;
      this.px(ctx, bx + bw * 0.15, by + bh * 0.5, bw * 0.7, bh * 0.32, '#666', '#000');
      ctx.restore();
      return;
    }

    if (!airborne && !dashing) {
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.ellipse(bx + bw / 2, by + bh * 0.02, bw * 0.45, Math.max(2, bw * 0.14), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Jetpack flame (rendered behind the body, at the feet).
    if (jetpacking) {
      const fcx = bx + bw / 2;
      const flicker = 0.85 + 0.15 * Math.sin(t * 30 + (v.x * 0.3));
      const flameH = bh * (0.8 + 0.35 * Math.abs(v.y) / 60) * flicker;
      const flameW = bw * 0.42 * flicker;
      ctx.save();
      // Outer glow
      const g1 = ctx.createRadialGradient(fcx, by, 0, fcx, by, flameW * 1.4);
      g1.addColorStop(0, 'rgba(127,255,208,0.75)');
      g1.addColorStop(0.4, 'rgba(255,170,60,0.45)');
      g1.addColorStop(1, 'rgba(255,90,30,0)');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.ellipse(fcx, by + flameH * 0.35, flameW * 1.4, flameH, 0, 0, Math.PI * 2);
      ctx.fill();
      // Inner core
      const g2 = ctx.createRadialGradient(fcx, by + flameH * 0.2, 0, fcx, by + flameH * 0.3, flameH * 0.7);
      g2.addColorStop(0, 'rgba(255,255,255,0.95)');
      g2.addColorStop(0.45, 'rgba(255,230,140,0.85)');
      g2.addColorStop(1, 'rgba(255,120,40,0.25)');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.ellipse(fcx, by + flameH * 0.3, flameW * 0.7, flameH * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    let stretch = 1;
    let lean = 0;
    let legPhase = 0;
    let tuck = 0;
    let crouch = 0;
    let run = 0;

    if (dashing) { stretch = 1.5; lean = 0.5; }
    else if (sliding) { crouch = 1; stretch = 0.72; }
    else if (wall) { lean = 0.12; legPhase = t * 22; }
    else if (player.state === PlayerState.Running) {
      const sp = Math.min(1, Math.abs(v.x) / 9);
      run = sp;
      legPhase = t * (12 + 14 * sp);
      lean = Math.max(-0.28, Math.min(0.28, v.x * 0.02));
      stretch = 1 + Math.abs(Math.sin(legPhase)) * 0.05;
    } else if (airborne) {
      if (player.state === PlayerState.Jumping) { stretch = 1.14; tuck = 0.5; lean = Math.max(-0.2, Math.min(0.2, v.x * 0.02)); }
      else { stretch = 1.02; tuck = -0.3; lean = Math.max(-0.22, Math.min(0.22, v.x * 0.02)); }
    } else { stretch = 1 + Math.sin(t * 3) * 0.015; }

    const pw = bw * (sliding ? 1.16 : 1);
    const ph = bh * (sliding ? 0.55 : 1) * stretch;
    const px0 = bx + bw / 2 - pw / 2;
    const py0 = by - ph;

    if (dashing) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = glow;
      for (let i = 0; i < 3; i++) {
        const ly = py0 + ph * (0.3 + i * 0.2);
        const len = pw * (1.3 + i * 0.3);
        ctx.fillRect(facing >= 0 ? px0 - len : px0 + pw, ly - ph * 0.03, len, ph * 0.06);
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(px0 + pw / 2, py0 + ph / 2);
    ctx.rotate(lean * (facing >= 0 ? 1 : -1));
    ctx.scale(facing >= 0 ? 1 : -1, 1);
    ctx.translate(-pw / 2, -ph / 2);
    ctx.imageSmoothingEnabled = false;

    const legTopY = ph * 0.52;
    const legH = ph * 0.48;
    if (tuck > 0) {
      this.px(ctx, pw * 0.12, ph * 0.42, pw * 0.3, ph * 0.3, P.suitD, P.suitEdge);
      this.px(ctx, pw * 0.58, ph * 0.42, pw * 0.3, ph * 0.3, P.suitD, P.suitEdge);
      this.px(ctx, pw * 0.1, ph * 0.66, pw * 0.34, ph * 0.16, P.boot, P.bootEdge);
      this.px(ctx, pw * 0.56, ph * 0.66, pw * 0.34, ph * 0.16, P.boot, P.bootEdge);
    } else if (tuck < 0) {
      this.px(ctx, pw * 0.08, legTopY, pw * 0.3, legH, P.suitD, P.suitEdge);
      this.px(ctx, pw * 0.6, legTopY, pw * 0.3, legH, P.suitD, P.suitEdge);
      this.px(ctx, pw * 0.04, ph * 0.82, pw * 0.36, ph * 0.18, P.boot, P.bootEdge);
      this.px(ctx, pw * 0.6, ph * 0.82, pw * 0.36, ph * 0.18, P.boot, P.bootEdge);
    } else if (crouch > 0) {
      this.px(ctx, pw * 0.14, ph * 0.6, pw * 0.34, ph * 0.3, P.suitD, P.suitEdge);
      this.px(ctx, pw * 0.52, ph * 0.66, pw * 0.4, ph * 0.28, P.suitD, P.suitEdge);
      this.px(ctx, pw * 0.12, ph * 0.8, pw * 0.36, ph * 0.2, P.boot, P.bootEdge);
      this.px(ctx, pw * 0.5, ph * 0.84, pw * 0.42, ph * 0.18, P.boot, P.bootEdge);
    } else {
      const sw = Math.sin(legPhase) * 0.18 * (run > 0 ? 1 : 0.3);
      const l1 = pw * (0.16 + sw * 0.3);
      const l2 = pw * (0.5 - sw * 0.3);
      const lift1 = Math.max(0, Math.sin(legPhase)) * ph * 0.12;
      const lift2 = Math.max(0, Math.sin(legPhase + Math.PI)) * ph * 0.12;
      this.px(ctx, l1, legTopY, pw * 0.28, legH - lift1, P.suitD, P.suitEdge);
      this.px(ctx, l2, legTopY, pw * 0.28, legH - lift2, P.suitD, P.suitEdge);
      this.px(ctx, l1 - pw * 0.02, legTopY + legH - lift1 - ph * 0.16, pw * 0.32, ph * 0.16, P.boot, P.bootEdge);
      this.px(ctx, l2 - pw * 0.02, legTopY + legH - lift2 - ph * 0.16, pw * 0.32, ph * 0.16, P.boot, P.bootEdge);
    }

    const torsoTopY = ph * (sliding ? 0.16 : 0.26);
    const torsoH = ph * (sliding ? 0.46 : 0.34);
    this.px(ctx, pw * 0.14, torsoTopY, pw * 0.72, torsoH, P.suit, P.suitEdge);
    this.px(ctx, pw * 0.2, torsoTopY + torsoH * 0.18, pw * 0.6, ph * 0.06, accent);
    const corePulse = 0.75 + 0.25 * Math.sin(t * 6);
    this.px(ctx, pw * 0.42, torsoTopY + torsoH * 0.55, pw * 0.18, ph * 0.12 * corePulse, P.accentB);

    const armY = torsoTopY + ph * 0.02;
    const armLen = ph * (sliding ? 0.3 : 0.28);
    const aswing = Math.sin(legPhase + Math.PI) * 0.1 * run;
    this.px(ctx, pw * (0.02 + aswing), armY, pw * 0.14, armLen, P.suitD, P.suitEdge);
    this.px(ctx, pw * (0.84 - aswing), armY, pw * 0.14, armLen, P.suitD, P.suitEdge);

    const headW = pw * (sliding ? 0.6 : 0.5);
    const headH = ph * (sliding ? 0.2 : 0.26);
    const headX = pw / 2 - headW / 2;
    this.px(ctx, headX, 0, headW, headH, P.skin, P.skinEdge);
    this.px(ctx, headX, 0, headW, headH * 0.18, P.suitL);
    const visorX = headX + headW * 0.32;
    const visorW = headW * 0.6;
    const visorY = headH * 0.3;
    this.px(ctx, visorX, visorY, visorW, headH * 0.34, P.visor);
    this.px(ctx, visorX + visorW * 0.15, visorY + headH * 0.1, visorW * 0.7, headH * 0.1, P.visorGlow);
    this.px(ctx, visorX + visorW * 0.6, visorY + headH * 0.05, visorW * 0.25, headH * 0.12, '#eaffff');

    ctx.restore();

    if (player.dashMax > 0) {
      const pipW = Math.max(3, bw * 0.14);
      const gap = pipW * 0.5;
      const totalW = player.dashMax * pipW + (player.dashMax - 1) * gap;
      const sx0 = bx + bw / 2 - totalW / 2;
      const sy0 = py0 - pipW * 1.4;
      for (let i = 0; i < player.dashMax; i++) {
        const cxp = sx0 + i * (pipW + gap);
        ctx.save();
        if (i < player.dashCharges) {
          ctx.fillStyle = glow;
          ctx.shadowColor = glow;
          ctx.shadowBlur = 6;
          ctx.fillRect(cxp, sy0, pipW, pipW * 0.6);
        } else {
          ctx.fillStyle = 'rgba(255,255,255,0.18)';
          ctx.fillRect(cxp, sy0, pipW, pipW * 0.6);
        }
        ctx.restore();
      }
    }
  }

  private drawDebug(player: PlayerRender, alpha: number, cam: Camera, sx: (x: number) => number, sy: (y: number) => number): void {
    // Counter-flip the debug overlay when gravity is flipped so the on-screen
    // text panel (fixed at the top-left corner) stays readable.
    if (this.gravityFlip) {
      const c = this.ctx;
      c.save();
      c.translate(0, this.h);
      c.scale(1, -1);
      this.doDrawDebug(player, alpha, cam, sx, sy);
      c.restore();
    } else {
      this.doDrawDebug(player, alpha, cam, sx, sy);
    }
  }

  private doDrawDebug(player: PlayerRender, alpha: number, cam: Camera, sx: (x: number) => number, sy: (y: number) => number): void {
    const ctx = this.ctx;
    const r = this.lerpBody(player.prevBody, player.body, alpha);
    const x = sx(r.x);
    const y = sy(r.y + r.h);
    const wpx = r.w * cam.zoom;
    const hpx = r.h * cam.zoom;

    ctx.save();
    ctx.strokeStyle = '#ff5577';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, wpx, hpx);
    const v = player.body.vel;
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + wpx / 2, y + hpx / 2);
    ctx.lineTo(x + wpx / 2 + v.x * cam.zoom * 0.05, y + hpx / 2 - v.y * cam.zoom * 0.05);
    ctx.stroke();

    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(8, 8, 220, 84);
    ctx.fillStyle = '#fff';
    ctx.font = '12px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`STATE: ${STATE_LABEL[player.state]}`, 16, 26);
    ctx.fillText(`VEL: ${v.x.toFixed(2)}, ${v.y.toFixed(2)}`, 16, 44);
    ctx.fillText(`SPEED: ${player.body.speed().toFixed(2)} u/s`, 16, 62);
    ctx.fillText(`DASH: ${player.dashCharges}/${player.dashMax}`, 16, 80);
    ctx.restore();
  }
}

