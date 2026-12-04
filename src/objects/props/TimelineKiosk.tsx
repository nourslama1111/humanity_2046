import { Glow } from '../Glow';
import { MATERIALS } from '../materials';
import { TextPanel, type TextLine } from '../TextPanel';

const lines: TextLine[] = [
  { text: 'TIMELINE', size: 0.13, tracking: 0.25 },
  { text: '2006 – 2046', size: 0.1, color: '#67e8f9' },
];
const markers = [-0.45, -0.15, 0.15, 0.45];

/** A standing display with the four periods marked along a line. */
export function TimelineKiosk() {
  return (
    <group>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.14, 1, 0.14]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.9, 0.06, 0.45]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <group position={[0, 1.4, 0]}>
        <mesh>
          <boxGeometry args={[1.3, 0.8, 0.08]} />
          <meshStandardMaterial {...MATERIALS.dark} />
        </mesh>
        <TextPanel width={1.2} height={0.4} lines={lines} resolution={300} position={[0, 0.13, 0.045]} />
        <mesh position={[0, -0.18, 0.045]}>
          <planeGeometry args={[1.05, 0.012]} />
          <Glow color="#38bdf8" />
        </mesh>
        {markers.map((x, i) => (
          <mesh key={x} position={[x, -0.18, 0.047]}>
            <circleGeometry args={[0.035, 20]} />
            <Glow color={i < 2 ? '#22d3ee' : '#a78bfa'} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
