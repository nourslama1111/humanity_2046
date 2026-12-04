import { LOBBY, SEALED_BEARING } from '../../data/lobbyLayout';

const { radius, door } = LOBBY;

/** The short, bare passage behind the sealed panel. */
export function SecretPassage() {
  const middle = radius + door.depth / 2;

  return (
    <group rotation={[0, SEALED_BEARING, 0]}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (door.width / 2 + 0.2), door.height / 2, middle]}>
          <boxGeometry args={[0.4, door.height, door.depth]} />
          <meshStandardMaterial color="#2b2621" roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, door.height + 0.1, middle]}>
        <boxGeometry args={[door.width + 0.8, 0.2, door.depth]} />
        <meshStandardMaterial color="#141110" roughness={1} />
      </mesh>
    </group>
  );
}
