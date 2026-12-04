import { useRef } from 'react';
import { DoubleSide, type MeshBasicMaterial } from 'three';
import { LOBBY } from '../../data/lobbyLayout';
import { ROOM } from '../../data/roomLayout';
import { useAnimation } from '../../objects/animation';
import { Glow } from '../../objects/Glow';

const { width, depth, height, wall } = ROOM;
const door = LOBBY.door;
const sideWidth = width / 2 - door.width / 2;
const concrete = <meshStandardMaterial color="#3a342e" roughness={1} metalness={0} />;

/** Bare, matt and unfinished: everything the official galleries are not. */
export function SecretShell() {
  const strip = useRef<MeshBasicMaterial>(null);
  useAnimation((t) => {
    if (strip.current) strip.current.opacity = Math.sin(t * 23) > 0.93 ? 0.25 : 0.85;
  });

  return (
    <group>
      <mesh position={[0, 0.006, (depth - wall) / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth + wall]} />
        <meshStandardMaterial color="#221e1a" roughness={1} />
      </mesh>
      {/* Cracks across the floor */}
      {[[-2.5, 3, 0.5, 4], [1.8, 6.5, -0.8, 3], [-1, 11, 1.3, 2.5], [3.2, 12, 0.2, 2]].map(([x, z, turn, length]) => (
        <mesh key={`${x}${z}`} position={[x!, 0.013, z!]} rotation={[-Math.PI / 2, 0, turn!]}>
          <planeGeometry args={[0.025, length!]} />
          <meshBasicMaterial color="#050403" />
        </mesh>
      ))}
      <mesh position={[0, height, depth / 2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#17130f" roughness={1} side={DoubleSide} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * (width / 2 + wall / 2), height / 2, depth / 2]}>
            <boxGeometry args={[wall, height, depth]} />
            {concrete}
          </mesh>
          <mesh position={[s * (door.width / 2 + sideWidth / 2), height / 2, -wall / 2]}>
            <boxGeometry args={[sideWidth, height, wall]} />
            {concrete}
          </mesh>
          {/* Panel joints left from where displays were stripped out */}
          {[2.2, 4.4, 6.6, 8.8, 11].map((z) => (
            <mesh key={z} position={[s * (width / 2 - 0.005), height / 2, z]}>
              <boxGeometry args={[0.01, height, 0.03]} />
              <meshBasicMaterial color="#0e0b09" />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, (height + door.height) / 2, -wall / 2]}>
        <boxGeometry args={[door.width, height - door.height, wall]} />
        {concrete}
      </mesh>
      <mesh position={[0, height / 2, depth + wall / 2]}>
        <boxGeometry args={[width + wall * 2, height, wall]} />
        {concrete}
      </mesh>
      {/* Loose cables and one failing strip light */}
      {[-3.5, -1.2, 2.7].map((x) => (
        <mesh key={x} position={[x, height - 0.12 - Math.abs(x) * 0.03, depth / 2]} rotation={[Math.PI / 2, 0, x * 0.03]}>
          <cylinderGeometry args={[0.03, 0.03, depth, 6]} />
          <meshStandardMaterial color="#0c0a08" roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, height - 0.05, 6]}>
        <boxGeometry args={[0.18, 0.04, 6]} />
        <Glow ref={strip} color="#fbbf24" transparent />
      </mesh>
    </group>
  );
}
