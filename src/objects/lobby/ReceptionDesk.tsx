import { deskSegments, LOBBY } from '../../data/lobbyLayout';
import { ContactShadow } from '../ContactShadow';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';
import { TextPanel, type TextLine } from '../TextPanel';

const { x, z, depth, height, radius } = LOBBY.desk;
const segments = deskSegments();
const facing = Math.atan2(-x, -z);

const sign: TextLine[] = [
  { text: 'RECEPTION', size: 0.2, tracking: 0.3 },
  { text: 'Five galleries open today', size: 0.12, color: '#a5f3fc', weight: 400 },
];

export function ReceptionDesk() {
  return (
    <group>
      {segments.map((s) => (
        <group key={s.rotationY} position={[s.x, 0, s.z]} rotation={[0, s.rotationY, 0]}>
          <ContactShadow width={s.width * 1.6} depth={depth * 1.9} />
          <mesh position={[0, (height - 0.1) / 2, 0]}>
            <boxGeometry args={[s.width, height - 0.1, depth - 0.2]} />
            <meshStandardMaterial {...MATERIALS.white} />
          </mesh>
          <mesh position={[0, height - 0.05, 0]}>
            <boxGeometry args={[s.width + 0.06, 0.1, depth]} />
            <meshStandardMaterial {...MATERIALS.dark} />
          </mesh>
          {[0.1, height - 0.2].map((y) => (
            <mesh key={y} position={[0, y, (depth - 0.2) / 2 + 0.005]}>
              <boxGeometry args={[s.width, 0.025, 0.01]} />
              <Glow color="#22d3ee" />
            </mesh>
          ))}
        </group>
      ))}

      {/* Mounted on the front of the counter, so it never covers the guide or other signs. */}
      <group position={[x, 0, z]} rotation={[0, facing, 0]}>
        <group position={[0, 0.55, radius + depth / 2]}>
          <mesh>
            <boxGeometry args={[1.5, 0.46, 0.04]} />
            <meshStandardMaterial {...MATERIALS.dark} />
          </mesh>
          <TextPanel width={1.42} height={0.42} lines={sign} resolution={300} position={[0, 0, 0.025]} />
        </group>
      </group>
    </group>
  );
}
