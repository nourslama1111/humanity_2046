import { MeshReflectorMaterial } from '@react-three/drei';
import { LOBBY, portals, SEALED_BEARING } from '../../data/lobbyLayout';
import { useGameStore } from '../../store/gameStore';
import { isRoom06Unlocked } from '../../systems/investigation/progress';
import { Glow } from '../Glow';

const { radius, door, globe } = LOBBY;
const FLAT: [number, number, number] = [-Math.PI / 2, 0, 0];

const inlays = [
  { inner: globe.stepRadius + 0.5, width: 0.05, color: '#1d4ed8' },
  { inner: 8, width: 0.03, color: '#1e3a8a' },
  { inner: radius - 1.6, width: 0.05, color: '#0e7490' },
];

/** What remains of the guide line to the sealed section, as [start, length]. */
const fragments: [number, number][] = [
  [4.4, 1.1],
  [6.1, 0.5],
  [9.4, 0.25],
];

/** A guide line running outwards from the centre along a bearing. */
function GuideLine({ bearing, from, to, color }: { bearing: number; from: number; to: number; color: string }) {
  return (
    <group rotation={[0, bearing, 0]}>
      <mesh position={[0, 0.012, (from + to) / 2]} rotation={FLAT}>
        <planeGeometry args={[0.07, to - from]} />
        <Glow color={color} />
      </mesh>
    </group>
  );
}

export function Floor() {
  const unsealed = useGameStore(isRoom06Unlocked);

  return (
    <group>
      <mesh rotation={FLAT}>
        <circleGeometry args={[radius + door.depth + 0.4, 96]} />
        <MeshReflectorMaterial
          resolution={512}
          mirror={0.5}
          mixBlur={1}
          mixStrength={2.2}
          blur={[300, 90]}
          depthScale={0.6}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.2}
          color="#0a1024"
          roughness={0.75}
          metalness={0.65}
        />
      </mesh>

      {inlays.map(({ inner, width, color }) => (
        <mesh key={inner} position={[0, 0.01, 0]} rotation={FLAT}>
          <ringGeometry args={[inner, inner + width, 128]} />
          <Glow color={color} />
        </mesh>
      ))}

      {portals.map(({ bearing, accent }) => (
        <GuideLine key={bearing} bearing={bearing} from={globe.stepRadius + 0.5} to={radius + 1.5} color={accent} />
      ))}

      {/* A sixth line was laid here once. Most of it has been removed. */}
      {unsealed ? (
        <GuideLine bearing={SEALED_BEARING} from={globe.stepRadius + 0.5} to={radius + 1.5} color="#f59e0b" />
      ) : (
        fragments.map(([from, length]) => (
          <GuideLine key={from} bearing={SEALED_BEARING} from={from} to={from + length} color="#312e81" />
        ))
      )}
    </group>
  );
}
