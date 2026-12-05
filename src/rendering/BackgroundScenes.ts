// BREAK THE LIMIT - per-region BACKGROUND SCENES.
//
// Before this module the background was a plain sky gradient plus a field of
// uniform drifting dots, so every region read as "the same scene in different
// colours". This gives each of the eight regions its own PROCEDURAL scene: a
// distinct parallax silhouette (rooftops / furnace / floating isles / kelp /
// pillars / shards / void), a signature celestial feature (moon / sun / clouds /
// god-rays / gravity rings / event horizon), and its own particle motion
// (fireflies / rain / rising embers / bubbles / orbs / sparks / streaks).
//
// The renderer below is pure Canvas-2D so it runs identically on the 2D-canvas
// fallback path (headless Chrome has no WebGL) and can be embedded into the
// WebGL path via a canvas texture. Everything is deterministic (seeded) so a
// given region always looks the same, and cheap enough to run at 60fps.

import { LevelTheme } from '../levels/LevelTheme';

// ---------------------------------------------------------------- helpers
function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
function rgba(hex: string, a: number): string {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex);
  if (!m) return hex;
  const v = parseInt(m[1], 16);
  return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${a})`;
}
function mix(hexA: string, hexB: string, t: number): string {
  const a = parseInt(hexA.replace('#', ''), 16);
  const b = parseInt(hexB.replace('#', ''), 16);
  const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
  const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
  const bl = Math.round(lerp(a & 255, b & 255, t));
  return '#' + ((r << 16) | (g << 8) | bl).toString(16).padStart(6, '0');
}
function wrap(v: number, min: number, max: number): number {
  const span = max - min;
  return ((v - min) % span + span) % span + min;
}

// A repeating "skyline" of blocks. `fn(x)` returns the block top for a given
// integer x; the drawn top is baseY - fn(x)*scale. Tiled across [0, W).
interface Skyline {
  count: number;
  baseY: number;
  scale: number;
  fill: string;
  glow: string;
  fn: (x: number) => number;
}
function skyline(ctx: CanvasRenderingContext2D, W: number, H: number, off: number, s: Skyline): void {
  const step = W / s.count;
  const x0 = Math.floor(off / step);
  const x1 = Math.ceil(off / step + s.count);
  ctx.fillStyle = s.fill;
  for (let k = x0 - 1; k <= x1; k++) {
    const t = s.fn(Math.abs(k));
    const sx = k * step - off;
    const top = s.baseY - t * s.scale;
    ctx.fillRect(sx, top, step + 1, s.baseY - top + (H - s.baseY));
  }
  if (s.glow) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rgba(s.glow, 0.5);
    for (let k = x0 - 1; k <= x1; k++) {
      const t = s.fn(Math.abs(k));
      const sx = k * step - off;
      const top = s.baseY - t * s.scale;
      ctx.fillRect(sx, top, step + 1, Math.max(1, s.scale * 0.03));
    }
    ctx.globalCompositeOperation = 'source-over';
  }
}

// ---------------------------------------------------------------- scene config
interface SceneDef {
  kind: string;
  particle: string; // particle motion key
  sky: [string, string, string]; // top / mid / bottom
  draw: (ctx: CanvasRenderingContext2D, W: number, H: number, off: number, t: number, th: LevelTheme) => void;
}

const DEFS: Record<string, SceneDef> = {
  'training-grounds': {
    kind: 'stars', particle: 'fireflies', sky: ['#0b0e1a', '#10142a', '#1a1030'],
    draw(ctx, W, H, off, t, th) {
      // Twinkling stars (two parallax depths).
      ctx.globalCompositeOperation = 'lighter';
      for (let layer = 0; layer < 2; layer++) {
        const n = layer === 0 ? 60 : 40;
        for (let i = 0; i < n; i++) {
          const h1 = hash(i * 7.1 + layer * 99);
          const h2 = hash(i * 3.7 + layer * 17);
          const px = wrap(h1 * W - off * (layer === 0 ? 0.02 : 0.04), 0, W);
          const py = h2 * H * 0.8;
          const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.6 + h1) + i));
          const r = layer === 0 ? 0.6 : 1.1;
          ctx.fillStyle = rgba(th.particles[i % 3], 0.25 + 0.5 * tw * (layer === 0 ? 0.5 : 1));
          ctx.fillRect(px, py, r, r);
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      // Distant teal city skyline (parallax).
      skyline(ctx, W, H, off * 0.03, { count: 40, baseY: H * 0.72, scale: H * 0.22, fill: '#0a1420', glow: th.platform.glow, fn: (x) => 0.25 + hash(x * 1.3) * 0.75 });
      skyline(ctx, W, H, off * 0.06, { count: 26, baseY: H * 0.86, scale: H * 0.3, fill: '#0e1c2c', glow: th.ground.glow, fn: (x) => 0.2 + hash(x * 2.1 + 40) * 0.8 });
    },
  },
  'neon-city': {
    kind: 'city', particle: 'rain', sky: ['#05010f', '#160b2e', '#3a0f3f'],
    draw(ctx, W, H, off, t, th) {
      // Glowing magenta/cyan moon.
      const mx = W * 0.78, my = H * 0.22, mr = H * 0.14;
      const mg = ctx.createRadialGradient(mx, my, mr * 0.2, mx, my, mr * 2.6);
      mg.addColorStop(0, rgba(th.particles[1], 0.5));
      mg.addColorStop(0.4, rgba(th.particles[0], 0.22));
      mg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = mg;
      ctx.fillRect(mx - mr * 2.6, my - mr * 2.6, mr * 5.2, mr * 5.2);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#1a0f30';
      ctx.beginPath(); ctx.arc(mx, my, mr, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba(th.particles[0], 0.8); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(mx, my, mr, 0, 7); ctx.stroke();
      // Three parallax layers of neon buildings, far (dim) to near (bright).
      const layers: [number, number, number, number, string, string][] = [
        [50, 0.02, 0.16, 0.55, mix(th.sky.mid, '#000000', 0.4), th.wall.glow],
        [34, 0.05, 0.26, 0.68, mix(th.sky.mid, '#000000', 0.2), th.platform.glow],
        [22, 0.09, 0.34, 0.82, mix(th.sky.bottom, '#000000', 0.1), th.wall.glow],
      ];
      for (const [count, pf, scale, baseYf, fill, glow] of layers) {
        const baseY = H * baseYf;
        const step = W / count;
        const x0 = Math.floor((off * pf) / step);
        const x1 = Math.ceil((off * pf) / step + count);
        ctx.fillStyle = fill;
        for (let k = x0 - 1; k <= x1; k++) {
          const bh = (0.3 + hash(k * 1.7) * 0.7) * H * scale;
          const sx = k * step - off * pf;
          const top = baseY - bh;
          ctx.fillRect(sx, top, step + 1, baseY - top + (H - baseY));
        }
        // Lit windows (flickering) + rooftop neon strip.
        ctx.globalCompositeOperation = 'lighter';
        for (let k = x0 - 1; k <= x1; k++) {
          const bh = (0.3 + hash(k * 1.7) * 0.7) * H * scale;
          const sx = k * step - off * pf;
          const top = baseY - bh;
          const cols = Math.max(2, Math.floor(step / 6));
          const rows = Math.max(2, Math.floor(bh / 10));
          for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
              if (hash(k * 13.1 + c * 3.3 + r * 7.7) <= 0.62) continue;
              const fl = 0.5 + 0.5 * Math.sin(t * 2 + k + c + r * 2);
              ctx.fillStyle = rgba(hash(c + r + k) > 0.5 ? th.particles[1] : th.particles[0], 0.25 + 0.45 * fl);
              ctx.fillRect(sx + 2 + (c * (step - 4)) / cols, top + 3 + (r * (bh - 6)) / rows, 2, 3);
            }
          }
          ctx.fillStyle = rgba(k % 2 ? th.particles[0] : th.particles[1], 0.7);
          ctx.fillRect(sx, top, step + 1, Math.max(1, H * 0.006));
        }
        ctx.globalCompositeOperation = 'source-over';
      }
    },
  },
  ironworks: {
    kind: 'furnace', particle: 'embers', sky: ['#0a0503', '#1c0a04', '#3a1505'],
    draw(ctx, W, H, off, t, th) {
      // Molten glow rising from below.
      const g = ctx.createLinearGradient(0, H * 0.5, 0, H);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, rgba(th.particles[1], 0.28));
      ctx.fillStyle = g;
      ctx.fillRect(0, H * 0.5, W, H * 0.5);
      // Molten lava cracks (flickering, near the bottom).
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 7; i++) {
        const fx = hash(i * 3.3) * W;
        const fy = H * (0.82 + hash(i * 7.7) * 0.14);
        const fl = 0.5 + 0.5 * Math.sin(t * 1.5 + i);
        const r = H * (0.06 + hash(i * 1.9) * 0.05);
        const rg = ctx.createRadialGradient(fx, fy, 0, fx, fy, r);
        rg.addColorStop(0, rgba('#ffd240', 0.5 * fl));
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg;
        ctx.fillRect(fx - r, fy - r, r * 2, r * 2);
      }
      ctx.globalCompositeOperation = 'source-over';
      // Factory skyline + drifting smoke plumes.
      skyline(ctx, W, H, off * 0.05, { count: 24, baseY: H * 0.78, scale: H * 0.28, fill: '#160b05', glow: th.ground.glow, fn: (x) => 0.35 + hash(x * 1.9) * 0.65 });
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 5; i++) {
        const cx = hash(i * 5.1) * W;
        const baseY = H * (0.55 + hash(i * 2.3) * 0.2);
        for (let s = 0; s < 6; s++) {
          const ph = (t * 0.12 + s / 6) % 1;
          const px = cx + Math.sin(t * 0.3 + i + s) * 14 + ph * 30;
          const py = baseY - ph * H * 0.4;
          const rr = 6 + ph * 18;
          ctx.fillStyle = rgba('#8a5a3a', 0.05 + 0.1 * (1 - ph));
          ctx.beginPath(); ctx.arc(px, py, rr, 0, 7); ctx.fill();
        }
      }
      ctx.globalCompositeOperation = 'source-over';
    },
  },
  skyfall: {
    kind: 'clouds', particle: 'orbs', sky: ['#0a1a33', '#173a5c', '#2f6f8f'],
    draw(ctx, W, H, off, t, th) {
      // Soft sun high in the sky.
      const sxp = W * 0.24, syp = H * 0.2, sr = H * 0.16;
      const sg = ctx.createRadialGradient(sxp, syp, sr * 0.3, sxp, syp, sr * 3);
      sg.addColorStop(0, rgba('#fff6da', 0.85));
      sg.addColorStop(0.35, rgba(th.particles[2], 0.5));
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = sg;
      ctx.fillRect(sxp - sr * 3, syp - sr * 3, sr * 6, sr * 6);
      ctx.globalCompositeOperation = 'source-over';
      // Three parallax layers of soft clouds.
      for (let layer = 0; layer < 3; layer++) {
        const pf = 0.03 + layer * 0.05;
        const n = 7 - layer;
        const yBase = H * (0.25 + layer * 0.22);
        const alpha = 0.1 + layer * 0.06;
        for (let i = 0; i < n; i++) {
          const cw = W * (0.16 + hash(i * 3.1 + layer) * 0.14);
          const cxp = wrap(hash(i * 7.7 + layer) * W + t * (2 + layer) - off * pf, -cw, W + cw);
          const cyp = yBase + Math.sin(t * 0.2 + i) * 8;
          ctx.globalCompositeOperation = 'lighter';
          for (let p = 0; p < 5; p++) {
            const ox = (p - 2) * cw * 0.28;
            const orr = cw * (0.22 + hash(i + p) * 0.14);
            const cg = ctx.createRadialGradient(cxp + ox, cyp, 0, cxp + ox, cyp, orr);
            cg.addColorStop(0, rgba('#cfeaff', alpha + 0.08));
            cg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = cg;
            ctx.fillRect(cxp + ox - orr, cyp - orr, orr * 2, orr * 2);
          }
          ctx.globalCompositeOperation = 'source-over';
        }
      }
    },
  },
  'the-deep': {
    kind: 'abyss', particle: 'bubbles', sky: ['#02080c', '#04141c', '#0a2a33'],
    draw(ctx, W, H, off, t, th) {
      // Teal god-rays from the surface.
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 5; i++) {
        const bx = W * (0.15 + i * 0.17) + Math.sin(t * 0.15 + i) * 30;
        const bw = W * (0.05 + hash(i) * 0.06);
        const a = 0.05 + 0.04 * Math.sin(t * 0.5 + i);
        const grad = ctx.createLinearGradient(bx, 0, bx, H);
        grad.addColorStop(0, rgba(th.particles[0], a + 0.06));
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(bx - bw * 0.3, 0);
        ctx.lineTo(bx + bw * 0.3, 0);
        ctx.lineTo(bx + bw, H);
        ctx.lineTo(bx - bw, H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      // Kelp / rock silhouettes rising from the seabed (two depths).
      for (let layer = 0; layer < 2; layer++) {
        const baseY = H * (0.7 + layer * 0.16);
        const n = 6 - layer;
        ctx.fillStyle = layer === 0 ? '#03141a' : '#020d12';
        for (let i = 0; i < n; i++) {
          const bx = wrap(hash(i * 4.3 + layer) * W - off * (0.02 + layer * 0.03), -40, W + 40);
          const bh = H * (0.28 + hash(i * 2.9 + layer) * 0.3) * (layer === 0 ? 1 : 0.7);
          const sway = Math.sin(t * (0.4 + layer * 0.2) + i) * 8;
          ctx.beginPath();
          ctx.moveTo(bx - 14, baseY);
          ctx.quadraticCurveTo(bx + sway, baseY - bh * 0.6, bx + sway * 1.5, baseY - bh);
          ctx.quadraticCurveTo(bx + sway * 0.5, baseY - bh * 0.6, bx + 14, baseY);
          ctx.closePath();
          ctx.fill();
        }
        ctx.fillRect(0, baseY, W, H - baseY);
      }
      // Faint teal glow on the water surface.
      ctx.globalCompositeOperation = 'lighter';
      const sg = ctx.createLinearGradient(0, 0, 0, H * 0.3);
      sg.addColorStop(0, rgba(th.particles[0], 0.12));
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, W, H * 0.3);
      ctx.globalCompositeOperation = 'source-over';
    },
  },
  'the-inversion': {
    kind: 'gravity', particle: 'orbs', sky: ['#0a0818', '#1a1433', '#33265c'],
    draw(ctx, W, H, off, t, th) {
      // A golden sun that slowly sinks below the horizon line.
      const horizon = H * 0.58;
      const cyc = (t * 0.03) % 1.6;
      const syp = horizon - cyc * H * 0.3;
      const sxp = W * 0.5 + Math.sin(t * 0.05) * W * 0.1;
      const sr = H * 0.12;
      const sg = ctx.createRadialGradient(sxp, syp, sr * 0.3, sxp, syp, sr * 3.4);
      sg.addColorStop(0, rgba(th.particles[0], 0.85));
      sg.addColorStop(0.4, rgba(th.particles[1], 0.3));
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = sg;
      ctx.fillRect(sxp - sr * 3.4, syp - sr * 3.4, sr * 6.8, sr * 6.8);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#ffe066';
      ctx.beginPath(); ctx.arc(sxp, syp, sr, 0, 7); ctx.fill();
      // Counter-rotating gravity rings (concentric, pulsing) around centre.
      const cx = W * 0.5, cy = H * 0.5;
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const rr = H * (0.28 + i * 0.16) * (0.92 + 0.08 * Math.sin(t * 0.8 + i));
        const seg = 10 + i * 3;
        const rot = t * (i % 2 ? 0.12 : -0.12) * (i + 1) * 0.3;
        ctx.strokeStyle = rgba(i % 2 ? th.particles[0] : th.wall.glow, 0.12 + 0.1 * Math.sin(t + i));
        ctx.lineWidth = 2;
        for (let s = 0; s < seg; s++) {
          const a0 = rot + (s / seg) * Math.PI * 2;
          const a1 = a0 + (Math.PI * 2 / seg) * 0.5;
          ctx.beginPath();
          ctx.arc(cx, cy, rr, a0, a1);
          ctx.stroke();
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      // Distant gold pillars (parallax).
      skyline(ctx, W, H, off * 0.04, { count: 16, baseY: H * 0.92, scale: H * 0.4, fill: mix(th.sky.bottom, '#000000', 0.5), glow: th.platform.glow, fn: (x) => 0.4 + hash(x * 2.3) * 0.6 });
    },
  },
  'the-fracture': {
    kind: 'shards', particle: 'sparks', sky: ['#0a0512', '#1c0a24', '#3a0a30'],
    draw(ctx, W, H, off, t, th) {
      // A huge magenta rift glow behind the shards.
      const cx = W * 0.5, cy = H * 0.46;
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, H * 0.6);
      rg.addColorStop(0, rgba(th.particles[0], 0.16));
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      // Floating crystal shards (two depths), rotating + bobbing.
      for (let layer = 0; layer < 2; layer++) {
        const n = layer === 0 ? 10 : 6;
        for (let i = 0; i < n; i++) {
          const bx = wrap(hash(i * 3.7 + layer * 5) * W - off * (0.03 + layer * 0.05), -80, W + 80);
          const by = H * (0.15 + hash(i * 2.1 + layer) * 0.7) + Math.sin(t * 0.4 + i) * 10;
          const sz = (layer === 0 ? 26 : 46) * (0.7 + hash(i * 5.3) * 0.6);
          const rot = t * (layer === 0 ? 0.1 : 0.18) + i + (i % 2 ? 1 : -1) * 0.3;
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(rot);
          const alpha = layer === 0 ? 0.35 : 0.55;
          ctx.globalCompositeOperation = 'lighter';
          const gg = ctx.createLinearGradient(-sz, 0, sz, 0);
          gg.addColorStop(0, rgba(th.particles[0], alpha));
          gg.addColorStop(0.5, rgba('#ffffff', alpha * 0.4));
          gg.addColorStop(1, rgba(th.particles[0], alpha));
          ctx.fillStyle = gg;
          ctx.beginPath();
          ctx.moveTo(0, -sz);
          ctx.lineTo(sz * 0.55, 0);
          ctx.lineTo(0, sz);
          ctx.lineTo(-sz * 0.55, 0);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = rgba(th.particles[0], alpha + 0.2);
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
      }
      // Pulsing magenta rift core line.
      ctx.globalCompositeOperation = 'lighter';
      const core = 0.3 + 0.2 * Math.sin(t * 1.3);
      ctx.strokeStyle = rgba(th.particles[0], core);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, H * 0.12);
      ctx.quadraticCurveTo(cx + Math.sin(t) * 20, cy, cx, H * 0.88);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    },
  },
  'beyond-the-limit': {
    kind: 'void', particle: 'streaks', sky: ['#0a0208', '#1a040f', '#3a0612'],
    draw(ctx, W, H, off, t, th) {
      // A pulsing red event horizon ring, far behind the action.
      const cx = W * 0.5, cy = H * 0.52;
      const pulse = 0.85 + 0.15 * Math.sin(t * 1.6);
      for (let i = 0; i < 3; i++) {
        const rr = H * (0.4 + i * 0.12) * pulse;
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = rgba(th.particles[i % 2 ? 1 : 0], 0.25 - i * 0.06);
        ctx.lineWidth = 3 - i * 0.6;
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
      // Core glow.
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, H * 0.4);
      cg.addColorStop(0, rgba(th.particles[0], 0.22 * pulse));
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = cg;
      ctx.fillRect(cx - H * 0.4, cy - H * 0.4, H * 0.8, H * 0.8);
      ctx.globalCompositeOperation = 'source-over';
      // Occasional lightning flash.
      const flash = Math.max(0, Math.sin(t * 0.7) - 0.96) * 8;
      if (flash > 0.1) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = rgba('#ff8090', flash * 0.05);
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'source-over';
      }
      // Jagged red horizon spikes (parallax).
      skyline(ctx, W, H, off * 0.05, { count: 40, baseY: H * 0.9, scale: H * 0.22, fill: mix(th.sky.bottom, '#000000', 0.4), glow: th.hazard.glow, fn: (x) => 0.15 + hash(x * 3.3) * 0.85 });
    },
  },
};
interface BgParticle { x: number; y: number; z: number; r: number; ph: number; }
const N_PART = 130;
function newParticles(): BgParticle[] {
  const a: BgParticle[] = [];
  for (let i = 0; i < N_PART; i++) {
    a.push({ x: Math.random(), y: Math.random(), z: 0.25 + Math.random() * 0.75, r: 0.6 + Math.random() * 1.6, ph: Math.random() * 6.28 });
  }
  return a;
}
type ParticleFn = (p: BgParticle, t: number, W: number, H: number, off: number, dt: number) => { x: number; y: number };

function makeParticle(kind: string): ParticleFn {
  switch (kind) {
    case 'fireflies':
      return (p, t) => ({ x: wrap(p.x + Math.sin(t * 0.25 + p.ph) * 0.02, 0, 1), y: wrap(p.y + Math.cos(t * 0.18 + p.ph * 1.3) * 0.016, 0, 1) });
    case 'rain':
      return (p, t, _W, _H, off, dt) => {
        p.y += (0.55 + p.z * 0.85) * dt;
        if (p.y > 1.05) p.y = -0.05;
        return { x: wrap(p.x - off * 0.0004 + Math.sin(t * 0.6 + p.ph) * 0.004, 0, 1), y: p.y };
      };
    case 'embers':
      return (p, t, _W, _H, off, dt) => {
        p.y -= (0.03 + p.z * 0.11) * dt;
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        return { x: wrap(p.x + Math.sin(t * 0.8 + p.ph) * 0.004 - off * 0.0003, 0, 1), y: p.y };
      };
    case 'bubbles':
      return (p, t, _W, _H, off, dt) => {
        p.y -= (0.025 + p.z * 0.09) * dt;
        if (p.y < -0.06) { p.y = 1.06; p.x = Math.random(); }
        return { x: wrap(p.x + Math.sin(t * 1.1 + p.ph) * 0.008 - off * 0.0003, 0, 1), y: p.y };
      };
    case 'orbs':
      return (p, t) => ({ x: wrap(p.x + Math.cos(t * 0.2 + p.ph) * 0.006, 0, 1), y: wrap(p.y - (0.012 + p.z * 0.03) * 0.1 + Math.sin(t * 0.3 + p.ph) * 0.004, 0, 1) });
    case 'sparks':
      return (p, t, _W, _H, off, dt) => {
        p.x += (0.2 + p.z * 0.5) * dt * (0.5 + p.z);
        if (p.x > 1.05) { p.x = -0.05; p.y = Math.random(); }
        return { x: wrap(p.x, 0, 1), y: p.y + Math.sin(t * 2 + p.ph) * 0.003 };
      };
    case 'streaks':
      return (p, t, _W, _H, off, dt) => {
        p.x += (0.4 + p.z * 0.9) * dt * 0.6;
        if (p.x > 1.06) { p.x = -0.06; p.y = Math.random(); }
        return { x: wrap(p.x, 0, 1), y: p.y };
      };
    default:
      return (p) => ({ x: wrap(p.x, 0, 1), y: wrap(p.y, 0, 1) });
  }
}

// Region id -> particle motion key (used by the background to re-seed the scene
// when the theme changes, without importing the whole DEFS table).
export const SCENE_PARTICLE: Record<string, string> = {
  'training-grounds': 'fireflies',
  'neon-city': 'rain',
  ironworks: 'embers',
  skyfall: 'orbs',
  'the-deep': 'bubbles',
  'the-inversion': 'orbs',
  'the-fracture': 'sparks',
  'beyond-the-limit': 'streaks',
};

export class SceneRenderer {
  private particles: BgParticle[] = newParticles();
  private pfn: ParticleFn = makeParticle('stars');

  // Swap to a new region's scene. Re-seeds the particle field + motion.
  setParticleKind(kind: string): void {
    this.pfn = makeParticle(kind);
    this.particles = newParticles();
  }

  // Draw the full scene for `id` into a 2D context at CSS-pixel size WxH.
  // `off` is the player's world x (parallax), `t` the clock, `dt` advances motion,
  // `th` the active region theme.
  render(ctx: CanvasRenderingContext2D, id: string, W: number, H: number, off: number, t: number, dt: number, th: LevelTheme): void {
    const def = DEFS[id] ?? DEFS['training-grounds'];
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, def.sky[0]);
    g.addColorStop(0.5, def.sky[1]);
    g.addColorStop(1, def.sky[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    def.draw(ctx, W, H, off, t, th);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of this.particles) {
      const m = this.pfn(p, t, W, H, off, dt);
      const px = m.x * W;
      const py = m.y * H;
      const a = 0.28 + p.z * 0.5;
      const col = th.particles[Math.floor(hash(p.ph * 99.7) * 3) % 3];
      ctx.fillStyle = rgba(col, a);
      const r = p.r * (0.8 + p.z * 0.6);
      ctx.beginPath();
      ctx.arc(px, py, r, 0, 7);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }
}
