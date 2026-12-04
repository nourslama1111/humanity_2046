import { useFrame, type ThreeElements } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

const rings = [
  { radius: 1.4, color: '#22d3ee', tilt: [1.2, 0, 0.2] },
  { radius: 1.8, color: '#3b82f6', tilt: [0.3, 0.9, 0] },
  { radius: 2.2, color: '#a78bfa', tilt: [1.7, -0.5, 0] },
] as const;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Rotating holographic rings: the centrepiece behind the main menu. */
export function ArchiveCore(props: ThreeElements['group']) {
  const ringsRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!ringsRef.current || reducedMotion) return;
    ringsRef.current.children.forEach((ring, index) => {
      ring.rotation.y += delta * (0.12 + index * 0.06);
      ring.rotation.x += delta * 0.04;
    });
  });

  return (
    <group {...props}>
      <group ref={ringsRef}>
        {rings.map((ring) => (
          <mesh key={ring.radius} rotation={[...ring.tilt]}>
            <torusGeometry args={[ring.radius, 0.014, 12, 128]} />
            <meshBasicMaterial color={ring.color} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <mesh>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color="#0b1d4d" emissive="#1d4ed8" emissiveIntensity={0.6} flatShading />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
}
