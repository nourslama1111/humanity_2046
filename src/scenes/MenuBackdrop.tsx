import { Grid, Sparkles } from '@react-three/drei';
import { ArchiveCore } from '../objects/ArchiveCore';

/** The atmospheric scene behind the main menu. */
export function MenuBackdrop() {
  return (
    <>
      <ambientLight intensity={0.35} color="#8fb4ff" />
      <pointLight position={[5, 4, 2]} intensity={45} color="#22d3ee" />
      <pointLight position={[-5, 2, -2]} intensity={30} color="#8b5cf6" />

      <ArchiveCore position={[3.2, 1.8, 0]} />
      <Sparkles count={140} scale={[18, 8, 14]} position={[0, 2.5, -1]} size={2} speed={0.25} color="#7dd3fc" />

      <Grid
        position={[0, -1, 0]}
        infiniteGrid
        cellSize={0.8}
        cellColor="#10214a"
        sectionSize={4}
        sectionColor="#2563eb"
        fadeDistance={30}
        fadeStrength={1.5}
      />
    </>
  );
}
