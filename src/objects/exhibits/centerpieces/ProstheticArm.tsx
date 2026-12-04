import { useRef } from 'react';
import type { Group } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';

const ACCENT = '#2dd4bf';

function Joint({ radius }: { radius: number }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius, 32, 24]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 1.04, 0.012, 8, 48]} />
        <Glow color={ACCENT} />
      </mesh>
    </group>
  );
}

/** A limb segment rising from its joint, with a white shell and a lit seam. */
function Segment({ length, radius }: { length: number; radius: number }) {
  return (
    <group position={[0, length / 2, 0]}>
      <mesh>
        <cylinderGeometry args={[radius * 0.75, radius, length * 0.82, 24]} />
        <meshStandardMaterial {...MATERIALS.white} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[radius * 0.4, radius * 0.4, length, 12]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <mesh position={[0, 0, -radius * 0.9]}>
        <boxGeometry args={[0.018, length * 0.55, 0.02]} />
        <Glow color={ACCENT} />
      </mesh>
    </group>
  );
}

function Finger({ x, length, register }: { x: number; length: number; register: (g: Group | null) => void }) {
  return (
    <group position={[x, 0.26, 0]}>
      <mesh position={[0, length / 2, 0]}>
        <capsuleGeometry args={[0.032, length - 0.05, 6, 10]} />
        <meshStandardMaterial {...MATERIALS.white} />
      </mesh>
      <group ref={register} position={[0, length + 0.01, 0]}>
        <mesh position={[0, length * 0.4, 0]}>
          <capsuleGeometry args={[0.028, length * 0.65, 6, 10]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
        <mesh position={[0, length * 0.8, 0]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <Glow color={ACCENT} />
        </mesh>
      </group>
    </group>
  );
}

/** The intelligent prosthetic arm, slowly flexing as if being tried by its wearer. */
export function ProstheticArm() {
  const turntable = useRef<Group>(null);
  const forearm = useRef<Group>(null);
  const wrist = useRef<Group>(null);
  const tips = useRef<(Group | null)[]>([]);

  useAnimation((t) => {
    if (turntable.current) turntable.current.rotation.y = Math.sin(t * 0.25) * 0.8;
    if (forearm.current) forearm.current.rotation.x = -0.65 + Math.sin(t * 0.8) * 0.18;
    if (wrist.current) wrist.current.rotation.y = Math.sin(t * 0.6) * 0.6;
    tips.current.forEach((tip, i) => {
      if (tip) tip.rotation.x = -0.45 - Math.sin(t * 1.5 - i * 0.35) * 0.4;
    });
  });

  return (
    // Kept low enough not to cover the room heading when seen from the doorway.
    <group scale={0.9}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.38, 0.5, 0.24, 40]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <group ref={turntable} position={[0, 0.34, 0]}>
        <Joint radius={0.17} />
        <group rotation={[0.28, 0, 0]}>
          <Segment length={0.8} radius={0.17} />
          <group position={[0, 0.82, 0]}>
            <Joint radius={0.14} />
            <group ref={forearm} rotation={[-0.65, 0, 0]}>
              <Segment length={0.72} radius={0.135} />
              <group ref={wrist} position={[0, 0.74, 0]}>
                <Joint radius={0.085} />
                <mesh position={[0, 0.16, 0]}>
                  <boxGeometry args={[0.3, 0.24, 0.09]} />
                  <meshStandardMaterial {...MATERIALS.white} />
                </mesh>
                <mesh position={[0, 0.16, -0.05]}>
                  <circleGeometry args={[0.045, 24]} />
                  <Glow color={ACCENT} side={2} />
                </mesh>
                {[-0.11, -0.037, 0.037, 0.11].map((x, i) => (
                  <Finger key={x} x={x} length={i === 0 || i === 3 ? 0.14 : 0.17} register={(g) => (tips.current[i] = g)} />
                ))}
                <group position={[0.15, -0.14, 0]} rotation={[0, 0, -0.8]}>
                  <Finger x={0} length={0.12} register={(g) => (tips.current[4] = g)} />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
