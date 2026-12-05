import { defineConfig, type Plugin } from 'vite';

// BREAK THE LIMIT - Vite configuration.
//
// The app is opened at https://<host>/localhost/3200/ . The proxy (Caddy) strips
// "/localhost/3200" before forwarding to this server. Vite's dev server injects
// ABSOLUTE paths (/@vite/client, /src/main.ts, /node_modules/.vite/...), which
// would escape the prefix and hit a different site on the proxy (it shows a
// browser password popup that never accepts the login). So:
//   1. base = PREFIX       -> every URL Vite writes into the page includes the prefix
//   2. proxyPrefix plugin  -> put the prefix back on incoming requests (and the
//                             HMR websocket) after the proxy stripped it
const PREFIX = '/localhost/3200/';

function proxyPrefix(): Plugin {
  // The reverse proxy strips "/localhost/3200" before requests reach Vite, but
  // Vite (base = PREFIX) only serves/redirects under PREFIX. Without putting the
  // prefix back, "/" -> 302 "/localhost/3200/" -> proxy strips -> "/" -> ... an
  // endless redirect loop (browser: "too many redirects").
  // DO NOT REMOVE the HTTP middleware below.
  // EXCEPTION: /api and /race are left un-prefixed so Vite's server.proxy (which
  // matches the raw path, before the base middleware) forwards them to :3201.
  const backend = (url: string) => /^\/(api|race)(\/|\?|$)/.test(url);
  const addPrefix = (url?: string) =>
    url && !url.startsWith(PREFIX) && !backend(url) ? PREFIX.slice(0, -1) + url : url;
  return {
    name: 'proxy-prefix',
    configureServer(server) {
      // plain HTTP requests (registered here = runs before Vite's own middlewares)
      server.middlewares.use((req, _res, next) => {
        req.url = addPrefix(req.url);
        next();
      });
      // websocket upgrades: the HMR socket connects at PREFIX (must match exactly);
      // /race is left alone for the backend proxy.
      server.httpServer?.prependListener('upgrade', (req) => {
        req.url = addPrefix(req.url);
      });
    },
  };
}

export default defineConfig(({ command }) => ({
  // dev server: prefixed base; `vite build`: relative paths so dist/ works anywhere
  base: command === 'serve' ? PREFIX : './',
  plugins: [proxyPrefix()],
  server: {
    host: '127.0.0.1',
    port: 3200,
    strictPort: true,
    allowedHosts: ['localhost', '127.0.0.1', 'arva-ubuntu2404.tail3d3633.ts.net'],
    proxy: {
      // Multiplayer backend (Node/Express + ws) runs on :3201. Proxy the HTTP
      // API and the race WebSocket through the dev server so the browser can use
      // RELATIVE urls (/api, /race) — same origin as the game, no CORS, and it
      // keeps working behind the /localhost/3200 reverse-proxy prefix.
      '/api': {
        target: 'http://127.0.0.1:3201',
        changeOrigin: true,
      },
      '/race': {
        target: 'ws://127.0.0.1:3201',
        ws: true,
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 3200,
    allowedHosts: ['localhost', '127.0.0.1', 'arva-ubuntu2404.tail3d3633.ts.net'],
  },
}));
