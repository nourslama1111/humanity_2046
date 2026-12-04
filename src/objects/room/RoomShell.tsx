import { DoubleSide } from 'three';
import { LOBBY } from '../../data/lobbyLayout';
import { ROOM } from '../../data/roomLayout';
import type { RoomTheme } from '../../data/roomThemes';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';
import { FloorPatternMesh } from './FloorPattern';

const { width, depth, height, wall } = ROOM;
const door = LOBBY.door;
const sideWidth = width / 2 - door.width / 2;
const sides = [-1, 1];

/** Floor, walls, ceiling and light trim shared by every exhibition room. */
export function RoomShell({ theme }: { theme: RoomTheme }) {
  const wallMaterial = <meshStandardMaterial color={theme.wall} roughness={0.7} metalness={0.15} envMapIntensity={0.35} />;

  return (
    <group>
      {/* Raised a little so it covers the edge of the lobby floor. */}
      <mesh position={[0, 0.006, (depth - wall) / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth + wall]} />
        {/* A low envMapIntensity stops the hall reflections tinting every room the same blue. */}
        <meshStandardMaterial color={theme.floor} roughness={0.55} metalness={0.15} envMapIntensity={0.15} />
      </mesh>
      <FloorPatternMesh theme={theme} />
      <mesh position={[0, height, depth / 2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={theme.ceiling} roughness={0.9} side={DoubleSide} />
      </mesh>

      {sides.map((s) => (
        <group key={s}>
          <mesh position={[s * (width / 2 + wall / 2), height / 2, depth / 2]}>
            <boxGeometry args={[wall, height, depth]} />
            {wallMaterial}
          </mesh>
          {/* Entrance wall beside the doorway */}
          <mesh position={[s * (door.width / 2 + sideWidth / 2), height / 2, -wall / 2]}>
            <boxGeometry args={[sideWidth, height, wall]} />
            {wallMaterial}
          </mesh>
          <mesh position={[s * (door.width / 2 + 0.06), door.height / 2, 0.02]}>
            <boxGeometry args={[0.12, door.height, 0.05]} />
            <meshStandardMaterial {...MATERIALS.metal} />
          </mesh>
          {/* Trim along the foot and top of the side walls */}
          {[0.08, height - 0.25].map((y) => (
            <mesh key={y} position={[s * (width / 2 - 0.02), y, depth / 2]}>
              <boxGeometry args={[0.03, 0.06, depth]} />
              <Glow color={theme.accent} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, (height + door.height) / 2, -wall / 2]}>
        <boxGeometry args={[door.width, height - door.height, wall]} />
        {wallMaterial}
      </mesh>
      <mesh position={[0, height / 2, depth + wall / 2]}>
        <boxGeometry args={[width + wall * 2, height, wall]} />
        {wallMaterial}
      </mesh>
      <mesh position={[0, 0.08, depth - 0.02]}>
        <boxGeometry args={[width, 0.06, 0.03]} />
        <Glow color={theme.accent} />
      </mesh>

      {/* Ceiling light panels */}
      {[-3.2, 3.2].flatMap((x) =>
        [3.5, 10.5].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, height - 0.03, z]}>
            <boxGeometry args={[0.35, 0.03, 4]} />
            <Glow color={theme.secondary} />
          </mesh>
        )),
      )}
    </group>
  );
}
