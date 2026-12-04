import { useFrame, useThree } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import { Vector3 } from 'three';
import { useGameStore } from '../../../store/gameStore';
import { HEAD_BOB, PLAYER } from '../../../systems/movement/config';
import { createBody, stepPlayer } from '../../../systems/movement/stepPlayer';
import { useArrowKeys } from '../../../systems/movement/useArrowKeys';
import type { LevelDefinition } from '../../../types/world';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Drives the camera as the head of a walking person. */
export function useFirstPersonMovement(level: LevelDefinition) {
  const camera = useThree((s) => s.camera);
  const readInput = useArrowKeys();
  const body = useRef(createBody(level.spawn));
  const walked = useRef(0);
  const bobStrength = useRef(0);
  const eyeY = useRef(level.spawn[1] + PLAYER.eyeHeight);
  const facing = useRef(new Vector3());

  // Place the camera at the spawn point, and give the menu its view back afterwards.
  useLayoutEffect(() => {
    const position = camera.position.clone();
    const rotation = camera.quaternion.clone();
    camera.position.set(level.spawn[0], level.spawn[1] + PLAYER.eyeHeight, level.spawn[2]);
    camera.rotation.set(0, 0, 0);
    return () => {
      camera.position.copy(position);
      camera.quaternion.copy(rotation);
    };
  }, [camera, level.spawn]);

  useFrame((_, frameDelta) => {
    const { phase, isPointerLocked } = useGameStore.getState();
    if (phase !== 'playing') return;

    const delta = Math.min(frameDelta, 0.1);
    const input = isPointerLocked ? readInput() : { forward: 0, strafe: 0 };

    // Movement follows where the player looks, flattened onto the ground.
    camera.getWorldDirection(facing.current).setY(0).normalize();

    const player = body.current;
    const { x: previousX, z: previousZ } = player;
    stepPlayer(player, input, facing.current.x, facing.current.z, delta, level.colliders);

    // Head bob follows distance actually covered, so it stops when blocked by a wall.
    const moved = Math.hypot(player.x - previousX, player.z - previousZ);
    walked.current += moved;
    const targetStrength = reducedMotion ? 0 : Math.min(1, moved / (delta * PLAYER.walkSpeed || 1));
    bobStrength.current += (targetStrength - bobStrength.current) * (1 - Math.exp(-8 * delta));
    const bob =
      Math.sin((walked.current / HEAD_BOB.strideLength) * Math.PI * 2) * HEAD_BOB.amplitude * bobStrength.current;

    // Smooths the jump in height when stepping onto a platform.
    eyeY.current += (player.y + PLAYER.eyeHeight - eyeY.current) * (1 - Math.exp(-18 * delta));
    camera.position.set(player.x, eyeY.current + bob, player.z);

    if (import.meta.env.DEV) {
      // Read by browser tests; removed from production builds.
      window.__playerDebug = { x: player.x, y: player.y, z: player.z };
    }
  });
}
