import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { AdditiveBlending, DoubleSide, Vector3, type Group, type Mesh } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';
import { TextPanel, type TextLine } from '../../TextPanel';
import { usePresence } from './usePresence';

const greeting: TextLine[] = [
  { text: 'AUTONOMOUS ASSISTANT', size: 0.07, color: '#7dd3fc', tracking: 0.2 },
  { text: 'Welcome. Ask me about anything we have preserved.', size: 0.085, weight: 400, wrap: true },
];
const abilities: TextLine[] = [
  { text: 'LANGUAGES', size: 0.07, color: '#c084fc', tracking: 0.2 },
  { text: 'Translate · Teach · Plan · Guide', size: 0.085, weight: 400, wrap: true },
];

const panels = [
  { x: -1.05, lines: greeting, color: '#0ea5e9' },
  { x: 1.05, lines: abilities, color: '#a855f7' },
];

/** The assistant's holographic presence. It turns to face an approaching visitor. */
export function AssistantHologram() {
  const body = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const rings = useRef<Group>(null);
  const presence = usePresence(body);
  const position = useRef(new Vector3());

  useFrame(({ camera }) => {
    const group = body.current;
    if (!group?.parent) return;
    // Direction to the visitor, measured in the room's own frame.
    const local = group.parent.worldToLocal(position.current.copy(camera.position));
    const facing = Math.atan2(-local.x, -local.z);
    group.rotation.y = facing * presence.current;
  });

  useAnimation((t, delta) => {
    core.current?.scale.setScalar(1 + presence.current * 0.15 + Math.sin(t * 3) * 0.04 * (0.4 + presence.current));
    rings.current?.children.forEach((ring, i) => {
      ring.rotation.x += delta * (0.25 + i * 0.15) * (1 + presence.current);
      ring.rotation.y += delta * 0.2;
    });
  });

  return (
    <group>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.55, 0.7, 0.3, 48]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.7, 0.45, 1.1, 48, 1, true]} />
        <Glow color="#2563eb" transparent opacity={0.1} side={DoubleSide} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      <group ref={body}>
        <group position={[0, 1.55, 0]}>
          <mesh ref={core}>
            <sphereGeometry args={[0.24, 32, 24]} />
            <Glow color="#bae6fd" />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.42, 1]} />
            <Glow color="#38bdf8" wireframe transparent opacity={0.6} />
          </mesh>
          <group ref={rings}>
            {['#38bdf8', '#c084fc', '#ffffff'].map((color, i) => (
              <mesh key={color} rotation={[i * 1.1, i * 0.7, 0]}>
                <torusGeometry args={[0.56 + i * 0.08, 0.008, 8, 96]} />
                <Glow color={color} />
              </mesh>
            ))}
          </group>
        </group>
        {panels.map(({ x, lines, color }) => (
          // Turned half round so the text faces the entrance.
          <group key={x} position={[x, 1.45, -0.25]} rotation={[0, Math.PI + x * 0.35, 0]}>
            <mesh>
              <planeGeometry args={[0.85, 0.6]} />
              <Glow color={color} transparent opacity={0.16} side={DoubleSide} depthWrite={false} />
            </mesh>
            <TextPanel width={0.8} height={0.55} lines={lines} resolution={400} position={[0, 0, 0.005]} />
          </group>
        ))}
      </group>
    </group>
  );
}
