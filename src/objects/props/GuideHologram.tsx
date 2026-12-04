import { useRef } from 'react';
import { AdditiveBlending, DoubleSide, type Group, type MeshBasicMaterial } from 'three';
import { useAnimation } from '../animation';
import { useGameStore } from '../../store/gameStore';
import { guideMood } from '../../systems/guide/mood';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';

/** The museum guide: a calm figure of light behind the reception counter. */
export function GuideHologram() {
  const figure = useRef<Group>(null);
  const face = useRef<MeshBasicMaterial>(null);
  const rings = useRef<Group>(null);
  const mood = useGameStore((s) => guideMood(s.discoveredAnomalyIds, s.restrictedQuestions));
  const halo = mood >= 3 ? '#a78bfa' : mood === 2 ? '#818cf8' : '#22d3ee';

  useAnimation((t, delta) => {
    if (rings.current) rings.current.rotation.y += delta * (0.5 + mood * 0.35);
    if (figure.current) figure.current.position.y = Math.sin(t * 1.2) * 0.035;
    // The face drops out for an instant: rarely at first, often once the guide is uneasy.
    if (face.current) face.current.opacity = t % (23 - mood * 6) < 0.12 ? 0.1 : 0.9;
  });

  return (
    <group>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.32, 0.36, 0.12, 32]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.16, 0.3, 1.2, 32, 1, true]} />
        <Glow color="#38bdf8" transparent opacity={0.14} side={DoubleSide} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      <group ref={figure}>
        <mesh position={[0, 1.4, 0]}>
          <capsuleGeometry args={[0.18, 0.24, 8, 24]} />
          <Glow color="#7dd3fc" transparent opacity={0.45} depthWrite={false} />
        </mesh>
        <mesh position={[0, 1.88, 0]}>
          <sphereGeometry args={[0.15, 32, 24]} />
          <Glow ref={face} color="#e0f2fe" transparent opacity={0.9} />
        </mesh>
        <mesh position={[0, 1.88, 0]} rotation={[Math.PI / 2.3, 0, 0]}>
          <torusGeometry args={[0.26, 0.007, 8, 64]} />
          <Glow color={halo} />
        </mesh>
        <group ref={rings} position={[0, 1.4, 0]}>
          {[0.34, 0.42].map((radius, i) => (
            <mesh key={radius} rotation={[1.35 + i * 0.45, 0, i * 0.6]}>
              <torusGeometry args={[radius, 0.004, 6, 72, Math.PI * 1.6]} />
              <Glow color={i ? '#3b82f6' : halo} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
