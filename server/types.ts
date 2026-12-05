// BREAK THE LIMIT - shared wire types for the frontend/backend race server.
//
// These are the messages that travel over the WebSocket between a browser and
// the Node server. They are deliberately the SAME shape as the old PeerJS
// protocol (RaceMsg), so the RaceSession logic is unchanged — only the
// transport swapped. The server also speaks a couple of its own control frames
// (hello / room / closed / err) for room lifecycle.

export type ClientMsg =
  | { t: 'hello'; role: 'host' | 'guest'; name: string }
  | { t: 'race'; m: unknown } // a raw race frame, forwarded to the peer client
  | { t: 'ping'; at: number };

export type ServerMsg =
  | { t: 'hello'; role: 'host' | 'guest'; name: string }
  | { t: 'race'; m: unknown } // a race frame coming from the other client
  | { t: 'pong'; at: number }
  | { t: 'room'; state: RoomState }
  | { t: 'closed'; reason: string }
  | { t: 'err'; message: string };

export interface RoomClient {
  id: string; // per-socket id
  role: 'host' | 'guest';
  name: string;
  finished: boolean;
  finishMs: number | null;
  lastSeen: number;
  socket: unknown; // WebSocket handle (typed loosely to avoid the import)
}

export interface RoomState {
  host: { name: string } | null;
  guest: { name: string } | null;
  hostFinished: boolean;
  guestFinished: boolean;
  winner: string | null;
}
