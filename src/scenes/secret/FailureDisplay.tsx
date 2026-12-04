import { useMemo } from 'react';
import type { FailureRecord } from '../../data/room06';
import { ContactShadow } from '../../objects/ContactShadow';
import { TextPanel, type TextLine } from '../../objects/TextPanel';

/** A record on a rough steel frame. Its front faces +Z. */
export function FailureDisplay({ record }: { record: FailureRecord }) {
  const lines = useMemo<TextLine[]>(
    () => [
      { text: record.year, size: 0.26, color: '#fbbf24', weight: 700 },
      { text: record.title.toUpperCase(), size: 0.1, color: '#f5f0e8', wrap: true, tracking: 0.08 },
    ],
    [record],
  );

  return (
    <group>
      <ContactShadow width={1.9} depth={1} />
      {[-0.68, 0.68].map((x) => (
        <mesh key={x} position={[x, 0.95, -0.05]}>
          <boxGeometry args={[0.08, 1.9, 0.08]} />
          <meshStandardMaterial color="#4b4036" roughness={0.7} metalness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 1.35, 0]}>
        <boxGeometry args={[1.42, 1, 0.07]} />
        <meshStandardMaterial color="#14110e" roughness={0.95} />
      </mesh>
      <TextPanel width={1.32} height={0.9} lines={lines} resolution={300} position={[0, 1.35, 0.04]} />
    </group>
  );
}
