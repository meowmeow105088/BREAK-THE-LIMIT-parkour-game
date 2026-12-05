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
import { LevelTheme, getTheme } from '../levels/LevelTheme';
import { SceneRenderer, SCENE_PARTICLE } from './BackgroundScenes';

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
  // The active region theme (sky gradient + particle palette). setTheme() is
  // called by the game on level load / switch; until then it's the default.
  private theme: LevelTheme = getTheme('training-grounds');
  private skyTex: THREE.Texture | null = null;

  // Per-region procedural scene (silhouette + celestial + particles). The 2D
  // fallback draws it directly; the WebGL path embeds it as a canvas texture so
  // real browsers get the same unique background.
  private sceneRenderer = new SceneRenderer();
  private sceneCanvas: HTMLCanvasElement | null = null;
  private sceneCtx: CanvasRenderingContext2D | null = null;
  private sceneMesh: THREE.Mesh | null = null;
  private sceneTex: THREE.Texture | null = null;
  private sceneAspect = 1;
  private sceneW = 0;
  private sceneH = 0;
  private sceneDirty = true;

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
    this.skyTex = sky;
    const skyMat = new THREE.MeshBasicMaterial({ map: sky, depthTest: false });
    const skyMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMat);
    skyMesh.position.z = -8;
    this.scene.add(skyMesh);

    // Offscreen 2D canvas the per-region procedural scene is drawn into. In the
    // WebGL path it becomes a texture on a plane that sits in front of the sky
    // gradient; in the 2D fallback it is the background canvas itself.
    this.sceneCanvas = document.createElement('canvas');
    this.sceneCtx = this.sceneCanvas.getContext('2d')!;
    this.sceneAspect = 1;
    const sgrad = this.sceneCtx.createLinearGradient(0, 0, 0, 1);
    sgrad.addColorStop(0, this.theme.sky.top);
    sgrad.addColorStop(0.5, this.theme.sky.mid);
    sgrad.addColorStop(1, this.theme.sky.bottom);
    this.sceneCtx.fillStyle = sgrad;
    this.sceneCtx.fillRect(0, 0, 1, 1);
    this.sceneTex = new THREE.CanvasTexture(this.sceneCanvas);
    this.sceneTex.colorSpace = THREE.SRGBColorSpace;
    const sceneMat = new THREE.MeshBasicMaterial({ map: this.sceneTex, depthTest: false, toneMapped: false });
    this.sceneMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), sceneMat);
    this.sceneMesh.position.z = -7; // in front of the sky gradient
    this.scene.add(this.sceneMesh);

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
    g.addColorStop(0, this.theme.sky.top);
    g.addColorStop(0.5, this.theme.sky.mid);
    g.addColorStop(1, this.theme.sky.bottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Swap the region theme: rebuild the sky texture (WebGL) and the 2D-fallback
  // gradient, then repaint the particles in the new palette.
  setTheme(theme: LevelTheme): void {
    this.theme = theme;
    // Re-seed the per-region procedural scene (new silhouette palette + particle motion).
    this.sceneRenderer.setParticleKind(SCENE_PARTICLE[theme.id] ?? 'stars');
    this.sceneDirty = true;
    if (this.renderer && this.scene && this.skyTex) {
      const old = this.skyTex;
      this.skyTex = this.makeSkyTexture();
      const mat = this.scene.children.find((o) => o instanceof THREE.Mesh) as THREE.Mesh | undefined;
      if (mat) (mat.material as THREE.MeshBasicMaterial).map = this.skyTex;
      old.dispose();
      if (this.points && this.pointMat) this.applyParticleColors();
      // Force a re-render on the next frame.
    } else if (this.fctx) {
      const w = this.fctx.canvas.width;
      const h = this.fctx.canvas.height;
      if (w > 0 && h > 0) {
        this.fgrad = this.fctx.createLinearGradient(0, 0, 0, h);
        this.fgrad.addColorStop(0, theme.sky.top);
        this.fgrad.addColorStop(0.5, theme.sky.mid);
        this.fgrad.addColorStop(1, theme.sky.bottom);
      }
    }
  }

  // Repaint the particle vertex colours with the theme's three colours.
  private applyParticleColors(): void {
    if (!this.points) return;
    const attr = this.points.geometry.getAttribute('color') as THREE.BufferAttribute;
    for (let i = 0; i < attr.count; i++) {
      const c = i % 3;
      const col = new THREE.Color(this.theme.particles[c]);
      attr.setXYZ(i, col.r, col.g, col.b);
    }
    attr.needsUpdate = true;
  }

  resize(width: number, height: number): void {
    // Size the offscreen scene canvas (capped for performance).
    if (this.sceneCanvas && this.sceneCtx) {
      this.sceneW = Math.min(640, Math.max(1, Math.round(width / 2)));
      this.sceneH = Math.min(400, Math.max(1, Math.round(height / 2)));
      this.sceneCanvas.width = this.sceneW;
      this.sceneCanvas.height = this.sceneH;
      this.sceneAspect = width / Math.max(1, height);
      this.sceneDirty = true;
    }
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
      this.fgrad.addColorStop(0, this.theme.sky.top);
      this.fgrad.addColorStop(0.5, this.theme.sky.mid);
      this.fgrad.addColorStop(1, this.theme.sky.bottom);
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

      // Draw the per-region procedural scene into the offscreen canvas and push
      // it to the texture (the plane in front of the sky gradient).
      this.renderScene(worldX, dt);

      this.renderer.render(this.scene, this.camera);
      return;
    }

    // 2D fallback render (no WebGL): draw the full per-region scene directly.
    if (this.fctx) {
      this.renderScene(worldX, dt);
    }
  }

  // Draw the per-region scene into the active 2D context and, in the WebGL
  // path, flag the canvas texture for re-upload. The context is either the
  // fallback background canvas (full window size) or the offscreen scene canvas.
  private renderScene(worldX: number, dt: number): void {
    if (this.fallback && this.fctx) {
      this.sceneRenderer.render(this.fctx, this.theme.id, this.fctx.canvas.width, this.fctx.canvas.height, worldX, this.clock, dt, this.theme);
    } else if (this.sceneCtx && this.sceneCanvas) {
      this.sceneRenderer.render(this.sceneCtx, this.theme.id, this.sceneW, this.sceneH, worldX, this.clock, dt, this.theme);
      if (this.sceneTex) this.sceneTex.needsUpdate = true;
    }
  }

  dispose(): void {
    if (this.renderer) this.renderer.dispose();
    if (this.points) this.points.geometry.dispose();
    if (this.pointMat) this.pointMat.dispose();
    if (this.skyTex) this.skyTex.dispose();
  }
}
