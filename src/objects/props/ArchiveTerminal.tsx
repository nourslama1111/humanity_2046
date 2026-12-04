import { useRef } from 'react';
import type { Mesh } from 'three';
import { useAnimation } from '../animation';
import { MATERIALS } from '../materials';

/** A small old terminal, switched almost entirely off. */
export function ArchiveTerminal() {
  const cursor = useRef<Mesh>(null);
  useAnimation((t) => {
    if (cursor.current) cursor.current.visible = t % 1.4 < 0.7;
  });

  return (
    <group position={[0, 1.15, 0]}>
      <mesh>
        <boxGeometry args={[0.62, 0.5, 0.08]} />
        <meshStandardMaterial {...MATERIALS.metal} color="#5d6b86" />
      </mesh>
      <mesh position={[0, 0.04, 0.042]}>
        <planeGeometry args={[0.52, 0.32]} />
        <meshBasicMaterial color="#04120e" />
      </mesh>
      <mesh ref={cursor} position={[-0.19, 0.12, 0.044]}>
        <planeGeometry args={[0.035, 0.05]} />
        <meshBasicMaterial color="#5eead4" toneMapped={false} />
      </mesh>
      {[-0.18, -0.1, -0.02].map((x) => (
        <mesh key={x} position={[x, -0.19, 0.045]}>
          <circleGeometry args={[0.018, 12]} />
          <meshStandardMaterial {...MATERIALS.dark} />
        </mesh>
      ))}
    </group>
  );
}
