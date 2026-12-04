import { useRef } from 'react';
import type { Group } from 'three';
import { useAnimation } from '../../objects/animation';
import { ContactShadow } from '../../objects/ContactShadow';
import { Glow } from '../../objects/Glow';
import { useGameStore } from '../../store/gameStore';

/** The sealed archive: dim amber until restored, then bright. */
export function SecretCore() {
  const shards = useRef<Group>(null);
  const restored = useGameStore((s) => s.completed);
  const color = restored ? '#fef3c7' : '#f59e0b';

  useAnimation((t, delta) => {
    if (!shards.current) return;
    shards.current.rotation.y += delta * (restored ? 0.7 : 0.18);
    shards.current.position.y = 1.7 + Math.sin(t * 0.9) * 0.08;
  });

  return (
    <group>
      <ContactShadow width={2.6} />
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.55, 0.85, 0.7, 6]} />
        <meshStandardMaterial color="#1b1815" roughness={0.9} flatShading />
      </mesh>
      <group ref={shards} position={[0, 1.7, 0]}>
        <mesh>
          <octahedronGeometry args={[0.48, 0]} />
          <Glow color={color} wireframe />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.2, 0]} />
          <Glow color={color} />
        </mesh>
      </group>
    </group>
  );
}
