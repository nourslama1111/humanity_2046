import { useRef } from 'react';
import { DoubleSide, type Group } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';

const RADIUS = 1.4;
const WALL_HEIGHT = 1.1;

const trees = [
  { x: -0.7, z: 0.2, s: 1 },
  { x: -0.25, z: 0.65, s: 0.8 },
  { x: 0.45, z: 0.6, s: 1.15 },
  { x: 0.85, z: -0.1, s: 0.7 },
  { x: -0.8, z: -0.4, s: 0.6 },
  { x: 0.05, z: 0.15, s: 0.9 },
];
const flowers = Array.from({ length: 28 }, (_, i) => ({
  x: Math.cos(i * 2.4) * (0.25 + ((i * 7) % 10) * 0.1),
  z: Math.sin(i * 2.4) * (0.25 + ((i * 7) % 10) * 0.1),
  color: ['#fde047', '#f9a8d4', '#ffffff'][i % 3]!,
}));

function Glass() {
  return <meshStandardMaterial color="#c7f9ee" transparent opacity={0.13} roughness={0.05} metalness={0.6} side={DoubleSide} depthWrite={false} />;
}

/** A small living landscape under glass, with butterflies circling inside. */
export function Biodome() {
  const butterflies = useRef<Group>(null);

  useAnimation((t) => {
    butterflies.current?.children.forEach((b, i) => {
      const a = t * (0.45 + i * 0.09) + i * 1.7;
      b.position.set(Math.cos(a) * (0.5 + i * 0.12), 1.1 + Math.sin(t * 1.7 + i) * 0.22, Math.sin(a) * (0.5 + i * 0.12));
      b.rotation.y = -a;
      b.scale.x = 0.35 + Math.abs(Math.sin(t * 9 + i)) * 0.65;
    });
  });

  return (
    <group>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[RADIUS + 0.08, RADIUS + 0.14, 0.28, 64]} />
        <meshStandardMaterial {...MATERIALS.white} />
      </mesh>
      {/* Soil, meadow and pond */}
      <mesh position={[0, 0.31, 0]}>
        <cylinderGeometry args={[RADIUS - 0.08, RADIUS - 0.08, 0.08, 48]} />
        <meshStandardMaterial color="#3f6b2a" roughness={1} />
      </mesh>
      <mesh position={[-0.25, 0.35, 0.3]} scale={[1, 0.35, 0.8]}>
        <sphereGeometry args={[0.6, 20, 12]} />
        <meshStandardMaterial color="#4d7c2f" roughness={1} flatShading />
      </mesh>
      <mesh position={[0.35, 0.356, -0.5]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.4, 1, 1]}>
        <circleGeometry args={[0.38, 32]} />
        <meshStandardMaterial color="#38bdf8" metalness={0.7} roughness={0.08} />
      </mesh>
      {trees.map(({ x, z, s }) => (
        <group key={`${x}${z}`} position={[x, 0.35, z]} scale={s}>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.035, 0.06, 0.44, 7]} />
            <meshStandardMaterial color="#6b4423" roughness={1} />
          </mesh>
          {[0.52, 0.73].map((y, i) => (
            <mesh key={y} position={[0, y, 0]}>
              <coneGeometry args={[0.28 - i * 0.07, 0.4, 8]} />
              <meshStandardMaterial color={i ? '#4ade80' : '#16a34a'} flatShading />
            </mesh>
          ))}
        </group>
      ))}
      {flowers.map((f, i) => (
        <mesh key={i} position={[f.x, 0.4, f.z]}>
          <icosahedronGeometry args={[0.028, 0]} />
          <Glow color={f.color} />
        </mesh>
      ))}
      <group ref={butterflies}>
        {['#fb923c', '#fde047', '#60a5fa', '#f472b6'].map((color) => (
          <mesh key={color} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.12, 0.07]} />
            <Glow color={color} side={DoubleSide} />
          </mesh>
        ))}
      </group>

      {/* Glass enclosure */}
      <mesh position={[0, 0.28 + WALL_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[RADIUS, RADIUS, WALL_HEIGHT, 48, 1, true]} />
        <Glass />
      </mesh>
      <mesh position={[0, 0.28 + WALL_HEIGHT, 0]} scale={[1, 0.65, 1]}>
        <sphereGeometry args={[RADIUS, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Glass />
      </mesh>
      {[0.3, 0.28 + WALL_HEIGHT].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[RADIUS, 0.025, 8, 96]} />
          <Glow color="#4ade80" />
        </mesh>
      ))}
    </group>
  );
}
