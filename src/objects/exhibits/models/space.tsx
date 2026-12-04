import { useRef } from 'react';
import { DoubleSide, type Group } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';
import type { ModelProps } from './types';

const HEX = 0.115;
const mirrorCells: [number, number][] = [
  [0, 0],
  ...Array.from({ length: 6 }, (_, i): [number, number] => {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    return [Math.cos(a) * HEX * 1.75, Math.sin(a) * HEX * 1.75];
  }),
];

/** A space telescope with a segmented golden mirror and sunshield. */
export function TelescopeModel() {
  return (
    <group>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.03, 0.12, 0.4, 12]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      <mesh position={[0, 0.44, 0]} scale={[1.5, 1, 1]} rotation={[0, Math.PI / 4, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.04, 4]} />
        <meshStandardMaterial color="#c4b5fd" metalness={0.8} roughness={0.3} />
      </mesh>
      <group position={[0, 0.86, 0]}>
        {mirrorCells.map(([x, y]) => (
          <mesh key={`${x}-${y}`} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[HEX, HEX, 0.04, 6]} />
            <meshStandardMaterial color="#f4c24d" metalness={0.9} roughness={0.2} emissive="#5c3d00" />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.35]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
      </group>
    </group>
  );
}

const planets = [
  { orbit: 0.25, size: 0.04, speed: 1.4, color: '#fca5a5' },
  { orbit: 0.4, size: 0.065, speed: 0.9, color: '#67e8f9' },
  { orbit: 0.58, size: 0.05, speed: 0.55, color: '#86efac' },
];

/** A distant star and its planets. */
export function ExoplanetsModel() {
  const system = useRef<Group>(null);
  useAnimation((t) => {
    system.current?.children.forEach((orbit, i) => {
      orbit.rotation.y = t * planets[i]!.speed + i * 2;
    });
  });

  return (
    <group position={[0, 0.7, 0]} rotation={[0.35, 0, 0]}>
      <mesh>
        <sphereGeometry args={[0.13, 32, 24]} />
        <Glow color="#ffb45c" />
      </mesh>
      {planets.map(({ orbit }) => (
        <mesh key={orbit} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[orbit, 0.004, 6, 96]} />
          <Glow color="#475569" />
        </mesh>
      ))}
      <group ref={system}>
        {planets.map(({ orbit, size, color }) => (
          <group key={orbit}>
            <mesh position={[orbit, 0, 0]}>
              <sphereGeometry args={[size, 20, 16]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/** A modular orbital station built from many partners' parts. */
export function StationModel({ accent }: ModelProps) {
  const station = useRef<Group>(null);
  useAnimation((t) => {
    if (station.current) station.current.rotation.y = Math.sin(t * 0.3) * 0.6;
  });

  return (
    <group ref={station} position={[0, 0.7, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 1.2, 8]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      {[-0.17, 0.17].map((z) => (
        <mesh key={z} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.3, 20]} />
          <meshStandardMaterial {...MATERIALS.white} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.1, 20, 16]} />
        <meshStandardMaterial {...MATERIALS.white} />
      </mesh>
      {[-0.5, -0.3, 0.3, 0.5].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0.5, 0, 0]}>
          <planeGeometry args={[0.15, 0.62]} />
          <meshStandardMaterial color="#1e3a8a" metalness={0.7} roughness={0.3} emissive={accent} emissiveIntensity={0.15} side={DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}
