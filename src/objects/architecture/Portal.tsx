import { useMemo } from 'react';
import { LOBBY, type PortalLayout } from '../../data/lobbyLayout';
import type { RoomDefinition } from '../../types/museum';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';
import { TextPanel, type TextLine } from '../TextPanel';

const { radius, door } = LOBBY;
const { width, height, depth } = door;
const FACE_INWARDS: [number, number, number] = [0, Math.PI, 0];
const sides = [-1, 1];

function Frame({ accent }: { accent: string }) {
  return (
    <group position={[0, 0, radius - 0.2]}>
      {sides.map((s) => (
        <group key={s} position={[s * (width / 2 + 0.25), 0, 0]}>
          <mesh position={[0, (height + 0.3) / 2, 0]}>
            <boxGeometry args={[0.5, height + 0.3, 0.6]} />
            <meshStandardMaterial {...MATERIALS.white} />
          </mesh>
          <mesh position={[-s * 0.2, height / 2, -0.31]}>
            <boxGeometry args={[0.06, height, 0.03]} />
            <Glow color={accent} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, height + 0.25, 0]}>
        <boxGeometry args={[width + 1.3, 0.5, 0.7]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      <mesh position={[0, height + 0.03, -0.31]}>
        <boxGeometry args={[width, 0.05, 0.03]} />
        <Glow color={accent} />
      </mesh>
    </group>
  );
}

/** The short passage from the lobby into the room. */
function Passage({ accent }: { accent: string }) {
  const middle = radius + depth / 2;

  return (
    <group>
      {sides.map((s) => (
        <group key={s}>
          <mesh position={[s * (width / 2 + 0.2), height / 2, middle]}>
            <boxGeometry args={[0.4, height, depth]} />
            <meshStandardMaterial {...MATERIALS.wall} />
          </mesh>
          <mesh position={[s * (width / 2 - 0.01), 0.1, middle]}>
            <boxGeometry args={[0.02, 0.05, depth]} />
            <Glow color={accent} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, height + 0.1, middle]}>
        <boxGeometry args={[width + 0.8, 0.2, depth]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      {[1.2, 2.6].map((z) => (
        <mesh key={z} position={[0, height - 0.02, radius + z]}>
          <boxGeometry args={[width - 0.6, 0.03, 0.12]} />
          <Glow color="#dbeafe" />
        </mesh>
      ))}

    </group>
  );
}

export function Portal({ layout, room }: { layout: PortalLayout; room: RoomDefinition }) {
  const { accent, bearing } = layout;
  const lines = useMemo<TextLine[]>(
    () => [
      { text: String(room.number).padStart(2, '0'), size: 0.62, color: accent, weight: 700, tracking: 0.1 },
      { text: room.title.toUpperCase(), size: 0.34, tracking: 0.12 },
    ],
    [room, accent],
  );

  return (
    <group rotation={[0, bearing, 0]}>
      <Frame accent={accent} />
      <Passage accent={accent} />
      <mesh position={[0, height + 1.25, radius - 0.45]}>
        <boxGeometry args={[4.9, 1.35, 0.1]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <TextPanel
        width={4.8}
        height={1.3}
        lines={lines}
        position={[0, height + 1.25, radius - 0.52]}
        rotation={FACE_INWARDS}
      />
      <pointLight position={[0, height - 0.5, radius - 1.2]} intensity={14} distance={9} color={accent} />
    </group>
  );
}
