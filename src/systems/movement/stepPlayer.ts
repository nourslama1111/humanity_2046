import type { Collider, Vec3 } from '../../types/world';
import { groundHeight, resolveCollisions } from './collision';
import { PLAYER } from './config';

export interface PlayerBody {
  /** Position of the feet. */
  x: number;
  y: number;
  z: number;
  velocityX: number;
  velocityY: number;
  velocityZ: number;
}

export interface MoveInput {
  /** -1 (backward) to 1 (forward). */
  forward: number;
  /** -1 (left) to 1 (right). */
  strafe: number;
}

export const createBody = ([x, y, z]: Vec3): PlayerBody => ({
  x,
  y,
  z,
  velocityX: 0,
  velocityY: 0,
  velocityZ: 0,
});

/**
 * Advances the player by one frame. (facingX, facingZ) is the unit vector the camera
 * faces on the ground plane.
 */
export function stepPlayer(
  body: PlayerBody,
  input: MoveInput,
  facingX: number,
  facingZ: number,
  delta: number,
  colliders: Collider[],
): void {
  // The right-hand direction of (x, z) is (-z, x).
  let wishX = facingX * input.forward - facingZ * input.strafe;
  let wishZ = facingZ * input.forward + facingX * input.strafe;
  const length = Math.hypot(wishX, wishZ);
  if (length > 0) {
    // Normalised so diagonal walking is not faster.
    wishX = (wishX / length) * PLAYER.walkSpeed;
    wishZ = (wishZ / length) * PLAYER.walkSpeed;
  }

  const blend = 1 - Math.exp(-PLAYER.responsiveness * delta);
  body.velocityX += (wishX - body.velocityX) * blend;
  body.velocityZ += (wishZ - body.velocityZ) * blend;

  // Move in small steps so a slow frame cannot carry the player through a wall.
  const travel = Math.hypot(body.velocityX, body.velocityZ) * delta;
  const steps = Math.max(1, Math.ceil(travel / (PLAYER.radius / 2)));
  for (let i = 0; i < steps; i++) {
    const next = resolveCollisions(
      { x: body.x + (body.velocityX * delta) / steps, z: body.z + (body.velocityZ * delta) / steps },
      body.y,
      colliders,
    );
    body.x = next.x;
    body.z = next.z;
  }

  const ground = groundHeight(body, body.y, colliders);
  body.velocityY -= PLAYER.gravity * delta;
  body.y += body.velocityY * delta;
  if (body.y <= ground) {
    body.y = ground;
    body.velocityY = 0;
  }
}
