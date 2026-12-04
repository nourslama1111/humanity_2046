import { useMemo } from 'react';
import type { ExhibitDefinition } from '../../types/museum';
import { Glow } from '../Glow';
import { TextPanel, type TextLine } from '../TextPanel';

interface PlaqueProps {
  exhibit: ExhibitDefinition;
  accent: string;
  width?: number;
  height?: number;
}

/** The description card of one exhibit. Faces +Z. */
export function Plaque({ exhibit, accent, width = 2, height = 1.5 }: PlaqueProps) {
  // Lettering shrinks with the card so the same layout fits the smaller lectern.
  const scale = width / 2;
  const lines = useMemo<TextLine[]>(
    () => [
      { text: exhibit.period, size: 0.07 * scale, color: accent, tracking: 0.15 },
      { text: exhibit.title, size: 0.12 * scale, weight: 700, wrap: true },
      { text: exhibit.description, size: 0.078 * scale, color: '#dbe4f5', weight: 400, wrap: true },
    ],
    [exhibit, accent, scale],
  );

  return (
    <group>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#060b1a" />
      </mesh>
      <mesh position={[0, height / 2 - 0.02, 0.005]}>
        <planeGeometry args={[width, 0.03]} />
        <Glow color={accent} />
      </mesh>
      <TextPanel width={width - 0.16} height={height - 0.1} lines={lines} align="left" resolution={340} position={[0, 0, 0.01]} />
    </group>
  );
}
