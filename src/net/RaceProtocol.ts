// BREAK THE LIMIT - multiplayer race wire protocol.
//
// A tiny, self-describing message set for the 2-player race. The room KEY is
// both the PeerJS room id and the level seed, so two players sharing a key
// deterministically build the SAME course locally — we only ever send small
// gameplay messages over the wire (names, positions, inputs, finish), never
// level geometry.
//
// Determinism: the physics runs at a fixed timestep, so the host can replay the
// client's input stream into a shadow body and validate any "I finished" claim
// (anti-cheat). See RaceSession.

import { GamepadActions, createActions } from '../input/InputManager';

export type Role = 'host' | 'guest';

export interface RaceMsg {
  t:
    | 'hello' // guest -> host: "a racer joined"
    | 'welcome' // host -> guest: you're in, here's the host name
    | 'start' // host -> guest: race begins (after the countdown)
    | 'count' // host -> guest: countdown tick (3/2/1)
    | 'state' // host -> guest: host's live body position
    | 'input' // guest -> host: guest's input frame (bit-packed)
    | 'finish' // either -> either: a racer reached the finish (validated)
    | 'result' // host -> both: final result
    | 'ping' // latency probe
    | 'pong';
  [k: string]: unknown;
}

// ---- Input bit-packing -------------------------------------------------------
// 9 held actions + 5 edge (pressed) actions = 14 bits, fits a uint16.
const HELD: [keyof GamepadActions, number][] = [
  ['left', 0],
  ['right', 1],
  ['jump', 2],
  ['slide', 3],
  ['dash', 4],
  ['grapple', 5],
  ['gravity', 6],
  ['vault', 7],
  ['restart', 8],
];
const PRESSED: [keyof GamepadActions, number][] = [
  ['jumpPressed', 9],
  ['dashPressed', 10],
  ['slidePressed', 11],
  ['grapplePressed', 12],
  ['gravityPressed', 13],
];

/** Pack a GamepadActions frame into a single uint16. */
export function packInput(a: GamepadActions): number {
  let bits = 0;
  for (const [k, b] of HELD) if (a[k]) bits |= 1 << b;
  for (const [k, b] of PRESSED) if (a[k]) bits |= 1 << b;
  return bits & 0xffff;
}

/** Unpack a uint16 into a GamepadActions frame. */
export function unpackInput(bits: number): GamepadActions {
  const a = createActions();
  for (const [k, b] of HELD) a[k] = (bits & (1 << b)) !== 0;
  for (const [k, b] of PRESSED) a[k] = (bits & (1 << b)) !== 0;
  return a;
}

// ---- Room keys ---------------------------------------------------------------
// A key is a short, human-shareable string. It is used VERBATIM as the PeerJS
// peer id (the room) AND hashed to a seed for the level generator. We keep the
// alphabet to unambiguous, PeerJS-safe characters.
const KEY_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L
const KEY_LEN = 6;

/** Generate a fresh 6-char room key. */
export function makeKey(): string {
  let s = '';
  const buf = new Uint32Array(KEY_LEN);
  (crypto?.getRandomValues ? crypto.getRandomValues(buf) : buf.fill(0));
  for (let i = 0; i < KEY_LEN; i++) s += KEY_CHARS[buf[i] % KEY_CHARS.length];
  return s;
}

/** Uppercase + strip anything that isn't a key character. */
export function sanitizeKey(k: string): string {
  return k.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, KEY_LEN);
}

/**
 * Derive a 32-bit seed from a key. Both players hash the same key to the same
 * seed, which the level generator turns into the same course. Uses a simple
 * deterministic FNV-1a so it doesn't depend on string hashing quirks.
 */
export function seedFromKey(key: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
