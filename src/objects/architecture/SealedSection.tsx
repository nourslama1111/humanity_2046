import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group, MeshBasicMaterial } from 'three';
import { LOBBY, SEALED_BEARING } from '../../data/lobbyLayout';
import { useGameStore } from '../../store/gameStore';
import { isRoom06Unlocked } from '../../systems/investigation/progress';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';
import { TextPanel, type TextLine } from '../TextPanel';

const { radius, door, openingHalfWidth } = { ...LOBBY, door: LOBBY.door };
// Just in front of the flat panel, which itself stands proud of the curved wall.
const FACE = radius - 0.17;
const SEAM = '#030612';
const FACE_INWARDS: [number, number, number] = [0, Math.PI, 0];

const sign: TextLine[] = [
  { text: '06', size: 0.62, color: '#fbbf24', weight: 700, tracking: 0.1 },
  { text: 'THE HUMAN FAILURE', size: 0.34, color: '#f5e9d3', tracking: 0.12 },
];

/**
 * Where the sixth doorway is. It reads as ordinary panelling, except for a seam, an empty
 * sign bracket and a light that will not stay off, until the evidence is connected.
 */
export function SealedSection() {
  const leak = useRef<MeshBasicMaterial>(null);
  const panel = useRef<Group>(null);
  const unlocked = useGameStore(isRoom06Unlocked);
  // A seal broken in an earlier visit is simply open; one broken now slides away.
  const startsOpen = useRef(unlocked);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (leak.current) {
      const stutter = Math.sin(t * 17) > 0.92 && Math.sin(t * 0.9) > 0.4;
      leak.current.opacity = stutter ? 0.9 : 0.16 + Math.sin(t * 0.7) * 0.06;
    }
    if (panel.current) {
      const target = unlocked ? 0.001 : 1;
      panel.current.scale.y += (target - panel.current.scale.y) * (1 - Math.exp(-1.1 * delta));
      panel.current.visible = panel.current.scale.y > 0.02;
    }
  });

  return (
    <group rotation={[0, SEALED_BEARING, 0]}>
      {/* Hangs from the lintel, so shrinking it raises it like a shutter. */}
      <group position={[0, door.height, 0]}>
        <group ref={panel} scale={[1, startsOpen.current ? 0.001 : 1, 1]}>
          <group position={[0, -door.height, 0]}>
            <mesh position={[0, door.height / 2, radius - 0.06]}>
              <boxGeometry args={[openingHalfWidth * 2 + 0.15, door.height, 0.18]} />
              <meshStandardMaterial {...MATERIALS.wall} color="#1e2c4c" />
            </mesh>
            {[-1, 0, 1].map((s) => (
              <mesh key={s} position={[(s * door.width) / 2, door.height / 2, FACE]}>
                <boxGeometry args={[0.015, door.height, 0.01]} />
                <meshBasicMaterial color={SEAM} />
              </mesh>
            ))}
            <mesh position={[0.5, 0.045, FACE - 0.02]}>
              <boxGeometry args={[2, 0.02, 0.01]} />
              <Glow ref={leak} color="#a78bfa" transparent />
            </mesh>
          </group>
        </group>
      </group>

      <mesh position={[0, door.height, FACE]}>
        <boxGeometry args={[door.width, 0.015, 0.01]} />
        <meshBasicMaterial color={SEAM} />
      </mesh>
      {[-2.2, 2.2].map((x) => (
        <mesh key={x} position={[x, door.height + 1.25, radius - 0.25]}>
          <boxGeometry args={[0.06, 0.5, 0.3]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
      ))}

      {unlocked && (
        <group>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * (openingHalfWidth - 0.05), door.height / 2, radius - 0.3]}>
              <boxGeometry args={[0.1, door.height, 0.12]} />
              <Glow color="#f59e0b" />
            </mesh>
          ))}
          <mesh position={[0, door.height + 1.25, radius - 0.45]}>
            <boxGeometry args={[4.4, 1.35, 0.08]} />
            <meshStandardMaterial color="#1a1511" roughness={1} />
          </mesh>
          <TextPanel width={4.3} height={1.3} lines={sign} position={[0, door.height + 1.25, radius - 0.5]} rotation={FACE_INWARDS} />
          <pointLight position={[0, 3.2, radius - 1]} intensity={18} distance={8} color="#f59e0b" />
        </group>
      )}
    </group>
  );
}
