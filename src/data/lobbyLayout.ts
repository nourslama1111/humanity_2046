import type { OpenRoomId, RoomId } from '../types/museum';

/**
 * Measurements of the circular lobby, shared by the visuals and the collision shapes.
 * A bearing is an angle around the hall: 0 is south (+Z), PI is north (-Z).
 */
export const LOBBY = {
  radius: 14,
  height: 10,
  wallThickness: 0.5,
  door: { width: 3.6, height: 4.2, depth: 4.5 },
  /** Half the width of the gap left in the curved wall for each doorway. */
  openingHalfWidth: 2,
  columns: { ring: 12.3, radius: 0.42 },
  globe: { pedestalRadius: 2, pedestalHeight: 0.65, stepRadius: 3.4, stepHeight: 0.12 },
  desk: { x: 5.2, z: 6.2, radius: 1.9, arc: Math.PI * 0.6, depth: 0.7, height: 1.1 },
  spawnZ: 10.5,
} as const;

const degrees = (value: number) => (value * Math.PI) / 180;

export interface PortalLayout<Id extends RoomId = RoomId> {
  roomId: Id;
  bearing: number;
  accent: string;
}

/** Clockwise from the visitor's left. */
export const portals: PortalLayout<OpenRoomId>[] = [
  { roomId: 'room-01', bearing: degrees(300), accent: '#2dd4bf' },
  { roomId: 'room-02', bearing: degrees(240), accent: '#38bdf8' },
  { roomId: 'room-03', bearing: degrees(180), accent: '#60a5fa' },
  { roomId: 'room-04', bearing: degrees(120), accent: '#34d399' },
  { roomId: 'room-05', bearing: degrees(60), accent: '#22d3ee' },
];

/** The one position of six without a visible doorway. */
export const SEALED_BEARING = 0;

export const secretPortal: PortalLayout = { roomId: 'room-06', bearing: SEALED_BEARING, accent: '#f59e0b' };

export const columnBearings = [30, 90, 150, 210, 270, 330].map(degrees);

/** Converts a position relative to a bearing (x sideways, z outwards) to world X and Z. */
export function fromBearing(bearing: number, x: number, z: number): [number, number] {
  const cos = Math.cos(bearing);
  const sin = Math.sin(bearing);
  return [x * cos + z * sin, -x * sin + z * cos];
}

/** The stretches of curved wall between doorways, as [start, end] bearings. */
export function wallArcs(): [number, number][] {
  const half = Math.asin(LOBBY.openingHalfWidth / LOBBY.radius);
  const sorted = [...portals.map((p) => p.bearing), SEALED_BEARING].sort((a, b) => a - b);
  return sorted.map((bearing, index) => {
    const next = sorted[(index + 1) % sorted.length]!;
    const end = next - half;
    return [bearing + half, end > bearing ? end : end + Math.PI * 2];
  });
}

/** Points along the curved reception counter, each turned to follow the curve. */
export function deskSegments(count = 7) {
  const { x, z, radius, arc } = LOBBY.desk;
  // The counter bulges towards the centre of the hall.
  const facing = Math.atan2(-x, -z);
  const step = arc / count;
  return Array.from({ length: count }, (_, i) => {
    const bearing = facing - arc / 2 + step * (i + 0.5);
    const [dx, dz] = fromBearing(bearing, 0, radius);
    return { x: x + dx, z: z + dz, rotationY: bearing, width: 2 * radius * Math.sin(step / 2) + 0.06 };
  });
}
