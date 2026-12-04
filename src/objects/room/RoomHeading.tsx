import { useMemo } from 'react';
import { ROOM } from '../../data/roomLayout';
import type { RoomTheme } from '../../data/roomThemes';
import type { RoomDefinition } from '../../types/museum';
import { Glow } from '../Glow';
import { TextPanel, type TextLine } from '../TextPanel';

const FACE_ENTRANCE: [number, number, number] = [0, Math.PI, 0];

/** Room number, title and introduction on the far wall. */
export function RoomHeading({ room, theme }: { room: RoomDefinition; theme: RoomTheme }) {
  const lines = useMemo<TextLine[]>(
    () => [
      { text: `ROOM ${String(room.number).padStart(2, '0')}  ·  ${theme.period}`, size: 0.22, color: theme.accent, tracking: 0.2 },
      { text: room.title.toUpperCase(), size: 0.6, weight: 700, tracking: 0.08 },
      { text: theme.intro, size: 0.22, color: '#e2e8f0', weight: 400, wrap: true },
    ],
    [room, theme],
  );

  return (
    <group position={[0, 4.4, ROOM.depth - 0.04]} rotation={FACE_ENTRANCE}>
      <mesh>
        <planeGeometry args={[9, 2.7]} />
        <meshBasicMaterial color="#050a18" transparent opacity={0.82} />
      </mesh>
      <mesh position={[0, -1.37, 0.01]}>
        <boxGeometry args={[9, 0.04, 0.02]} />
        <Glow color={theme.accent} />
      </mesh>
      <TextPanel width={8.6} height={2.6} lines={lines} position={[0, 0, 0.02]} />
    </group>
  );
}
