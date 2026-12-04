import { MATERIALS } from '../materials';

const sides = [-1, 1];

/** An open book on a stand, with lines of handwriting. */
export function Guestbook() {
  return (
    <group>
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.06, 0.16, 0.96, 16]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      <group position={[0, 1.02, 0]} rotation={[0.45, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.82, 0.05, 0.54]} />
          <meshStandardMaterial color="#6b2f46" roughness={0.7} />
        </mesh>
        {sides.map((s) => (
          <group key={s} position={[s * 0.19, 0.04, 0]} rotation={[0, 0, -s * 0.05]}>
            <mesh>
              <boxGeometry args={[0.36, 0.035, 0.48]} />
              <meshStandardMaterial color="#f1e7cf" roughness={1} />
            </mesh>
            {[-0.16, -0.09, -0.02, 0.05, 0.12].map((z, i) => (
              <mesh key={z} position={[-0.02 * (i % 2), 0.019, z]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.27 - (i % 3) * 0.05, 0.012]} />
                <meshBasicMaterial color="#4b4a63" />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}
