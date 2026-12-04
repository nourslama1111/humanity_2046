import type { BoxCollider, Collider, LevelDefinition } from '../types/world';
import { columnBearings, deskSegments, fromBearing, LOBBY, portals, SEALED_BEARING, secretPortal, wallArcs } from './lobbyLayout';
import { props } from './props';
import { roomColliders } from './roomColliders';

const { radius, height, wallThickness, door, columns, globe, desk } = LOBBY;
const MAX_SEGMENT = (7.5 * Math.PI) / 180;

function boxAt(bearing: number, offsetX: number, offsetZ: number, width: number, depth: number): BoxCollider {
  const [x, z] = fromBearing(bearing, offsetX, offsetZ);
  return { type: 'box', x, z, halfWidth: width / 2, halfDepth: depth / 2, rotationY: bearing, bottom: 0, top: height };
}

/** The curved wall, approximated by short straight pieces lying just inside the circle. */
const curvedWall = wallArcs().flatMap(([start, end]) => {
  const count = Math.ceil((end - start) / MAX_SEGMENT);
  const step = (end - start) / count;
  return Array.from({ length: count }, (_, i) =>
    boxAt(
      start + step * (i + 0.5),
      0,
      radius * Math.cos(step / 2) + wallThickness / 2,
      2 * radius * Math.sin(step / 2) + 0.05,
      wallThickness,
    ),
  );
});

/** Each doorway: the side walls of the passage, and frame posts where there is a frame. */
const doorways = [...portals, secretPortal].flatMap(({ roomId, bearing }) => {
  const side = door.width / 2 + 0.2;
  const start = radius - 0.2;
  const end = radius + door.depth;
  return [
    ...[-1, 1].flatMap((s) => [
      ...(roomId === 'room-06' ? [] : [boxAt(bearing, s * (door.width / 2 + 0.25), radius - 0.2, 0.5, 0.6)]),
      boxAt(bearing, s * side, (start + end) / 2, 0.4, end - start),
    ]),
  ];
});

const columnColliders: Collider[] = columnBearings.map((bearing) => {
  const [x, z] = fromBearing(bearing, 0, columns.ring);
  return { type: 'cylinder', x, z, radius: columns.radius + 0.13, bottom: 0, top: height };
});

const globeColliders: Collider[] = [
  { type: 'cylinder', x: 0, z: 0, radius: globe.stepRadius, bottom: 0, top: globe.stepHeight },
  { type: 'cylinder', x: 0, z: 0, radius: globe.pedestalRadius, bottom: 0, top: globe.pedestalHeight },
];

const deskColliders: Collider[] = deskSegments().map((s) => ({
  type: 'box',
  x: s.x,
  z: s.z,
  halfWidth: s.width / 2,
  halfDepth: desk.depth / 2,
  rotationY: s.rotationY,
  bottom: 0,
  top: desk.height,
}));

const propColliders: Collider[] = props.flatMap(({ position, rotationY, footprint }) =>
  footprint
    ? [{
        type: 'box' as const, x: position[0], z: position[2], halfWidth: footprint.width / 2, halfDepth: footprint.depth / 2,
        rotationY, bottom: 0, top: footprint.height,
      }]
    : [],
);

const openColliders: Collider[] = [
  ...curvedWall, ...doorways, ...columnColliders, ...globeColliders, ...deskColliders, ...roomColliders, ...propColliders,
];

/** Closes the sixth doorway until the seal is broken. */
const seal = boxAt(SEALED_BEARING, 0, radius + 0.05, LOBBY.openingHalfWidth * 2 + 0.3, 0.4);

const spawn: LevelDefinition['spawn'] = [0, 0, LOBBY.spawnZ];

/** The whole building as it first appears: lobby, passages and rooms as one level. */
export const museum: LevelDefinition = { spawn, colliders: [...openColliders, seal] };

/** The same building once Room 06 has been unsealed. */
export const museumUnsealed: LevelDefinition = { spawn, colliders: openColliders };
