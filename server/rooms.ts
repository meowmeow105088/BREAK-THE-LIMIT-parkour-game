// BREAK THE LIMIT - RoomManager: authoritative in-memory room state.
//
// The server OWNS the room: it knows who is in it, who finished, and who won.
// It does NOT run the physics (the host browser does the shadow anti-cheat),
// but it relays every race frame between the two clients and is the single
// source of truth for the room lifecycle. This is the "backend" half of the
// frontend/backend split — no browser has to stay up just to hold the room.

import type { RoomClient, RoomState, ServerMsg } from './types.ts';

const HEARTBEAT_MS = 15000; // a client silent this long is considered gone
const ROOM_TTL_MS = 5 * 60 * 1000; // empty rooms are reaped after 5 min

export class RoomManager {
  private rooms = new Map<string, RoomClient[]>();
  private timer: ReturnType<typeof setInterval>;

  constructor() {
    this.timer = setInterval(() => this.sweep(), 5000);
  }

  /** Create a fresh room. Returns the key. Throws if the key is taken. */
  create(key: string): string {
    if (this.rooms.has(key)) throw new Error('ROOM_TAKEN');
    this.rooms.set(key, []);
    return key;
  }

  has(key: string): boolean {
    return this.rooms.has(key);
  }

  /** Add a client to a room. Returns the room's client list (live reference). */
  join(key: string, client: Omit<RoomClient, 'finished' | 'finishMs' | 'lastSeen'>): RoomClient[] {
    const room = this.rooms.get(key);
    if (!room) throw new Error('NO_ROOM');
    if (room.length >= 2) throw new Error('ROOM_FULL');
    const full: RoomClient = {
      ...client,
      finished: false,
      finishMs: null,
      lastSeen: Date.now(),
    };
    room.push(full);
    return room;
  }

  remove(key: string, id: string): void {
    const room = this.rooms.get(key);
    if (!room) return;
    const idx = room.findIndex((c) => c.id === id);
    if (idx !== -1) room.splice(idx, 1);
    if (room.length === 0) this.rooms.delete(key);
  }

  touch(key: string, id: string): void {
    const room = this.rooms.get(key);
    const c = room?.find((x) => x.id === id);
    if (c) c.lastSeen = Date.now();
  }

  get(key: string): RoomClient[] | undefined {
    return this.rooms.get(key);
  }

  /** The current snapshot of a room for the `room` frame. */
  snapshot(key: string): RoomState | null {
    const room = this.rooms.get(key);
    if (!room) return null;
    const host = room.find((c) => c.role === 'host');
    const guest = room.find((c) => c.role === 'guest');
    return {
      host: host ? { name: host.name } : null,
      guest: guest ? { name: guest.name } : null,
      hostFinished: !!host?.finished,
      guestFinished: !!guest?.finished,
      winner: this.winnerOf(room),
    };
  }

  private winnerOf(room: RoomClient[]): string | null {
    const host = room.find((c) => c.role === 'host');
    const guest = room.find((c) => c.role === 'guest');
    if (!host?.finished && !guest?.finished) return null;
    if (host?.finished && guest?.finished) {
      return (host.finishMs ?? 0) <= (guest.finishMs ?? Infinity) ? host.name : guest.name;
    }
    if (host?.finished) return host.name;
    return guest?.name ?? null;
  }

  /** Broadcast a frame to everyone in a room except the sender. */
  broadcast(key: string, excludeId: string, msg: ServerMsg): void {
    const room = this.rooms.get(key);
    if (!room) return;
    const data = JSON.stringify(msg);
    for (const c of room) {
      if (c.id === excludeId) continue;
      try {
        (c.socket as { send: (s: string) => void }).send(data);
      } catch {
        /* socket gone */
      }
    }
  }

  /** Drop stale clients and empty rooms. */
  private sweep(): void {
    const now = Date.now();
    for (const [key, room] of this.rooms) {
      for (let i = room.length - 1; i >= 0; i--) {
        if (now - room[i].lastSeen > HEARTBEAT_MS) {
          room.splice(i, 1);
        }
      }
      if (room.length === 0) this.rooms.delete(key);
    }
  }

  close(): void {
    clearInterval(this.timer);
  }
}

export { ROOM_TTL_MS };
