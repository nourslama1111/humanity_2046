import { ROOM } from '../../data/roomLayout';
import type { RoomTheme } from '../../data/roomThemes';
import { Glow } from '../Glow';

const { width, depth, centre } = ROOM;
const FLAT: [number, number, number] = [-Math.PI / 2, 0, 0];
const Y = 0.012;

const range = (count: number) => Array.from({ length: count }, (_, i) => i);

/** A thin inlaid design that differs from room to room. */
export function FloorPatternMesh({ theme }: { theme: RoomTheme }) {
  const { pattern, accent, secondary } = theme;

  const line = (key: string, x: number, z: number, w: number, d: number, color = accent, opacity = 0.45) => (
    <mesh key={key} position={[x, Y, z]} rotation={FLAT}>
      <planeGeometry args={[w, d]} />
      <Glow color={color} transparent opacity={opacity} />
    </mesh>
  );

  const ring = (key: string, x: number, z: number, radius: number, color = accent, segments = 96) => (
    <mesh key={key} position={[x, Y, z]} rotation={FLAT}>
      <ringGeometry args={[radius, radius + 0.04, segments]} />
      <Glow color={color} transparent opacity={0.6} />
    </mesh>
  );

  switch (pattern) {
    case 'rings':
      return <>{[2.3, 3.1, 4.2].map((r) => ring(`${r}`, 0, centre.z, r, accent, 6))}</>;
    case 'grid':
      return (
        <>
          {range(13).map((i) => line(`x${i}`, -6 + i, depth / 2, 0.02, depth))}
          {range(13).map((i) => line(`z${i}`, 0, 1 + i, width, 0.02, secondary, 0.3))}
        </>
      );
    case 'orbits':
      return <>{[2.4, 3.4, 4.7, 6.2].map((r) => ring(`${r}`, 0, centre.z, r, '#5873b8'))}</>;
    case 'planks':
      return <>{range(15).map((i) => line(`${i}`, -6.3 + i * 0.9, depth / 2, 0.04, depth, '#0f0a05', 0.7))}</>;
    case 'mosaic':
      return (
        <>
          {range(8).map((i) => {
            const angle = (i / 8) * Math.PI * 2;
            return ring(`${i}`, Math.cos(angle) * 3.1, centre.z + Math.sin(angle) * 3.1, 0.8, i % 2 ? accent : secondary);
          })}
        </>
      );
  }
}
