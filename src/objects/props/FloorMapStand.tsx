import { MATERIALS } from '../materials';
import { TextPanel, type TextLine } from '../TextPanel';

const caption: TextLine[] = [
  { text: 'FLOOR PLAN', size: 0.1, color: '#4a3b23', tracking: 0.25 },
  { text: 'archive loan', size: 0.06, color: '#6b5a3c', weight: 400 },
];

// Room outlines on the paper, too faded to count from a distance.
const sectors = [0, 1, 2, 3, 4, 5].map((i) => (i / 6) * Math.PI * 2);

/** A paper map in an old wooden frame: the one thing in the hall that is not new. */
export function FloorMapStand() {
  return (
    <group>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, 0.5, 0]}>
          <boxGeometry args={[0.07, 1, 0.07]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
      ))}
      <mesh position={[0, 1.45, -0.04]}>
        <boxGeometry args={[1.7, 1.2, 0.07]} />
        <meshStandardMaterial color="#5a3d22" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <planeGeometry args={[1.52, 1.02]} />
        <meshStandardMaterial color="#cdbb92" roughness={1} />
      </mesh>
      <group position={[0, 1.37, 0.004]}>
        <mesh>
          <ringGeometry args={[0.1, 0.108, 32]} />
          <meshBasicMaterial color="#5f4d2f" />
        </mesh>
        {sectors.map((angle) => (
          <mesh key={angle} position={[Math.sin(angle) * 0.27, Math.cos(angle) * 0.27, 0]}>
            <planeGeometry args={[0.16, 0.12]} />
            <meshBasicMaterial color={angle === Math.PI ? '#8d7a55' : '#a8956c'} />
          </mesh>
        ))}
      </group>
      <TextPanel width={1.2} height={0.24} lines={caption} resolution={300} position={[0, 1.82, 0.006]} />
    </group>
  );
}
