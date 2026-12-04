import type { RoomId } from '../types/museum';
import type { Vec3 } from '../types/world';
import { fromBearing, LOBBY, portals, secretPortal } from './lobbyLayout';
import { failures, type FailureId } from './room06';
import { fromRoom, SECRET } from './roomLayout';

export type PropId = 'floor-map' | 'guide' | 'info-screen' | 'guestbook' | 'archive-terminal' | 'timeline-kiosk' | FailureId | 'r6-core' | 'sealed-panel';

/** An object that is not an exhibit but can be examined. */
export interface PropDefinition {
  id: PropId;
  /** Shown under "Press E to inspect". Deliberately ordinary. */
  label: string;
  roomId: RoomId | null;
  /** Position on the floor, and the turn that points the object's front (+Z). */
  position: Vec3;
  rotationY: number;
  /** The box that can be looked at: its size and the height of its centre. */
  size: Vec3;
  centreY: number;
  /** Ground area the player cannot walk through, if the object is free-standing. */
  footprint?: { width: number; depth: number; height: number };
}

const bearingOf = (id: RoomId) => [...portals, secretPortal].find((p) => p.roomId === id)!.bearing;

function inRoom(roomId: RoomId, x: number, z: number, turn = 0): Pick<PropDefinition, 'roomId' | 'position' | 'rotationY'> {
  const bearing = bearingOf(roomId);
  const [worldX, worldZ] = fromRoom(bearing, x, z);
  return { roomId, position: [worldX, 0, worldZ], rotationY: bearing + turn };
}

const mapBearing = (340 * Math.PI) / 180;
const [mapX, mapZ] = fromBearing(mapBearing, 0, 11.8);

const kioskBearing = (20 * Math.PI) / 180;
const [kioskX, kioskZ] = fromBearing(kioskBearing, 0, 11.8);

export const props: PropDefinition[] = [
  {
    // Where the final puzzle is solved, until the wall opens.
    id: 'sealed-panel', label: 'Wall panel', roomId: null,
    position: [0, 0, LOBBY.radius - 0.25], rotationY: Math.PI,
    size: [3.6, 2.8, 0.2], centreY: 1.7,
  },
  {
    id: 'timeline-kiosk', label: 'Timeline display', roomId: null,
    position: [kioskX, 0, kioskZ], rotationY: kioskBearing + Math.PI,
    size: [1.35, 0.85, 0.25], centreY: 1.4,
    footprint: { width: 1.3, depth: 0.5, height: 1.9 },
  },
  {
    id: 'floor-map', label: 'Framed floor plan', roomId: null,
    position: [mapX, 0, mapZ], rotationY: mapBearing + Math.PI,
    size: [1.7, 1.2, 0.25], centreY: 1.45,
    footprint: { width: 1.7, depth: 0.4, height: 2.1 },
  },
  {
    // Stands behind the reception counter.
    id: 'guide', label: 'Museum guide', roomId: null,
    position: [LOBBY.desk.x, 0, LOBBY.desk.z], rotationY: Math.atan2(-LOBBY.desk.x, -LOBBY.desk.z),
    size: [0.75, 1.1, 0.75], centreY: 1.65,
    footprint: { width: 0.7, depth: 0.7, height: 2.2 },
  },
  { id: 'info-screen', label: 'Information screen', ...inRoom('room-02', 4.6, 0.09), size: [1.7, 1.1, 0.14], centreY: 1.7 },
  {
    id: 'guestbook', label: 'Visitor guestbook', ...inRoom('room-05', -2.5, 4.4, Math.PI),
    size: [0.85, 0.6, 0.6], centreY: 1.08,
    footprint: { width: 0.85, depth: 0.55, height: 1.3 },
  },
  // Behind the visitor as they walk in.
  { id: 'archive-terminal', label: 'Wall terminal', ...inRoom('room-01', 4.6, 0.09), size: [0.62, 0.5, 0.14], centreY: 1.15 },
  // Room 06: two displays on each side wall, turned into the room, and the core.
  ...failures.map((failure, i): PropDefinition => {
    const side = i % 2 ? -1 : 1;
    const z = i < 2 ? SECRET.display.near : SECRET.display.far;
    return {
      id: failure.id, label: failure.title,
      ...inRoom('room-06', side * SECRET.display.x, z, (-side * Math.PI) / 2),
      size: [1.5, 1.3, 0.4], centreY: 1.35,
      footprint: { width: 1.5, depth: 0.5, height: 1.9 },
    };
  }),
  {
    id: 'r6-core', label: 'The erased archive', ...inRoom('room-06', 0, SECRET.core.z),
    size: [1.8, 2.4, 1.8], centreY: 1.4,
  },
];
