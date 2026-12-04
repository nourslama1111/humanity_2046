import { Glow } from '../Glow';
import { MATERIALS } from '../materials';
import { TextPanel, type TextLine } from '../TextPanel';

const lines: TextLine[] = [
  { text: 'MUSEUM INFORMATION', size: 0.11, color: '#7dd3fc', tracking: 0.2 },
  { text: 'Exhibition rooms: 5', size: 0.13 },
  { text: 'Visitor · Archive · Statistics', size: 0.075, color: '#94a3b8', weight: 400 },
];

export function InfoScreen() {
  return (
    <group position={[0, 1.7, 0]}>
      <mesh>
        <boxGeometry args={[1.7, 1.1, 0.08]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <mesh position={[0, 0.5, 0.045]}>
        <planeGeometry args={[1.56, 0.015]} />
        <Glow color="#38bdf8" />
      </mesh>
      <TextPanel width={1.55} height={0.8} lines={lines} resolution={320} position={[0, -0.02, 0.05]} />
    </group>
  );
}
