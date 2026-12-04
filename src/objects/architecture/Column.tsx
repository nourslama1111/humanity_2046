import { columnBearings, LOBBY } from '../../data/lobbyLayout';
import { ContactShadow } from '../ContactShadow';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';

const { height, columns } = LOBBY;
const { radius, ring } = columns;
const collarHeights = [0.9, 4.6, height - 1.4];

function Column() {
  return (
    <group>
      <ContactShadow width={2.2} />
      {/* Base and capital */}
      {[0.2, height - 0.3].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[radius + 0.13, radius + 0.13, 0.4, 32]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
      ))}
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[radius * 0.82, radius, height, 24]} />
        <meshStandardMaterial {...MATERIALS.white} />
      </mesh>
      {collarHeights.map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.05, 8, 48]} />
          <Glow color="#38bdf8" />
        </mesh>
      ))}
      {/* Light slot facing the centre of the hall. */}
      <mesh position={[0, height / 2, -radius * 0.93]}>
        <boxGeometry args={[0.07, height - 2.2, 0.04]} />
        <Glow color="#22d3ee" />
      </mesh>
    </group>
  );
}

export function Columns() {
  return (
    <>
      {columnBearings.map((bearing) => (
        <group key={bearing} rotation={[0, bearing, 0]}>
          <group position={[0, 0, ring]}>
            <Column />
          </group>
        </group>
      ))}
    </>
  );
}
