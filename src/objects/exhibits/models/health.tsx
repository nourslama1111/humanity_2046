import { useMemo, useRef } from 'react';
import type { Group, Mesh } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';
import type { ModelProps } from './types';

/** A head being read by a moving scan ring. */
export function DiagnosisModel({ accent }: ModelProps) {
  const ring = useRef<Mesh>(null);
  useAnimation((t) => {
    if (ring.current) ring.current.position.y = 0.7 + Math.sin(t * 1.3) * 0.38;
  });

  return (
    <group>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.13, 0.28, 0.4, 24]} />
        <meshStandardMaterial {...MATERIALS.white} />
      </mesh>
      <mesh position={[0, 0.7, 0]} scale={[0.85, 1.1, 0.95]}>
        <icosahedronGeometry args={[0.34, 2]} />
        <Glow color={accent} wireframe />
      </mesh>
      <mesh ref={ring} position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.02, 8, 64]} />
        <Glow color="#ffffff" />
      </mesh>
    </group>
  );
}

/** A turning DNA double helix. */
export function GenomeModel({ accent, secondary }: ModelProps) {
  const helix = useRef<Group>(null);
  useAnimation((_, delta) => {
    if (helix.current) helix.current.rotation.y += delta * 0.6;
  });
  const rungs = useMemo(() => Array.from({ length: 18 }, (_, i) => ({ y: 0.1 + i * 0.07, angle: i * 0.45 })), []);

  return (
    <group ref={helix}>
      {rungs.map(({ y, angle }) => (
        <group key={y} position={[0, y, 0]} rotation={[0, angle, 0]}>
          <mesh>
            <boxGeometry args={[0.56, 0.012, 0.012]} />
            <meshStandardMaterial {...MATERIALS.white} />
          </mesh>
          <mesh position={[0.28, 0, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <Glow color={accent} />
          </mesh>
          <mesh position={[-0.28, 0, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <Glow color={secondary} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** A living cell surrounded by delivery particles. */
export function CellsModel({ accent, secondary }: ModelProps) {
  const swarm = useRef<Group>(null);
  useAnimation((t) => {
    if (swarm.current) swarm.current.rotation.set(t * 0.2, t * 0.35, 0);
  });

  return (
    <group position={[0, 0.65, 0]}>
      <mesh>
        <sphereGeometry args={[0.36, 32, 24]} />
        <meshStandardMaterial color={accent} transparent opacity={0.35} roughness={0.2} />
      </mesh>
      <mesh position={[0.06, 0.02, 0]}>
        <icosahedronGeometry args={[0.15, 1]} />
        <meshStandardMaterial color="#7c3aed" emissive="#4c1d95" />
      </mesh>
      <group ref={swarm}>
        {Array.from({ length: 14 }, (_, i) => {
          const a = i * 2.4;
          const y = 1 - (2 * (i + 0.5)) / 14;
          const r = Math.sqrt(1 - y * y) * 0.55;
          return (
            <mesh key={i} position={[Math.cos(a) * r, y * 0.55, Math.sin(a) * r]}>
              <icosahedronGeometry args={[0.04, 0]} />
              <Glow color={secondary} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
