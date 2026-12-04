import { useFrame } from '@react-three/fiber';
import { useRef, type RefObject } from 'react';
import { Vector3, type Object3D } from 'three';

/**
 * How strongly a visitor's presence is felt by an installation: 0 when far away,
 * easing to 1 within a couple of metres.
 */
export function usePresence(target: RefObject<Object3D | null>) {
  const presence = useRef(0);
  const position = useRef(new Vector3());

  useFrame(({ camera }, delta) => {
    if (!target.current) return;
    target.current.getWorldPosition(position.current);
    const distance = Math.hypot(camera.position.x - position.current.x, camera.position.z - position.current.z);
    const wanted = Math.min(1, Math.max(0, (5.5 - distance) / 2.5));
    presence.current += (wanted - presence.current) * (1 - Math.exp(-3 * delta));
  });

  return presence;
}
