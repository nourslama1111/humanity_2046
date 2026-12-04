import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { RoomTheme } from '../../data/roomThemes';
import { reducedMotion } from '../../objects/animation';
import { exhibitModels } from '../../objects/exhibits/registry';
import { Glow } from '../../objects/Glow';
import { centrepieces } from '../../scenes/rooms/centrepieces';
import { useGameStore } from '../../store/gameStore';
import type { ExhibitDefinition } from '../../types/museum';

/** Shows the same 3D component that stands in the room, so every exhibit has a close-up. */
export function CloseUpScene({ exhibit, theme }: { exhibit: ExhibitDefinition; theme: RoomTheme }) {
  const isCentrepiece = exhibit.model === 'centerpiece';
  const Model = exhibit.model === 'centerpiece' ? null : exhibitModels[exhibit.model];
  const Centrepiece = centrepieces[exhibit.roomId];
  const discover = useGameStore((s) => s.discover);
  // The rover holds a detail to be read, so it is not turned automatically.
  const holdStill = exhibit.id === 'mars-rover';
  const discRadius = isCentrepiece ? 1.8 : 0.85;

  return (
    <>
      <hemisphereLight args={['#dbe7ff', '#101830', 1.1]} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <directionalLight position={[-4, 3, -4]} intensity={1.1} color={theme.accent} />
      <Environment resolution={64} frames={1}>
        <color attach="background" args={['#101830']} />
        <Lightformer position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 8, 1]} intensity={2} />
        <Lightformer position={[-5, 1, 0]} rotation={[0, Math.PI / 2, 0]} scale={[6, 2, 1]} intensity={2} color={theme.accent} />
      </Environment>

      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[discRadius, discRadius + 0.05, 0.1, 64]} />
        <meshStandardMaterial color="#111a33" roughness={0.35} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[discRadius, 0.008, 8, 96]} />
        <Glow color={theme.accent} />
      </mesh>

      {Model ? <Model accent={theme.accent} secondary={theme.secondary} /> : <Centrepiece onExamine={discover} />}

      <OrbitControls
        target={[0, isCentrepiece ? 1.15 : 0.65, 0]}
        enablePan={false}
        autoRotate={!reducedMotion && !holdStill}
        autoRotateSpeed={1}
        minDistance={isCentrepiece ? 2.5 : 1.4}
        maxDistance={isCentrepiece ? 8 : 4.5}
        maxPolarAngle={Math.PI * 0.52}
      />
    </>
  );
}
