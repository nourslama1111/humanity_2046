import type { BoxCollider, Collider } from '../../types/world';
import { PLAYER } from './config';

export interface GroundPoint {
  x: number;
  z: number;
}

/** Whether a collider is in the way of the player's body, rather than under or above it. */
const blocks = (c: Collider, feetY: number) =>
  c.top > feetY + PLAYER.stepHeight && c.bottom < feetY + PLAYER.height;

/** World position expressed in a box's own, unrotated frame. */
function toLocal(box: BoxCollider, { x, z }: GroundPoint): GroundPoint {
  const cos = Math.cos(box.rotationY);
  const sin = Math.sin(box.rotationY);
  const dx = x - box.x;
  const dz = z - box.z;
  return { x: dx * cos - dz * sin, z: dx * sin + dz * cos };
}

function toWorld(box: BoxCollider, { x, z }: GroundPoint): GroundPoint {
  const cos = Math.cos(box.rotationY);
  const sin = Math.sin(box.rotationY);
  return { x: box.x + x * cos + z * sin, z: box.z - x * sin + z * cos };
}

function pushOutOfBox(point: GroundPoint, box: BoxCollider): GroundPoint {
  const local = toLocal(box, point);
  const nearestX = Math.max(-box.halfWidth, Math.min(box.halfWidth, local.x));
  const nearestZ = Math.max(-box.halfDepth, Math.min(box.halfDepth, local.z));
  const dx = local.x - nearestX;
  const dz = local.z - nearestZ;
  const distance = Math.hypot(dx, dz);

  if (distance >= PLAYER.radius) return point;

  if (distance > 0) {
    const push = (PLAYER.radius - distance) / distance;
    local.x += dx * push;
    local.z += dz * push;
  } else if (box.halfWidth - Math.abs(local.x) < box.halfDepth - Math.abs(local.z)) {
    local.x = Math.sign(local.x || 1) * (box.halfWidth + PLAYER.radius);
  } else {
    local.z = Math.sign(local.z || 1) * (box.halfDepth + PLAYER.radius);
  }
  return toWorld(box, local);
}

function pushOut(point: GroundPoint, collider: Collider): GroundPoint {
  if (collider.type === 'box') return pushOutOfBox(point, collider);

  const dx = point.x - collider.x;
  const dz = point.z - collider.z;
  const distance = Math.hypot(dx, dz);
  const minimum = collider.radius + PLAYER.radius;
  if (distance >= minimum) return point;
  if (distance === 0) return { x: collider.x + minimum, z: collider.z };
  return { x: collider.x + (dx / distance) * minimum, z: collider.z + (dz / distance) * minimum };
}

/**
 * Treats the player as an upright cylinder and pushes it out of any overlapping shape.
 * Pushing along the shortest direction lets the player slide along walls.
 */
export function resolveCollisions(point: GroundPoint, feetY: number, colliders: Collider[]): GroundPoint {
  let resolved = point;

  // Further passes settle corners where pushing out of one shape enters another.
  for (let pass = 0; pass < 3; pass++) {
    for (const collider of colliders) {
      if (blocks(collider, feetY)) resolved = pushOut(resolved, collider);
    }
  }

  return resolved;
}

function contains(collider: Collider, point: GroundPoint): boolean {
  if (collider.type === 'cylinder') {
    return Math.hypot(point.x - collider.x, point.z - collider.z) <= collider.radius;
  }
  const local = toLocal(collider, point);
  return Math.abs(local.x) <= collider.halfWidth && Math.abs(local.z) <= collider.halfDepth;
}

/** Height of the highest surface under the player that they can stand on. The floor is 0. */
export function groundHeight(point: GroundPoint, feetY: number, colliders: Collider[]): number {
  let ground = 0;

  for (const collider of colliders) {
    if (collider.top > feetY + PLAYER.stepHeight || collider.top <= ground) continue;
    if (contains(collider, point)) ground = collider.top;
  }

  return ground;
}
