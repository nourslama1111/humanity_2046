import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import { Color, Object3D, type Group, type InstancedMesh } from 'three';
import { reducedMotion } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';
import { usePresence } from './usePresence';

const COUNT = 96;
const palette = ['#fbbf24', '#f472b6', '#38bdf8', '#a78bfa', '#34d399', '#ffffff'];
const dummy = new Object3D();

/**
 * A sphere of knowledge ringed by floating books. As a visitor approaches, the rings
 * open outwards and quicken.
 */
export function DigitalLibrary() {
  const root = useRef<Group>(null);
  const books = useRef<InstancedMesh>(null);
  const globe = useRef<Group>(null);
  const spin = useRef(0);
  const presence = usePresence(root);

  useLayoutEffect(() => {
    const color = new Color();
    for (let i = 0; i < COUNT; i++) books.current?.setColorAt(i, color.set(palette[i % palette.length]!));
    if (books.current?.instanceColor) books.current.instanceColor.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    if (!books.current) return;
    const open = presence.current;
    if (!reducedMotion) spin.current += delta * (0.12 + open * 0.2);
    for (let i = 0; i < COUNT; i++) {
      const shelf = i % 4;
      const angle = (Math.floor(i / 4) / (COUNT / 4)) * Math.PI * 2 + spin.current * (shelf % 2 ? 1 : -1);
      const radius = 1 + open * 0.45 + (shelf % 2) * 0.12;
      dummy.position.set(Math.cos(angle) * radius, 0.55 + shelf * (0.38 + open * 0.07), Math.sin(angle) * radius);
      dummy.rotation.set(0, -angle + Math.PI / 2, 0);
      dummy.updateMatrix();
      books.current.setMatrixAt(i, dummy.matrix);
    }
    books.current.instanceMatrix.needsUpdate = true;
    if (globe.current) {
      globe.current.rotation.y = spin.current * 1.6;
      globe.current.scale.setScalar(1 + open * 0.2);
    }
  });

  return (
    <group ref={root}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.5, 0.65, 0.3, 48]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <group ref={globe} position={[0, 1.25, 0]}>
        <mesh>
          <icosahedronGeometry args={[0.52, 2]} />
          <Glow color="#fcd34d" wireframe />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.3, 32, 24]} />
          <Glow color="#fef3c7" transparent opacity={0.85} />
        </mesh>
      </group>
      <instancedMesh ref={books} args={[undefined, undefined, COUNT]} frustumCulled={false}>
        <boxGeometry args={[0.18, 0.25, 0.035]} />
        <meshBasicMaterial toneMapped={false} transparent opacity={0.85} />
      </instancedMesh>
    </group>
  );
}
