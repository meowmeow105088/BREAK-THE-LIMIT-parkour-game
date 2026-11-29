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

export interface PlayerRender {
  body: PhysicsBody;
  prevBody: PhysicsBody;
  state: PlayerState;
  facing: number;
  dashCharges: number;
  dashMax: number;
  dead: boolean;
  trail: { x: number; y: number; life: number }[];
}

export interface RenderOptions {
  showDebug?: boolean;
}

export class GameRenderer {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;

  constructor(private canvas: HTMLCanvasElement, private opts: RenderOptions = {}) {
    this.ctx = canvas.getContext('2d')!;
  }

  resize(w: number, h: number, dpr: number): void {
    this.w = w;
    this.h = h;
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

    const sx = (wx: number) => cam.worldToScreenX(wx, w);
    const sy = (wy: number) => cam.worldToScreenY(wy, h);

    for (const p of level.collision.getPlatforms()) this.drawPlatform(p, sx, sy, cam.zoom);
    this.drawMarker(level.checkpoint, sx, sy, cam.zoom);
    this.drawFinish(level.finish, sx, sy, cam.zoom);

    for (const c of level.collectibles) {
      if (c.collected) continue;
      const px = sx(c.x);
      const py = sy(c.y);
      const pulse = 0.75 + 0.25 * Math.sin(performance.now() / 220);
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#ffd84d';
      ctx.shadowColor = '#ffd84d';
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
      ctx.globalAlpha = Math.max(0, t.life) * 0.5;
      ctx.fillStyle = '#7fe9ff';
      const r = 0.25 * cam.zoom * t.life;
      ctx.beginPath();
      ctx.arc(sx(t.x), sy(t.y), r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    this.drawPlayer(player, alpha, sx, sy, cam.zoom);

    if (this.opts.showDebug) this.drawDebug(player, alpha, cam, sx, sy);
  }

  private drawPlatform(p: Platform, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    const x = sx(p.x);
    const y = sy(p.y + p.h);
    const wpx = p.w * zoom;
    const hpx = p.h * zoom;

    let fill = '#2a3350';
    let edge = '#5b6b95';
    switch (p.kind) {
      case 'ground':
        fill = '#222c48';
        edge = '#48568a';
        break;
      case 'wall':
        fill = '#2c2140';
        edge = '#8a5bd0';
        break;
      case 'platform':
        fill = '#27364a';
        edge = '#5fd0e0';
        break;
      case 'block':
        fill = '#33405e';
        edge = '#88a0d0';
        break;
      case 'hazard':
        fill = '#5a1a2a';
        edge = '#ff5577';
        break;
    }

    ctx.fillStyle = fill;
    ctx.fillRect(x, y, wpx, hpx);
    ctx.fillStyle = edge;
    ctx.fillRect(x, y, wpx, Math.max(1.5, zoom * 0.08));
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = p.x; gx < p.x + p.w; gx += 2) {
      const gxpx = sx(gx);
      ctx.moveTo(gxpx, y);
      ctx.lineTo(gxpx, y + hpx);
    }
    ctx.stroke();
  }

  private drawMarker(checkpoint: { x: number; y: number }, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    const px = sx(checkpoint.x);
    const baseY = sy(checkpoint.y);
    const topY = sy(checkpoint.y + 6);
    ctx.save();
    ctx.strokeStyle = 'rgba(120,255,180,0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, baseY);
    ctx.lineTo(px, topY);
    ctx.stroke();
    ctx.fillStyle = 'rgba(120,255,180,0.9)';
    ctx.fillRect(px - zoom * 0.4, topY, zoom * 0.8, zoom * 0.4);
    ctx.fillStyle = '#bfffe0';
    ctx.font = `bold ${Math.max(9, zoom * 0.4)}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('CP', px, topY - zoom * 0.2);
    ctx.restore();
  }

  private drawFinish(finish: { x: number; y: number; w: number; h: number }, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    const x = sx(finish.x);
    const y = sy(finish.y + finish.h);
    const wpx = finish.w * zoom;
    const hpx = finish.h * zoom;
    const t = performance.now() / 500;
    ctx.save();
    ctx.fillStyle = 'rgba(120,255,220,0.25)';
    ctx.fillRect(x, y, wpx, hpx);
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

  private drawPlayer(player: PlayerRender, alpha: number, sx: (x: number) => number, sy: (y: number) => number, zoom: number): void {
    const ctx = this.ctx;
    const r = this.lerpBody(player.prevBody, player.body, alpha);
    const x = sx(r.x);
    const y = sy(r.y + r.h);
    const wpx = r.w * zoom;
    const hpx = r.h * zoom;

    if (player.dead) {
      ctx.save();
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = '#666';
      ctx.fillRect(x, y, wpx, hpx);
      ctx.restore();
      return;
    }

    const dashing = player.state === PlayerState.Dashing;
    let bodyColor = '#37e0c8';
    let glow = '#37e0c8';
    switch (player.state) {
      case PlayerState.Dashing:
        bodyColor = '#c884ff';
        glow = '#c884ff';
        break;
      case PlayerState.WallRunning:
      case PlayerState.WallJumping:
        bodyColor = '#8a5bff';
        glow = '#a070ff';
        break;
      case PlayerState.Sliding:
        bodyColor = '#5fd0e0';
        glow = '#5fd0e0';
        break;
      case PlayerState.Jumping:
      case PlayerState.Falling:
        bodyColor = '#37e0c8';
        glow = '#7fe9ff';
        break;
      default:
        break;
    }

    ctx.save();
    ctx.shadowColor = glow;
    ctx.shadowBlur = dashing ? 24 : 12;
    ctx.fillStyle = bodyColor;
    ctx.fillRect(x, y, wpx, hpx);

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#0b0e1a';
    const visorW = wpx * 0.5;
    const vx = player.facing >= 0 ? x + wpx * 0.45 : x + wpx * 0.05;
    ctx.fillRect(vx, y + hpx * 0.2, visorW, hpx * 0.22);
    ctx.fillStyle = '#eaffff';
    ctx.fillRect(player.facing >= 0 ? vx + visorW - 3 : vx, y + hpx * 0.22, 3, hpx * 0.14);
    ctx.restore();
  }

  private drawDebug(player: PlayerRender, alpha: number, cam: Camera, sx: (x: number) => number, sy: (y: number) => number): void {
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

