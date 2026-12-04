import { useRef } from 'react';
import type { Group } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';
import { RoverPlate } from './RoverPlate';
import type { CentrepieceProps } from './types';

const wheelPositions = [-0.66, 0.66].flatMap((x) => [-0.7, 0, 0.7].map((z): [number, number] => [x, z]));

function Wheel() {
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh>
        <cylinderGeometry args={[0.24, 0.24, 0.18, 14]} />
        <meshStandardMaterial color="#3f4656" metalness={0.8} roughness={0.45} flatShading />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.1, 0.1, 0.2, 14]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
    </group>
  );
}

/** A six-wheeled Mars rover turning on a bed of red regolith. */
export function MarsRover({ onExamine }: CentrepieceProps) {
  const rover = useRef<Group>(null);
  const mast = useRef<Group>(null);

  useAnimation((t, delta) => {
    // Held still during a close-up so that its details can be studied.
    if (rover.current && !onExamine) rover.current.rotation.y += delta * 0.18;
    if (mast.current) mast.current.rotation.y = Math.sin(t * 0.5) * 0.9;
  });

  return (
    <group>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[1.55, 1.65, 0.08, 48]} />
        <meshStandardMaterial color="#9a4a28" roughness={1} flatShading />
      </mesh>
      {Array.from({ length: 16 }, (_, i) => (
        <mesh key={i} position={[Math.cos(i * 2.4) * (0.9 + (i % 4) * 0.17), 0.1, Math.sin(i * 2.4) * (0.9 + (i % 4) * 0.17)]} rotation={[i, i * 2, 0]}>
          <dodecahedronGeometry args={[0.05 + (i % 3) * 0.03, 0]} />
          <meshStandardMaterial color="#7c3a22" roughness={1} flatShading />
        </mesh>
      ))}

      <group ref={rover} position={[0, 0.32, 0]} rotation={[0, 0.7, 0]}>
        {wheelPositions.map(([x, z]) => (
          <group key={`${x}-${z}`} position={[x, 0, z]}>
            <Wheel />
          </group>
        ))}
        {/* Suspension arms */}
        {[-0.54, 0.54].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 0.16, 0]}>
              <boxGeometry args={[0.06, 0.06, 1.45]} />
              <meshStandardMaterial {...MATERIALS.metal} />
            </mesh>
            {[-0.7, 0, 0.7].map((z) => (
              <mesh key={z} position={[0, 0.08, z]}>
                <boxGeometry args={[0.06, 0.2, 0.06]} />
                <meshStandardMaterial {...MATERIALS.metal} />
              </mesh>
            ))}
          </group>
        ))}
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[0.95, 0.32, 1.35]} />
          <meshStandardMaterial {...MATERIALS.white} />
        </mesh>
        <mesh position={[0, 0.56, 0.12]}>
          <boxGeometry args={[1.25, 0.04, 1.2]} />
          <meshStandardMaterial color="#1e3a8a" metalness={0.8} roughness={0.25} />
        </mesh>
        <group position={[0, 0.38, 0.685]}>
          <RoverPlate onRead={onExamine && (() => onExamine('impossible-date'))} />
        </group>
        {/* Camera mast */}
        <mesh position={[0.28, 0.95, -0.52]}>
          <cylinderGeometry args={[0.04, 0.05, 0.78, 10]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
        <group ref={mast} position={[0.28, 1.4, -0.52]}>
          <mesh>
            <boxGeometry args={[0.38, 0.18, 0.2]} />
            <meshStandardMaterial {...MATERIALS.white} />
          </mesh>
          {[-0.09, 0.09].map((x) => (
            <mesh key={x} position={[x, 0, -0.105]} rotation={[0, Math.PI, 0]}>
              <circleGeometry args={[0.05, 20]} />
              <Glow color="#60a5fa" />
            </mesh>
          ))}
        </group>
        {/* Dish antenna */}
        <mesh position={[-0.3, 0.84, 0.38]} rotation={[-0.7, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.06, 0.08, 24]} />
          <meshStandardMaterial color="#f4c24d" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[-0.3, 0.68, 0.38]}>
          <cylinderGeometry args={[0.025, 0.025, 0.24, 8]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
      </group>
    </group>
  );
}
