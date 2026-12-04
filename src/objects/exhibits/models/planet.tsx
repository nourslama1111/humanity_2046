import { useRef } from 'react';
import type { Group } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';
import type { ModelProps } from './types';

/** A wind turbine beside a solar panel. */
export function TurbineModel() {
  const rotor = useRef<Group>(null);
  useAnimation((_, delta) => {
    if (rotor.current) rotor.current.rotation.z -= delta * 1.6;
  });

  return (
    <group>
      <group position={[-0.18, 0, -0.1]}>
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[0.02, 0.045, 0.96, 12]} />
          <meshStandardMaterial {...MATERIALS.white} />
        </mesh>
        <group ref={rotor} position={[0, 0.96, 0.06]}>
          <mesh>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial {...MATERIALS.white} />
          </mesh>
          {[0, 1, 2].map((i) => (
            <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
              <mesh position={[0, 0.22, 0]}>
                <boxGeometry args={[0.06, 0.4, 0.012]} />
                <meshStandardMaterial {...MATERIALS.white} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
      <mesh position={[0.3, 0.2, 0.15]} rotation={[-0.9, 0, 0]}>
        <boxGeometry args={[0.5, 0.36, 0.025]} />
        <meshStandardMaterial color="#1d4ed8" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

/** A stacked vertical farm. */
export function FarmModel({ secondary }: ModelProps) {
  return (
    <group>
      {[-0.46, 0.46].map((x) => (
        <mesh key={x} position={[x, 0.55, 0]}>
          <boxGeometry args={[0.04, 1.1, 0.4]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
      ))}
      {[0.1, 0.46, 0.82].map((y) => (
        <group key={y} position={[0, y, 0]}>
          <mesh>
            <boxGeometry args={[0.92, 0.07, 0.4]} />
            <meshStandardMaterial color="#5b3a1e" roughness={1} />
          </mesh>
          {Array.from({ length: 7 }, (_, i) => (
            <mesh key={i} position={[-0.36 + i * 0.12, 0.09, (i % 2) * 0.12 - 0.06]}>
              <icosahedronGeometry args={[0.065, 0]} />
              <meshStandardMaterial color={i % 3 ? '#4ade80' : '#a3e635'} flatShading />
            </mesh>
          ))}
          <mesh position={[0, 0.28, 0]}>
            <boxGeometry args={[0.86, 0.015, 0.05]} />
            <Glow color={secondary} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** An air-cleaning tower with particles drawn upward through it. */
export function PurifierModel({ accent }: ModelProps) {
  const particles = useRef<Group>(null);
  useAnimation((t) => {
    particles.current?.children.forEach((p, i) => {
      p.position.y = 0.1 + ((t * 0.25 + i / 10) % 1) * 1.1;
    });
  });

  return (
    <group>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.16, 0.26, 1, 8, 1, true]} />
        <meshStandardMaterial color="#d9f99d" wireframe />
      </mesh>
      {[0.05, 0.5, 1].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.26 - y * 0.1, 0.02, 8, 32]} />
          <Glow color={accent} />
        </mesh>
      ))}
      <group ref={particles}>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={i} position={[Math.cos(i * 2.4) * 0.08, 0.1 + i * 0.1, Math.sin(i * 2.4) * 0.08]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <Glow color="#ecfeff" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
