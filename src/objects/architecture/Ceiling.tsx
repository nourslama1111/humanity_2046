import { DoubleSide } from 'three';
import { columnBearings, LOBBY } from '../../data/lobbyLayout';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';

const { radius, height } = LOBBY;
const rings = [
  { at: 3.2, drop: 0.5, tube: 0.18 },
  { at: 7, drop: 0.35, tube: 0.14 },
  { at: 10.8, drop: 0.2, tube: 0.12 },
];

export function Ceiling() {
  return (
    <group position={[0, height, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[radius, 96]} />
        <meshStandardMaterial color="#070d20" roughness={0.8} metalness={0.4} />
      </mesh>

      {/* Skylight above the globe. */}
      <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.4, 64]} />
        <Glow color="#1e4fbf" />
      </mesh>

      {rings.map(({ at, drop, tube }) => (
        <group key={at} position={[0, -drop, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh>
            <torusGeometry args={[at, tube, 12, 128]} />
            <meshStandardMaterial {...MATERIALS.white} />
          </mesh>
          <mesh position={[0, 0, tube + 0.01]}>
            <ringGeometry args={[at - 0.035, at + 0.035, 128]} />
            <Glow color="#67e8f9" side={DoubleSide} />
          </mesh>
        </group>
      ))}

      {/* Radial ribs meeting the columns. */}
      {columnBearings.map((bearing) => (
        <group key={bearing} rotation={[0, bearing, 0]}>
          <mesh position={[0, -0.18, (radius + 2.4) / 2]}>
            <boxGeometry args={[0.28, 0.34, radius - 2.4]} />
            <meshStandardMaterial {...MATERIALS.metal} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
