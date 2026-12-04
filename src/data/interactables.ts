import type { ExhibitId } from '../types/museum';
import type { Vec3 } from '../types/world';
import { exhibits } from './exhibits';
import { portals } from './lobbyLayout';
import { props, type PropId } from './props';
import { fromRoom, ROOM, stationSlots } from './roomLayout';

/** A box the player can look at, turned around the vertical axis. */
export interface HitVolume {
  position: Vec3;
  size: Vec3;
  rotationY: number;
}

export type InteractableId = ExhibitId | PropId;

export interface Interactable {
  id: InteractableId;
  /** Shown in the interaction prompt. */
  label: string;
  volumes: HitVolume[];
}

const { width, centre, lectern, plinth } = ROOM;

/**
 * Where each exhibit can be looked at, computed from the same measurements that place
 * it. A new exhibit becomes interactive simply by being added to the exhibit list.
 */
const exhibitTargets: Interactable[] = portals.flatMap(({ roomId, bearing }) => {
  const volume = (x: number, y: number, z: number, size: Vec3): HitVolume => {
    const [worldX, worldZ] = fromRoom(bearing, x, z);
    return { position: [worldX, y, worldZ], size, rotationY: bearing };
  };
  let station = 0;

  return exhibits
    .filter((exhibit) => exhibit.roomId === roomId)
    .map((exhibit): Interactable => {
      if (exhibit.model === 'centerpiece') {
        return {
          id: exhibit.id,
          label: exhibit.title,
          volumes: [
            volume(0, 1.45, centre.z, [3.1, 2.1, 3.1]),
            volume(lectern.x, 1, lectern.z, [lectern.width, 0.85, 0.7]),
          ],
        };
      }
      const slot = stationSlots[station++]!;
      return {
        id: exhibit.id,
        label: exhibit.title,
        volumes: [
          // The installation with its plinth, then its description on the wall.
          volume(slot.side * plinth.x, 1.15, slot.plinthZ, [plinth.size, 2.3, plinth.size]),
          volume(slot.side * (width / 2 - 0.08), 1.65, slot.plaqueZ, [0.12, 1.55, 2.05]),
        ],
      };
    });
});

const propTargets: Interactable[] = props.map(({ id, label, position, rotationY, size, centreY }) => ({
  id,
  label,
  volumes: [{ position: [position[0], centreY, position[2]], size, rotationY }],
}));

/** Everything that responds to E: the exhibits and the other examinable objects. */
export const interactables: Interactable[] = [...exhibitTargets, ...propTargets];
