import { Box3, Ray, Vector3 } from 'three';
import type { HitVolume, Interactable, InteractableId } from '../../data/interactables';
import type { Collider } from '../../types/world';

/** Metres within which an object can be inspected. */
export const REACH = 4.5;

const up = new Vector3(0, 1, 0);
const local = new Ray();
const box = new Box3();
const centre = new Vector3();
const size = new Vector3();
const hit = new Vector3();

/** Distance along the ray to a turned box, or Infinity if it misses. */
function distanceTo(ray: Ray, volume: HitVolume): number {
  centre.fromArray(volume.position);
  // Rotating the ray into the box's frame turns this into a plain box test.
  local.origin.copy(ray.origin).sub(centre).applyAxisAngle(up, -volume.rotationY);
  local.direction.copy(ray.direction).applyAxisAngle(up, -volume.rotationY);
  box.setFromCenterAndSize(centre.set(0, 0, 0), size.fromArray(volume.size));
  return local.intersectBox(box, hit) ? hit.distanceTo(local.origin) : Infinity;
}

/** Walls and columns: anything tall enough to block the view. */
export function wallVolumes(colliders: Collider[]): HitVolume[] {
  return colliders
    .filter((c) => c.top >= 5)
    .map((c) => ({
      position: [c.x, (c.bottom + c.top) / 2, c.z],
      size:
        c.type === 'box'
          ? [c.halfWidth * 2, c.top - c.bottom, c.halfDepth * 2]
          : [c.radius * 2, c.top - c.bottom, c.radius * 2],
      rotationY: c.type === 'box' ? c.rotationY : 0,
    }));
}

/** The nearest object the ray points at, within reach and not hidden behind a wall. */
export function findTarget(ray: Ray, interactables: Interactable[], walls: HitVolume[]): InteractableId | null {
  let nearest: InteractableId | null = null;
  let best = REACH;

  for (const { id, volumes } of interactables) {
    for (const volume of volumes) {
      const distance = distanceTo(ray, volume);
      if (distance <= best) {
        best = distance;
        nearest = id;
      }
    }
  }

  if (nearest && walls.some((wall) => distanceTo(ray, wall) < best)) return null;
  return nearest;
}
