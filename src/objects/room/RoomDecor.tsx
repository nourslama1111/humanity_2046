import type { ComponentType } from 'react';
import { ROOM } from '../../data/roomLayout';
import type { OpenRoomId } from '../../types/museum';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';

const { width, depth, height, corner } = ROOM;
const sides = [-1, 1];
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
// The far corners hold a solid object up to about 2 m tall; keep these inside its footprint.
const corners = sides.map((s) => [s * corner.x, 0, corner.z] as const);

/** Science & Health: clinical light columns and soft rings overhead. */
function HealthDecor() {
  return (
    <>
      {corners.map((p) => (
        <group key={p[0]} position={[...p]}>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.5, 0.55, 0.4, 32]} />
            <meshStandardMaterial {...MATERIALS.white} />
          </mesh>
          <mesh position={[0, 1.15, 0]}>
            <capsuleGeometry args={[0.3, 0.9, 8, 24]} />
            <meshStandardMaterial color="#5eead4" transparent opacity={0.4} emissive="#0f766e" />
          </mesh>
        </group>
      ))}
      {[2.4, 3.1].map((radius) => (
        <mesh key={radius} position={[0, height - 0.25, ROOM.centre.z]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.04, 8, 96]} />
          <Glow color="#99f6e4" />
        </mesh>
      ))}
    </>
  );
}

/** The Digital Age: server towers and streams of data along the walls. */
function DigitalDecor() {
  return (
    <>
      {corners.map((p) => (
        <group key={p[0]} position={[...p]}>
          <mesh position={[0, 1, 0]}>
            <boxGeometry args={[1, 2, 1]} />
            <meshStandardMaterial {...MATERIALS.dark} />
          </mesh>
          {range(9).map((i) => (
            <mesh key={i} position={[0, 0.25 + i * 0.19, -0.51]}>
              <boxGeometry args={[0.3 + ((i * 5) % 7) * 0.08, 0.04, 0.02]} />
              <Glow color={i % 3 ? '#38bdf8' : '#c084fc'} />
            </mesh>
          ))}
        </group>
      ))}
      {sides.flatMap((s) =>
        range(22).map((i) => (
          <mesh key={`${s}-${i}`} position={[s * (width / 2 - 0.03), 3.4 + ((i * 7) % 9) * 0.22, 0.6 + i * 0.6]}>
            <boxGeometry args={[0.02, 0.35 + (i % 4) * 0.25, 0.05]} />
            <Glow color={i % 4 ? '#2563eb' : '#c084fc'} />
          </mesh>
        )),
      )}
    </>
  );
}

/** Beyond Earth: a starry vault, a red planet and moon rocks. */
function SpaceDecor() {
  return (
    <>
      {range(170).map((i) => (
        <mesh
          key={i}
          position={[
            -width / 2 + ((i * 0.618034) % 1) * width,
            height - 0.05 - ((i * 0.414214) % 1) * 0.35,
            ((i * 0.732051) % 1) * depth,
          ]}
        >
          <icosahedronGeometry args={[0.012 + (i % 5) * 0.004, 0]} />
          <Glow color={i % 11 ? '#e2e8f0' : '#fdba74'} />
        </mesh>
      ))}
      <mesh position={[4.9, 4.6, depth - 0.1]} scale={[1, 1, 0.35]}>
        <sphereGeometry args={[0.9, 48, 32]} />
        <meshStandardMaterial color="#c2603a" roughness={0.9} emissive="#3b1306" />
      </mesh>
      {corners.map((p) => (
        <group key={p[0]} position={[...p]}>
          <mesh position={[0, 0.45, 0]} rotation={[0.4, p[0], 0.2]}>
            <dodecahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial color="#8b7f78" roughness={1} flatShading />
          </mesh>
          <mesh position={[0.1, 1.05, 0]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#a8968b" roughness={1} flatShading />
          </mesh>
        </group>
      ))}
    </>
  );
}

/** A Living Planet: planted trees and hanging greenery. */
function PlanetDecor() {
  return (
    <>
      {corners.map((p) => (
        <group key={p[0]} position={[...p]}>
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[1.1, 0.6, 1.1]} />
            <meshStandardMaterial color="#7a5533" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.1, 0]}>
            <cylinderGeometry args={[0.09, 0.13, 1, 8]} />
            <meshStandardMaterial color="#5b3a1e" roughness={1} />
          </mesh>
          {[[0, 1.85, 0, 0.55], [0.3, 1.6, 0.1, 0.34], [-0.3, 1.65, -0.1, 0.36]].map(([x, y, z, r]) => (
            <mesh key={`${x}${y}`} position={[x!, y!, z!]}>
              <icosahedronGeometry args={[r!, 1]} />
              <meshStandardMaterial color="#3f9c4a" flatShading />
            </mesh>
          ))}
        </group>
      ))}
      {sides.flatMap((s) =>
        range(40).map((i) => (
          <mesh key={`${s}-${i}`} position={[s * (width / 2 - 0.15), height - 0.5 - (i % 3) * 0.25, 0.2 + i * 0.35]}>
            <icosahedronGeometry args={[0.18 + (i % 4) * 0.04, 0]} />
            <meshStandardMaterial color={i % 2 ? '#2f7d3b' : '#65a30d'} flatShading />
          </mesh>
        )),
      )}
    </>
  );
}

/** Humanity Together: warm lanterns and ribbons of many colours. */
function TogetherDecor() {
  const colors = ['#fbbf24', '#f472b6', '#38bdf8', '#34d399', '#c084fc', '#fb7185'];
  return (
    <>
      {range(18).map((i) => {
        const x = -5 + (i % 6) * 2;
        const z = 2.5 + Math.floor(i / 6) * 4.5;
        const drop = 0.5 + ((i * 5) % 4) * 0.2;
        return (
          <group key={i} position={[x, height, z]}>
            <mesh position={[0, -drop / 2, 0]}>
              <cylinderGeometry args={[0.006, 0.006, drop, 5]} />
              <meshStandardMaterial {...MATERIALS.metal} />
            </mesh>
            <mesh position={[0, -drop, 0]}>
              <sphereGeometry args={[0.16, 16, 12]} />
              <Glow color={colors[i % colors.length]} />
            </mesh>
          </group>
        );
      })}
      {corners.map((p) => (
        <group key={p[0]} position={[...p]}>
          {colors.map((color, i) => (
            <mesh key={color} position={[0, 0.16 + i * 0.3, 0]} rotation={[0, i * 0.3, 0]}>
              <boxGeometry args={[0.75, 0.28, 0.75]} />
              <meshStandardMaterial color={color} roughness={0.55} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}

export const roomDecor: Record<OpenRoomId, ComponentType> = {
  'room-01': HealthDecor,
  'room-02': DigitalDecor,
  'room-03': SpaceDecor,
  'room-04': PlanetDecor,
  'room-05': TogetherDecor,
};
