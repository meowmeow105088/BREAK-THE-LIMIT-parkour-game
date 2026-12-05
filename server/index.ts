// BREAK THE LIMIT - race server (frontend/backend split, "backend" side).
//
// A tiny Node/Express + ws server that owns the multiplayer room:
//   • HTTP POST /api/race/create  -> make a room, returns a key (host)
//   • HTTP POST /api/race/join    -> join an existing room (guest)
//   • WS  /race                   -> per-connection race channel
//
// Each browser opens one WebSocket, identifies its room key + role, and the
// server relays race frames between the two clients while keeping authoritative
// room state (who's present, who finished, who won). The host browser still
// runs the deterministic shadow anti-cheat; the server just holds the room so
// no browser has to be the "server" in the P2P sense.
//
// Run with:  node server/index.js   (dev)   or   npm run server

import http from 'node:http';
import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';
import { RoomManager } from './rooms.ts';
import type { ClientMsg, ServerMsg, RoomClient } from './types.ts';

const PORT = Number(process.env.PORT ?? 3201);
const HOST = process.env.HOST ?? '127.0.0.1';

// ---- Room keys: same alphabet + length the client generates ----
const KEY_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L
const KEY_LEN = 6;
function makeKey(): string {
  let s = '';
  for (let i = 0; i < KEY_LEN; i++) s += KEY_CHARS[Math.floor(Math.random() * KEY_CHARS.length)];
  return s;
}

const rooms = new RoomManager();
const app = express();
app.use(express.json());

// Health check.
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, rooms: 'see ws' });
});

// Host a room: allocate a key the client can then open a WS with.
app.post('/api/race/create', (_req, res) => {
  let key: string;
  try {
    key = makeKey();
    // Keep generating until we have a free key (astronomically unlikely to collide).
    while (rooms.has(key)) key = makeKey();
    rooms.create(key);
  } catch {
    res.status(500).json({ error: 'could not create room' });
    return;
  }
  res.json({ key });
});

// Join a room: the key must already exist (a host created it).
app.post('/api/race/join', (req, res) => {
  const key = String(req.body?.key ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, KEY_LEN);
  if (!rooms.has(key)) {
    res.status(404).json({ error: 'NO_ROOM', message: 'No race found for that key' });
    return;
  }
  res.json({ ok: true });
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/race' });

interface Ctx {
  id: string;
  key: string | null;
  role: 'host' | 'guest' | null;
  name: string;
  socket: WebSocket;
}

let nextId = 1;

wss.on('connection', (socket) => {
  const ctx: Ctx = { id: String(nextId++), key: null, role: null, name: 'RACER', socket };
  let joined: RoomClient[] | null = null;

  const send = (m: ServerMsg) => {
    try {
      if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(m));
    } catch {
      /* ignore */
    }
  };

  socket.on('message', (buf) => {
    let msg: ClientMsg;
    try {
      msg = JSON.parse(buf.toString());
    } catch {
      return;
    }
    switch (msg.t) {
      case 'hello': {
        if (ctx.key) return; // already identified
        ctx.key = sanitizeKey(String((msg as { key?: string }).key ?? ''));
        ctx.role = msg.role === 'host' ? 'host' : 'guest';
        ctx.name = String(msg.name || 'RACER').slice(0, 16);
        try {
          joined = rooms.join(ctx.key, {
            id: ctx.id,
            role: ctx.role,
            name: ctx.name,
            socket,
          });
        } catch (e) {
          const code = e instanceof Error ? e.message : 'ERR';
          send({ t: 'err', message: code === 'NO_ROOM' ? 'No race found for that key' : code === 'ROOM_FULL' ? 'Room is full' : 'Error joining room' });
          socket.close();
          return;
        }
        // Tell the newcomer the room state + greet them to the other client.
        send({ t: 'hello', role: ctx.role, name: ctx.name });
        send({ t: 'room', state: rooms.snapshot(ctx.key)! });
        rooms.broadcast(ctx.key, ctx.id, { t: 'hello', role: ctx.role, name: ctx.name });
        break;
      }
      case 'race': {
        if (!ctx.key) return;
        // Relay the frame verbatim to the peer client.
        rooms.broadcast(ctx.key, ctx.id, { t: 'race', m: msg.m });
        break;
      }
      case 'ping': {
        if (ctx.key) rooms.touch(ctx.key, ctx.id);
        send({ t: 'pong', at: msg.at });
        break;
      }
    }
  });

  socket.on('close', () => {
    if (ctx.key) {
      rooms.remove(ctx.key, ctx.id);
      // Tell the remaining client the room changed (they can show "opponent left").
      rooms.broadcast(ctx.key, ctx.id, { t: 'room', state: rooms.snapshot(ctx.key) ?? emptyRoom() });
      rooms.broadcast(ctx.key, ctx.id, { t: 'closed', reason: 'opponent left' });
    }
  });
  socket.on('error', () => {
    /* the close handler cleans up */
  });
});

function emptyRoom() {
  return { host: null, guest: null, hostFinished: false, guestFinished: false, winner: null };
}

function sanitizeKey(k: string): string {
  return k.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, KEY_LEN);
}

server.listen(PORT, HOST, () => {
  console.log(`[race-server] listening on http://${HOST}:${PORT}  (ws /race)`);
});

process.on('SIGINT', () => {
  rooms.close();
  wss.close();
  server.close(() => process.exit(0));
});
