import { defineConfig } from 'vite';

// BREAK THE LIMIT - Vite configuration.
// The dev server binds to 127.0.0.1 on port 3200 (see dev script).
// base is left at '/' because the app is served under a path prefix by the
// reverse proxy, and all assets are referenced relatively by default.
export default defineConfig({
  base: './',
  server: {
    host: '127.0.0.1',
    port: 3200,
    strictPort: false,
    allowedHosts: ['localhost', '127.0.0.1', 'arva-ubuntu2404.tail3d3633.ts.net'],
  },
  preview: {
    host: '127.0.0.1',
    port: 3200,
    allowedHosts: ['localhost', '127.0.0.1', 'arva-ubuntu2404.tail3d3633.ts.net'],
  },
});
