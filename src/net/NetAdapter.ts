// BREAK THE LIMIT - NetAdapter: transport for the 2-player race.
//
// This is the "frontend" half of the frontend/backend split. Instead of the old
// pure-P2P PeerJS approach (where the host's browser *was* the room and had to
// stay open), the client now talks to a small Node server:
//
//   1. host(key):  POST /api/race/create -> server returns a fresh room key
//   2. join(key):  POST /api/race/join   -> server confirms the room exists
//   3. Both then open a WebSocket to /race with their { key, role } and the
//      server RELAYS race frames between the two clients while keeping
//      authoritative room state (who's present / who finished / who won).
//
// The public API (host / join / send / destroy / onStatus / onMessage) is
// identical to the old PeerJS adapter, so RaceSession is unchanged. `send()`
// just forwards a RaceMsg over the socket as a "race" frame.

import { RaceMsg } from './RaceProtocol';

export type NetStatus =
  | 'idle' // not started
  | 'signalling' // waiting for the room / socket to connect
  | 'connected' // socket open, in a room
  | 'error';

// The Vite dev server proxies /api and /race (ws) to the Node backend on :3201,
// so relative URLs work both in dev (behind /localhost/3200) and in a static
// prod build served from the same origin. The race socket is opened relative to
// the page in connect() below (no hard-coded absolute path).

export class NetAdapter {
  private ws: WebSocket | null = null;
  private status: NetStatus = 'idle';
  private role: 'host' | 'guest' = 'guest';
  private name = 'RACER';
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private destroyed = false;

  onStatus?: (s: NetStatus, detail?: string) => void;
  onMessage?: (m: RaceMsg) => void;

  private setStatus(s: NetStatus, detail?: string): void {
    this.status = s;
    this.onStatus?.(s, detail);
  }

  get state(): NetStatus {
    return this.status;
  }

  /** Host a room: connect to it over the socket (the room was already created
   *  by the /api/race/create call the UI made, which returned this key). */
  async host(key: string): Promise<void> {
    this.destroyed = false;
    this.role = 'host';
    this.name = 'HOST';
    this.setStatus('signalling', 'connecting to room…');
    try {
      await this.connect(key);
    } catch {
      this.setStatus('error', 'Could not connect the host — is the race server running?');
    }
  }

  /** Join a room: confirm it exists, then connect. */
  async join(key: string): Promise<void> {
    this.destroyed = false;
    this.role = 'guest';
    this.name = 'GUEST';
    this.setStatus('signalling', 'checking room…');
    try {
      const res = await fetch(`api/race/join`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ key }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { message?: string };
        throw new Error(data.message ?? 'NO_ROOM');
      }
      await this.connect(key);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'error';
      this.setStatus('error', msg === 'NO_ROOM' ? 'No race found for that key' : 'Could not join — is the race server running?');
    }
  }

  private connect(key: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // Open the socket RELATIVE to the current page. The reverse proxy strips
      // Race WebSocket: use the ABSOLUTE /race path (not relative to
      // location.pathname). The app is served under the /localhost/3200 prefix,
      // so a path derived from location.pathname would resolve to
      // /localhost/3200/race, which Vite's server.proxy does NOT match (it only
      // matches /race) -> the socket would never reach the backend. The absolute
      // /race is same-origin, so it cannot escape the prefix and trigger the
      // password popup either. Both Vite (dev) and the production static host
      // forward /race to the race server.
      const proto = location.protocol === 'https:' ? 'wss' : 'ws';
      const ws = new WebSocket(`${proto}://${location.host}/race?key=${encodeURIComponent(key)}`);
      this.ws = ws;

      const timeout = setTimeout(() => {
        if (this.status !== 'connected') {
          try {
            ws.close();
          } catch {
            /* noop */
          }
          reject(new Error('TIMEOUT'));
        }
      }, 6000);

      ws.onopen = () => {
        try {
          ws.send(JSON.stringify({ t: 'hello', role: this.role, name: this.name, key }));
        } catch {
          /* noop */
        }
      };
      ws.onmessage = (ev) => this.handleMessage(String(ev.data), () => {
        clearTimeout(timeout);
        resolve();
        this.startPings();
      });
      ws.onerror = () => {
        /* onclose surfaces the error */
      };
      ws.onclose = (ev) => {
        clearTimeout(timeout);
        if (this.destroyed) return;
        if (this.status !== 'connected') {
          reject(new Error(ev.reason ? `disconnected: ${ev.reason}` : 'connection failed'));
        } else {
          this.setStatus('error', ev.reason ? `disconnected: ${ev.reason}` : 'disconnected');
        }
      };
    });
  }

  private handleMessage(raw: string, onServerHello: () => void): void {
    let msg: { t: string; [k: string]: unknown };
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    switch (msg.t) {
      case 'hello': {
        if (this.status !== 'connected') {
          this.setStatus('connected');
          onServerHello();
        }
        break;
      }
      case 'race': {
        this.onMessage?.(msg.m as RaceMsg);
        break;
      }
      case 'pong':
        break;
      case 'closed':
        if (this.status !== 'connected') return;
        this.setStatus('error', String(msg.reason ?? 'opponent left'));
        break;
      case 'err':
        this.setStatus('error', String(msg.message ?? 'error'));
        break;
      default:
        break;
    }
  }

  /** Forward a race frame to the other player (relayed by the server). */
  send(m: RaceMsg): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(JSON.stringify({ t: 'race', m }));
      } catch {
        /* socket dropped; onclose fires */
      }
    }
  }

  private startPings(): void {
    if (this.pingTimer) return;
    this.pingTimer = setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN && this.status === 'connected') {
        try {
          this.ws.send(JSON.stringify({ t: 'ping', at: Date.now() }));
        } catch {
          /* noop */
        }
      }
    }, 1500);
  }

  destroy(): void {
    this.destroyed = true;
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    try {
      this.ws?.close();
    } catch {
      /* noop */
    }
    this.ws = null;
    this.status = 'idle';
  }
}
