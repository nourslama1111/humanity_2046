import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { AdditiveBlending, DoubleSide, type Group } from 'three';
import { LOBBY } from '../../data/lobbyLayout';
import { ContactShadow } from '../ContactShadow';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';

const { pedestalRadius, pedestalHeight, stepRadius, stepHeight } = LOBBY.globe;
const GLOBE_RADIUS = 1.25;
const CENTRE_Y = 2.5;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Points spread evenly over a sphere, kept where a wave pattern suggests land masses. */
function landPoints(): Float32Array {
  const points: number[] = [];
  const total = 5200;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < total; i++) {
    const y = 1 - (2 * (i + 0.5)) / total;
    const ring = Math.sqrt(1 - y * y);
    const x = Math.cos(golden * i) * ring;
    const z = Math.sin(golden * i) * ring;
    const pattern =
      Math.sin(3.1 * x + 1.7 * y) +
      Math.sin(2.7 * y - 3.3 * z + 1) +
      Math.sin(3.7 * z + 2.2 * x + 2) +
      0.5 * Math.sin(7 * (x - y + z));
    if (pattern > 0.65) points.push(x * GLOBE_RADIUS, y * GLOBE_RADIUS, z * GLOBE_RADIUS);
  }
  return new Float32Array(points);
}

function Pedestal() {
  const rings = [
    { y: stepHeight, at: stepRadius },
    { y: pedestalHeight, at: pedestalRadius - 0.15 },
    { y: pedestalHeight + 0.01, at: 0.9 },
  ];

  return (
    <group>
      <ContactShadow width={stepRadius * 2.5} />
      <mesh position={[0, stepHeight / 2, 0]}>
        <cylinderGeometry args={[stepRadius, stepRadius, stepHeight, 96]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <mesh position={[0, pedestalHeight / 2, 0]}>
        <cylinderGeometry args={[pedestalRadius - 0.15, pedestalRadius, pedestalHeight, 64]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      {rings.map(({ y, at }) => (
        <mesh key={at} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[at, 0.025, 8, 96]} />
          <Glow color="#22d3ee" />
        </mesh>
      ))}
    </group>
  );
}

export function HoloGlobe() {
  const globe = useRef<Group>(null);
  const orbits = useRef<Group>(null);
  const positions = useMemo(landPoints, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (globe.current) globe.current.rotation.y += delta * 0.14;
    if (orbits.current) orbits.current.rotation.y -= delta * 0.09;
  });

  return (
    <group>
      <Pedestal />

      {/* Projection beam */}
      <mesh position={[0, (pedestalHeight + CENTRE_Y) / 2, 0]}>
        <cylinderGeometry args={[GLOBE_RADIUS * 0.85, 0.85, CENTRE_Y - pedestalHeight, 48, 1, true]} />
        <Glow color="#0ea5e9" transparent opacity={0.07} side={DoubleSide} depthWrite={false} blending={AdditiveBlending} />
      </mesh>

      <group position={[0, CENTRE_Y, 0]} rotation={[0, 0, 0.35]}>
        <group ref={globe}>
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial size={0.032} color="#8ef4ff" toneMapped={false} />
          </points>
          <mesh>
            <sphereGeometry args={[GLOBE_RADIUS * 0.99, 24, 16]} />
            <Glow color="#2563eb" wireframe transparent opacity={0.2} depthWrite={false} />
          </mesh>
        </group>
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 0.96, 48, 32]} />
          <Glow color="#1d4ed8" transparent opacity={0.16} depthWrite={false} blending={AdditiveBlending} />
        </mesh>
        <group ref={orbits}>
          {[
            { at: 1.6, tilt: 1.35, color: '#67e8f9' },
            { at: 1.75, tilt: 1.9, color: '#a78bfa' },
          ].map(({ at, tilt, color }) => (
            <mesh key={at} rotation={[tilt, 0, 0]}>
              <torusGeometry args={[at, 0.008, 8, 128]} />
              <Glow color={color} />
            </mesh>
          ))}
        </group>
      </group>

      <pointLight position={[0, CENTRE_Y, 0]} intensity={30} distance={14} color="#38bdf8" />
    </group>
  );
}
