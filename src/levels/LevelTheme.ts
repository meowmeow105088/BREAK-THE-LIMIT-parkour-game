// BREAK THE LIMIT - per-region visual themes.
//
// The level DATA (platforms, gaps, hazards) differs from level to level, but the
// renderer previously used one shared palette for every course, so every parkour
// looked identical. This module gives each of the eight regions its own look:
// a sky gradient + particle palette for the Three.js background, and a
// per-kind (ground/platform/wall/hazard/block) platform palette for the 2D
// renderer. Each palette's `glow` also serves as the level-select tab accent so
// the tab matches the region you're about to play.
//
// The values below mirror the ORIGINAL training-ground colours so Region 1 stays
// exactly as it did before, then diverge per region.

export interface PlatformPalette {
  top: string; // bright landable rim
  face: string; // main body tone
  faceD: string; // darker body tone (taper / shading)
  glow: string; // neon glow (under-glow, hazard field, motes)
  line: string; // faint surface line
}

export interface LevelTheme {
  id: string;
  label: string; // human label (for debugging / the win banner)
  sky: { top: string; mid: string; bottom: string };
  particles: [string, string, string]; // three particle colours (WebGL + 2D)
  shard: string; // collectible crystal colour
  platform: PlatformPalette;
  ground: PlatformPalette;
  wall: PlatformPalette;
  hazard: PlatformPalette;
  block: PlatformPalette;
}

export const THEMES: Record<string, LevelTheme> = {
  'training-grounds': {
    id: 'training-grounds',
    label: 'Training Grounds',
    sky: { top: '#0b0e1a', mid: '#10142a', bottom: '#1a1030' },
    particles: ['rgba(127,233,255,0.95)', 'rgba(200,106,217,0.95)', 'rgba(143,127,230,0.95)'],
    shard: '#ffd84d',
    platform: { top: '#1d3b44', face: '#152a33', faceD: '#0c1920', glow: '#37e0c8', line: 'rgba(80,220,200,0.12)' },
    ground: { top: '#2c3c66', face: '#22304f', faceD: '#141f38', glow: '#66a3ff', line: 'rgba(120,170,255,0.12)' },
    wall: { top: '#352151', face: '#2a1b40', faceD: '#180f28', glow: '#b06bff', line: 'rgba(180,120,255,0.14)' },
    hazard: { top: '#5a1622', face: '#3a0f18', faceD: '#1c070d', glow: '#ff5577', line: 'rgba(255,90,120,0.16)' },
    block: { top: '#2c3a5c', face: '#22304c', faceD: '#131d31', glow: '#8aa8e0', line: 'rgba(150,180,240,0.12)' },
  },
  'neon-city': {
    id: 'neon-city',
    label: 'Neon City',
    sky: { top: '#05010f', mid: '#160b2e', bottom: '#3a0f3f' },
    particles: ['rgba(255,80,200,0.95)', 'rgba(0,225,255,0.95)', 'rgba(190,90,255,0.95)'],
    shard: '#ff9de0',
    platform: { top: '#3a1f63', face: '#2a154a', faceD: '#1a0d31', glow: '#c850ff', line: 'rgba(200,90,255,0.14)' },
    ground: { top: '#2a1b52', face: '#1e1440', faceD: '#120b29', glow: '#8a5bff', line: 'rgba(150,110,255,0.14)' },
    wall: { top: '#53206b', face: '#3c1450', faceD: '#240b33', glow: '#ff35c8', line: 'rgba(255,60,200,0.16)' },
    hazard: { top: '#5a1622', face: '#3a0f18', faceD: '#1c070d', glow: '#ff4d88', line: 'rgba(255,80,130,0.16)' },
    block: { top: '#2f2055', face: '#241744', faceD: '#160e2c', glow: '#b06bff', line: 'rgba(176,107,255,0.14)' },
  },
  ironworks: {
    id: 'ironworks',
    label: 'The Ironworks',
    sky: { top: '#0a0503', mid: '#1c0a04', bottom: '#3a1505' },
    particles: ['rgba(255,150,40,0.95)', 'rgba(255,80,20,0.95)', 'rgba(255,210,90,0.95)'],
    shard: '#ffb347',
    platform: { top: '#5c4326', face: '#453120', faceD: '#2c2014', glow: '#ffb347', line: 'rgba(255,180,70,0.12)' },
    ground: { top: '#4a3a2c', face: '#382a20', faceD: '#241a13', glow: '#ff9a3c', line: 'rgba(255,150,60,0.12)' },
    wall: { top: '#5a3a1f', face: '#432a16', faceD: '#2a1a0e', glow: '#ff7a1a', line: 'rgba(255,120,30,0.14)' },
    hazard: { top: '#5a1206', face: '#3a0a03', faceD: '#200502', glow: '#ff5a1a', line: 'rgba(255,90,26,0.18)' },
    block: { top: '#4a3526', face: '#3a2a1e', faceD: '#241a12', glow: '#e08a3c', line: 'rgba(224,138,60,0.12)' },
  },
  skyfall: {
    id: 'skyfall', label: 'Skyfall',
    sky: { top: '#0a1a33', mid: '#173a5c', bottom: '#2f6f8f' },
    particles: ['rgba(200,240,255,0.95)', 'rgba(120,200,255,0.95)', 'rgba(230,245,255,0.95)'],
    shard: '#8fe0ff',
    platform: { top: '#2f6f8f', face: '#234f6b', faceD: '#152f42', glow: '#6fd2ff', line: 'rgba(120,200,255,0.14)' },
    ground: { top: '#2f6f8f', face: '#234f6b', faceD: '#152f42', glow: '#6fd2ff', line: 'rgba(120,200,255,0.14)' },
    wall: { top: '#356f8f', face: '#285069', faceD: '#183446', glow: '#4fc3ff', line: 'rgba(90,190,255,0.14)' },
    hazard: { top: '#4a2030', face: '#331420', faceD: '#1d0a12', glow: '#ff6f9c', line: 'rgba(255,110,150,0.16)' },
    block: { top: '#3a6f92', face: '#2c5570', faceD: '#1a384c', glow: '#5fd0ff', line: 'rgba(100,200,255,0.14)' },
  },
  'the-deep': {
    id: 'the-deep', label: 'The Deep',
    sky: { top: '#02080c', mid: '#04141c', bottom: '#0a2a33' },
    particles: ['rgba(60,220,210,0.95)', 'rgba(90,255,190,0.95)', 'rgba(40,160,170,0.95)'],
    shard: '#6ff0d0',
    platform: { top: '#123f3f', face: '#0d2c2c', faceD: '#071c1c', glow: '#3fe6c6', line: 'rgba(60,230,200,0.12)' },
    ground: { top: '#103333', face: '#0b2626', faceD: '#061a1a', glow: '#2fd8b8', line: 'rgba(50,210,185,0.12)' },
    wall: { top: '#153f38', face: '#0e2e29', faceD: '#081e1a', glow: '#2fe0a0', line: 'rgba(50,220,160,0.14)' },
    hazard: { top: '#3a1220', face: '#260a14', faceD: '#140509', glow: '#ff5a7a', line: 'rgba(255,90,120,0.16)' },
    block: { top: '#123a33', face: '#0d2a25', faceD: '#071a17', glow: '#4fe6c8', line: 'rgba(70,230,200,0.12)' },
  },
  'the-inversion': {
    id: 'the-inversion', label: 'The Inversion',
    sky: { top: '#0a0818', mid: '#1a1433', bottom: '#33265c' },
    particles: ['rgba(255,220,90,0.95)', 'rgba(255,150,60,0.95)', 'rgba(255,255,255,0.95)'],
    shard: '#ffe066',
    platform: { top: '#4a3a1a', face: '#362a10', faceD: '#221a08', glow: '#ffd84d', line: 'rgba(255,216,77,0.14)' },
    ground: { top: '#3a3014', face: '#2a2210', faceD: '#1a1508', glow: '#e8c040', line: 'rgba(232,192,64,0.12)' },
    wall: { top: '#4a3560', face: '#362646', faceD: '#221630', glow: '#c884ff', line: 'rgba(200,132,255,0.14)' },
    hazard: { top: '#5a1a30', face: '#3a1020', faceD: '#200812', glow: '#ff7ab0', line: 'rgba(255,120,176,0.16)' },
    block: { top: '#403318', face: '#2e2412', faceD: '#1c1509', glow: '#ffd84d', line: 'rgba(255,216,77,0.12)' },
  },
  'the-fracture': {
    id: 'the-fracture', label: 'The Fracture',
    sky: { top: '#0a0512', mid: '#1c0a24', bottom: '#3a0a30' },
    particles: ['rgba(255,110,156,0.95)', 'rgba(255,60,90,0.95)', 'rgba(255,160,120,0.95)'],
    shard: '#ff9ec0',
    platform: { top: '#4a1f33', face: '#361424', faceD: '#220a16', glow: '#ff6f9c', line: 'rgba(255,110,150,0.14)' },
    ground: { top: '#3a1826', face: '#2a101c', faceD: '#1a0810', glow: '#ff6f9c', line: 'rgba(255,110,150,0.12)' },
    wall: { top: '#4a1830', face: '#361024', faceD: '#220818', glow: '#ff4d88', line: 'rgba(255,77,136,0.16)' },
    hazard: { top: '#5a1218', face: '#3a0a10', faceD: '#200508', glow: '#ff3355', line: 'rgba(255,50,85,0.18)' },
    block: { top: '#401a2c', face: '#2e101e', faceD: '#1c0814', glow: '#ff6f9c', line: 'rgba(255,110,150,0.12)' },
  },
  'beyond-the-limit': {
    id: 'beyond-the-limit', label: 'Beyond the Limit',
    sky: { top: '#0a0208', mid: '#1a040f', bottom: '#3a0612' },
    particles: ['rgba(255,60,80,0.95)', 'rgba(255,120,60,0.95)', 'rgba(255,255,255,0.95)'],
    shard: '#ff6b6b',
    platform: { top: '#4a1018', face: '#360a12', faceD: '#220509', glow: '#ff5577', line: 'rgba(255,85,119,0.16)' },
    ground: { top: '#3a0d15', face: '#2a0810', faceD: '#1a0409', glow: '#ff4466', line: 'rgba(255,68,102,0.12)' },
    wall: { top: '#4a1018', face: '#360a12', faceD: '#220509', glow: '#ff5577', line: 'rgba(255,85,119,0.16)' },
    hazard: { top: '#5a0a12', face: '#3a060c', faceD: '#200306', glow: '#ff2244', line: 'rgba(255,34,68,0.2)' },
    block: { top: '#400d14', face: '#2e080e', faceD: '#1c0409', glow: '#ff5577', line: 'rgba(255,85,119,0.12)' },
  },
};

// Fallback = the original training-ground look, so an unthemed level still looks
// exactly like the original course.
export function getTheme(id: string | undefined): LevelTheme {
  return THEMES[id ?? ''] ?? THEMES['training-grounds'];
}