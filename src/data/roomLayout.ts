import { fromBearing, LOBBY, portals, secretPortal } from './lobbyLayout';

/**
 * Every room shares these measurements. Room coordinates: x runs across the room,
 * z from the inner face of the entrance wall (0) to the far wall (depth).
 */
export const ROOM = {
  width: 14,
  depth: 14,
  height: 6,
  wall: 0.4,
  centre: { z: 7.4, radius: 1.9, height: 0.4 },
  // Set to one side so the main exhibit is in clear view from the doorway.
  lectern: { x: 2.5, z: 4.4, width: 1.4, depth: 0.5 },
  plinth: { x: 6, size: 1.4, height: 0.9 },
  corner: { x: 6.1, z: 12.9, size: 1.2 },
} as const;

/** Distance from the lobby centre to the start of a room. */
export const ROOM_START = LOBBY.radius + LOBBY.door.depth + ROOM.wall;

export interface StationSlot {
  /** 1 or -1: which side wall. */
  side: 1 | -1;
  plinthZ: number;
  plaqueZ: number;
}

/** Four places along the side walls, filled in order from the entrance. */
export const stationSlots: StationSlot[] = [
  { side: 1, plinthZ: 2.7, plaqueZ: 4.9 },
  { side: -1, plinthZ: 2.7, plaqueZ: 4.9 },
  { side: 1, plinthZ: 9.2, plaqueZ: 11.4 },
  { side: -1, plinthZ: 9.2, plaqueZ: 11.4 },
];

export function fromRoom(bearing: number, x: number, z: number): [number, number] {
  return fromBearing(bearing, x, ROOM_START + z);
}

/** The room that contains a world position, if any. */
export function roomAt(x: number, z: number) {
  return [...portals, secretPortal].find(({ bearing }) => {
    const cos = Math.cos(bearing);
    const sin = Math.sin(bearing);
    const across = x * cos - z * sin;
    const out = x * sin + z * cos;
    return Math.abs(across) < ROOM.width / 2 && out > ROOM_START - ROOM.wall / 2;
  });
}

/** Room 06: four displays against the side walls and the archive core at the back. */
export const SECRET = {
  core: { z: 10.5, radius: 0.9 },
  display: { x: 5.4, near: 4, far: 8.6 },
} as const;
