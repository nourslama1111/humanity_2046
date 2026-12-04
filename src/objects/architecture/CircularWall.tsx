import { DoubleSide } from 'three';
import { LOBBY, wallArcs } from '../../data/lobbyLayout';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';

const { radius, height, door } = LOBBY;
const arcs = wallArcs();
const fullCircle: [number, number][] = [[0, Math.PI * 2]];

/** Light bands that run round the hall. Those below door height stop at each doorway. */
const bands = [
  { y: 0.12, thickness: 0.07, color: '#22d3ee' },
  { y: 3.2, thickness: 0.025, color: '#1d4ed8' },
  { y: 6.9, thickness: 0.04, color: '#3b82f6' },
  { y: 9.5, thickness: 0.1, color: '#22d3ee' },
];

interface ArcGeometryProps {
  start: number;
  end: number;
  height: number;
  radius?: number;
}

function ArcGeometry({ start, end, height: tall, radius: at = radius }: ArcGeometryProps) {
  return <cylinderGeometry args={[at, at, tall, Math.ceil((end - start) * 32), 1, true, start, end - start]} />;
}

export function CircularWall() {
  return (
    <group>
      {arcs.map(([start, end]) => (
        <mesh key={start} position={[0, door.height / 2, 0]}>
          <ArcGeometry start={start} end={end} height={door.height} />
          <meshStandardMaterial {...MATERIALS.wall} side={DoubleSide} />
        </mesh>
      ))}
      {/* Continuous wall above the doorways. */}
      <mesh position={[0, (height + door.height) / 2, 0]}>
        <ArcGeometry start={0} end={Math.PI * 2} height={height - door.height} />
        <meshStandardMaterial {...MATERIALS.wall} side={DoubleSide} />
      </mesh>

      {bands.flatMap(({ y, thickness, color }) =>
        (y < door.height ? arcs : fullCircle).map(([start, end]) => (
          <mesh key={`${y}-${start}`} position={[0, y, 0]}>
            <ArcGeometry start={start} end={end} height={thickness} radius={radius - 0.03} />
            <Glow color={color} side={DoubleSide} />
          </mesh>
        )),
      )}
    </group>
  );
}
