import { Environment, Lightformer } from '@react-three/drei';

export function LobbyLighting() {
  return (
    <>
      <hemisphereLight args={['#bcd4ff', '#0a1030', 0.75]} />
      <directionalLight position={[4, 9, 6]} intensity={0.6} color="#e0ecff" />
      <pointLight position={[0, 8.5, 0]} intensity={90} distance={26} color="#60a5fa" />

      {/* Reflections for metal surfaces, generated in the scene rather than loaded from a file. */}
      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#050a1c']} />
        <Lightformer position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 8, 1]} intensity={2} color="#cfe3ff" />
        <Lightformer position={[-6, 1, 0]} rotation={[0, Math.PI / 2, 0]} scale={[8, 1.5, 1]} intensity={2} color="#22d3ee" />
        <Lightformer position={[6, 1, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[8, 1.5, 1]} intensity={2} color="#3b82f6" />
        <Lightformer position={[0, 2, -6]} scale={[8, 2, 1]} intensity={1} color="#a78bfa" />
      </Environment>
    </>
  );
}
