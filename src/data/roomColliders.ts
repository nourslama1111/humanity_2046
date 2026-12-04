import type { Collider } from '../types/world';
import { exhibits } from './exhibits';
import { LOBBY, portals, secretPortal } from './lobbyLayout';
import { fromRoom, ROOM, SECRET, stationSlots } from './roomLayout';

const { width, depth, height, wall, centre, lectern, plinth, corner } = ROOM;
const doorHalf = LOBBY.door.width / 2;

const boxIn =
  (bearing: number) => (x: number, z: number, boxWidth: number, boxDepth: number, top: number = height): Collider => {
    const [worldX, worldZ] = fromRoom(bearing, x, z);
    return {
      type: 'box', x: worldX, z: worldZ, halfWidth: boxWidth / 2, halfDepth: boxDepth / 2,
      rotationY: bearing, bottom: 0, top,
    };
  };

const entranceWidth = width / 2 - doorHalf + wall;

/** Entrance wall on both sides of the doorway, then the other three walls. */
const shell = (bearing: number): Collider[] => {
  const box = boxIn(bearing);
  return [
    ...[-1, 1].flatMap((s) => [
      box(s * (doorHalf + entranceWidth / 2), -wall / 2, entranceWidth, wall),
      box(s * (width / 2 + wall / 2), depth / 2, wall, depth),
    ]),
    box(0, depth + wall / 2, width + wall * 2, wall),
  ];
};

const officialRooms: Collider[] = portals.flatMap(({ roomId, bearing }) => {
  const box = boxIn(bearing);
  // Objects near a wall block right up to it: a gap narrower than the player would trap them.
  const toWall = (side: number, x: number, z: number, size: number, endZ: number, top: number) => {
    const inner = x - size / 2;
    const startZ = z - size / 2;
    return box((side * (inner + width / 2)) / 2, (startZ + endZ) / 2, width / 2 - inner, endZ - startZ, top);
  };
  const [centreX, centreZ] = fromRoom(bearing, 0, centre.z);
  const stations = exhibits.filter((e) => e.roomId === roomId && e.model !== 'centerpiece');

  return [
    ...shell(bearing),
    ...[-1, 1].map((s) => toWall(s, corner.x, corner.z, corner.size, depth, 2)),
    { type: 'cylinder', x: centreX, z: centreZ, radius: centre.radius, bottom: 0, top: centre.height },
    box(lectern.x, lectern.z, lectern.width, lectern.depth, 1.3),
    ...stations.map((_, i) => {
      const slot = stationSlots[i]!;
      return toWall(slot.side, plinth.x, slot.plinthZ, plinth.size, slot.plinthZ + plinth.size / 2, plinth.height);
    }),
  ];
});

const [coreX, coreZ] = fromRoom(secretPortal.bearing, 0, SECRET.core.z);

const secretRoom: Collider[] = [
  ...shell(secretPortal.bearing),
  { type: 'cylinder', x: coreX, z: coreZ, radius: SECRET.core.radius, bottom: 0, top: 3 },
];

export const roomColliders: Collider[] = [...officialRooms, ...secretRoom];
