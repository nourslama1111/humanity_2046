import { useRef } from 'react';
import type { Group } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';
import type { ModelProps } from './types';

const books = ['#f97316', '#0ea5e9', '#a855f7', '#22c55e', '#eab308'];

/** A stack of books crowned with a connected lamp. */
export function EducationModel({ accent }: ModelProps) {
  return (
    <group>
      {books.map((color, i) => (
        <mesh key={color} position={[0, 0.06 + i * 0.11, 0]} rotation={[0, (i % 2 ? 1 : -1) * 0.2, 0]}>
          <boxGeometry args={[0.62 - i * 0.05, 0.1, 0.42]} />
          <meshStandardMaterial color={color} roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.13, 24, 18]} />
        <Glow color={accent} />
      </mesh>
      {[0, 1].map((i) => (
        <mesh key={i} position={[0, 0.8, 0]} rotation={[i * 1.2, i, 0]}>
          <torusGeometry args={[0.24, 0.008, 8, 48]} />
          <Glow color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

/** A balance scale resting level. */
export function EqualityModel({ accent, secondary }: ModelProps) {
  const beam = useRef<Group>(null);
  useAnimation((t) => {
    if (beam.current) beam.current.rotation.z = Math.sin(t * 0.8) * 0.04;
  });

  return (
    <group>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.03, 0.12, 1, 16]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      <group ref={beam} position={[0, 1, 0]}>
        <mesh>
          <boxGeometry args={[1, 0.04, 0.04]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
        {[-0.48, 0.48].map((x, i) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, -0.2, 0]}>
              <cylinderGeometry args={[0.006, 0.006, 0.4, 6]} />
              <meshStandardMaterial {...MATERIALS.white} />
            </mesh>
            <mesh position={[0, -0.41, 0]}>
              <cylinderGeometry args={[0.18, 0.12, 0.05, 32]} />
              <meshStandardMaterial {...MATERIALS.white} />
            </mesh>
            <mesh position={[0, -0.31, 0]}>
              <icosahedronGeometry args={[0.08, 1]} />
              <Glow color={i ? accent : secondary} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

const people = ['#fbbf24', '#f472b6', '#38bdf8', '#4ade80', '#c084fc', '#fb7185'];

/** Figures standing in a circle, linked together. */
export function SolidarityModel({ accent }: ModelProps) {
  const circle = useRef<Group>(null);
  useAnimation((_, delta) => {
    if (circle.current) circle.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={circle}>
      {people.map((color, i) => {
        const a = (i / people.length) * Math.PI * 2;
        return (
          <group key={color} position={[Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42]}>
            <mesh position={[0, 0.27, 0]}>
              <capsuleGeometry args={[0.09, 0.28, 6, 12]} />
              <meshStandardMaterial color={color} roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.63, 0]}>
              <sphereGeometry args={[0.085, 16, 12]} />
              <meshStandardMaterial color={color} roughness={0.5} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.015, 8, 64]} />
        <Glow color={accent} />
      </mesh>
    </group>
  );
}

// Braille cells spelling "all": a = dot 1, l = dots 1-2-3.
const cells = [[1], [1, 2, 3], [1, 2, 3]];

/** Large raised braille cells spelling the word "all". */
export function BrailleModel({ accent }: ModelProps) {
  return (
    <group position={[0, 0.55, 0]} rotation={[-0.2, 0, 0]}>
      <mesh>
        <boxGeometry args={[1.15, 0.8, 0.08]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      {cells.flatMap((raised, cell) =>
        [1, 2, 3, 4, 5, 6].map((dot) => {
          const x = (cell - 1) * 0.36 + (dot > 3 ? 0.07 : -0.07);
          const y = 0.18 - ((dot - 1) % 3) * 0.18;
          const on = raised.includes(dot);
          return (
            <mesh key={`${cell}-${dot}`} position={[x, y, 0.04]}>
              <sphereGeometry args={[on ? 0.058 : 0.02, 16, 12]} />
              {on ? <Glow color={accent} /> : <meshStandardMaterial {...MATERIALS.metal} />}
            </mesh>
          );
        }),
      )}
    </group>
  );
}
