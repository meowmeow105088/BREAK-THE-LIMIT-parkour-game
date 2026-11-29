// BREAK THE LIMIT - Three.js BACKGROUND ONLY.
//
// IMPORTANT (per the design doc, final NOTE): Three.js is used to render the
// BACKGROUND, not the game. The game world (player, platforms) is rendered by
// the 2D canvas renderer in GameRenderer.ts.
//
// This creates an atmospheric parallax background: a dark gradient sky with a
// grid of drifting neon particles / stars. It sits behind the 2D canvas and
// reacts subtly to the player's position (parallax) and speed (streaking),
// matching the "neon + darker backgrounds for depth" art direction.

import * as THREE from 'three';

// The gradient colors used by both the WebGL sky and the 2D fallback.
const GRAD_TOP = '#0b0e1a';
const GRAD_MID = '#10142a';
const GRAD_BOT = '#1a1030';

export class ThreeBackground {
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.OrthographicCamera | null = null;
  private points: THREE.Points | null = null;
  private pointMat: THREE.PointsMaterial | null = null;

  // 2D fallback state (used only when WebGL is unavailable).
  private fallback = false;
  private fctx: CanvasRenderingContext2D | null = null;
  private fgrad: CanvasGradient | null = null;
  private fdots: { x: number; y: number; z: number; r: number }[] = [];

  private clock = 0;
  private parallaxX = 0;
  private parallaxY = 0;

  constructor(canvas: HTMLCanvasElement) {
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
        failIfMajorPerformanceCaveat: false,
      });
    } catch (e) {
      console.warn('[break-the-limit] WebGL unavailable — using 2D fallback background.', e);
      renderer = null;
    }

    if (renderer) {
      this.renderer = renderer;
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));

      this.scene = new THREE.Scene();
      this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);

    // Sky gradient (a big shader-free gradient using a canvas texture).
    const sky = this.makeSkyTexture();
    const skyMat = new THREE.MeshBasicMaterial({ map: sky, depthTest: false });
    const skyMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMat);
    skyMesh.position.z = -8;
    this.scene.add(skyMesh);

    // Neon particles.
    const COUNT = 260;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 0] = Math.random() * 2 - 1;
      positions[i * 3 + 1] = Math.random() * 2 - 1;
      positions[i * 3 + 2] = -6 + Math.random() * 4;
      const c = Math.random();
      // neon palette: cyan / magenta / purple
      if (c < 0.5) colors.set([0.3, 0.9, 1.0], i * 3);
      else if (c < 0.8) colors.set([1.0, 0.35, 0.85], i * 3);
      else colors.set([0.6, 0.5, 1.0], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.pointMat = new THREE.PointsMaterial({
      size: 0.012,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: false,
    });
    this.points = new THREE.Points(geo, this.pointMat);
    this.scene.add(this.points);
    } else {
      // No WebGL: build a lightweight 2D-canvas gradient + drifting dots.
      this.fallback = true;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        this.fctx = ctx;
        const COUNT = 160;
        for (let i = 0; i < COUNT; i++) {
          this.fdots.push({
            x: Math.random(),
            y: Math.random(),
            z: 0.3 + Math.random() * 0.7,
            r: 0.6 + Math.random() * 1.6,
          });
        }
      }
    }
  }

  private makeSkyTexture(): THREE.Texture {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, GRAD_TOP);
    g.addColorStop(0.5, GRAD_MID);
    g.addColorStop(1, GRAD_BOT);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  resize(width: number, height: number): void {
    if (this.renderer && this.camera) {
      this.renderer.setSize(width, height, false);
      const aspect = width / Math.max(1, height);
      this.camera.left = -aspect;
      this.camera.right = aspect;
      this.camera.top = 1;
      this.camera.bottom = -1;
      this.camera.updateProjectionMatrix();
      return;
    }
    // Fallback: rebuild the gradient for the new size.
    if (this.fctx && width > 0 && height > 0) {
      this.fgrad = this.fctx.createLinearGradient(0, 0, 0, height);
      this.fgrad.addColorStop(0, GRAD_TOP);
      this.fgrad.addColorStop(0.5, GRAD_MID);
      this.fgrad.addColorStop(1, GRAD_BOT);
    }
  }

  /**
   * @param worldX  player world x (for parallax)
   * @param worldY  player world y
   * @param speed   player speed (for subtle streak intensity)
   */
  update(worldX: number, worldY: number, speed: number, dt: number): void {
    this.clock += dt;
    // Parallax: offset the whole point field opposite to player position.
    const targetPX = -worldX * 0.004;
    const targetPY = worldY * 0.003;
    this.parallaxX += (targetPX - this.parallaxX) * 0.08;
    this.parallaxY += (targetPY - this.parallaxY) * 0.08;

    if (this.renderer && this.scene && this.camera && this.points) {
      // Drift particles downward slowly + wrap.
      const pos = this.points.geometry.getAttribute('position') as THREE.BufferAttribute;
      const drift = (0.02 + Math.min(0.4, speed * 0.002)) * dt * 30;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - drift * 0.01;
        if (y < -1) y = 1;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;

      this.points.position.x = this.parallaxX;
      this.points.position.y = this.parallaxY;

      // Slight opacity pulse with speed.
      if (this.pointMat) this.pointMat.opacity = 0.75 + Math.min(0.25, speed * 0.004);

      this.renderer.render(this.scene, this.camera);
      return;
    }

    // 2D fallback render (no WebGL).
    if (this.fctx) {
      const ctx = this.fctx;
      const w = ctx.canvas.width;
      const h = ctx.canvas.height;
      ctx.fillStyle = this.fgrad ?? GRAD_MID;
      ctx.fillRect(0, 0, w, h);
      const drift = (0.02 + Math.min(0.4, speed * 0.002)) * dt * 30;
      for (const d of this.fdots) {
        d.y += drift * 0.0006 * d.z;
        if (d.y > 1) d.y -= 1;
        const px = ((d.x + this.parallaxX * 0.2) % 1 + 1) % 1;
        const py = d.y + this.parallaxY * 0.1;
        ctx.globalAlpha = 0.35 + d.z * 0.5;
        ctx.fillStyle = d.z > 0.8 ? '#7fe9ff' : d.z > 0.55 ? '#c86ad9' : '#8f7fe6';
        ctx.fillRect(px * w, py * h, d.r, d.r);
      }
      ctx.globalAlpha = 1;
    }
  }

  dispose(): void {
    if (this.renderer) this.renderer.dispose();
    if (this.points) this.points.geometry.dispose();
    if (this.pointMat) this.pointMat.dispose();
  }
}
