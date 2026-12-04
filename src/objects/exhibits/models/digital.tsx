import { useMemo, useRef } from 'react';
import { DoubleSide, Quaternion, Vector3, type Group } from 'three';
import { useAnimation } from '../../animation';
import { Glow } from '../../Glow';
import { MATERIALS } from '../../materials';
import type { ModelProps } from './types';

/** A small companion robot that looks around and waves. */
export function RobotModel({ accent }: ModelProps) {
  const head = useRef<Group>(null);
  const arm = useRef<Group>(null);
  useAnimation((t) => {
    if (head.current) head.current.rotation.y = Math.sin(t * 0.7) * 0.5;
    if (arm.current) arm.current.rotation.z = 2.4 + Math.sin(t * 3) * 0.25;
  });

  return (
    <group>
      {[-0.13, 0.13].map((x) => (
        <mesh key={x} position={[x, 0.17, 0]}>
          <capsuleGeometry args={[0.07, 0.2, 6, 12]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
      ))}
      <mesh position={[0, 0.58, 0]}>
        <capsuleGeometry args={[0.22, 0.22, 8, 20]} />
        <meshStandardMaterial {...MATERIALS.white} />
      </mesh>
      <mesh position={[0, 0.62, 0.215]}>
        <circleGeometry args={[0.06, 24]} />
        <Glow color={accent} />
      </mesh>
      <group ref={head} position={[0, 1.05, 0]}>
        <mesh>
          <sphereGeometry args={[0.19, 32, 24]} />
          <meshStandardMaterial {...MATERIALS.white} />
        </mesh>
        <mesh position={[0, 0.01, 0.15]}>
          <boxGeometry args={[0.24, 0.09, 0.06]} />
          <meshStandardMaterial {...MATERIALS.dark} />
        </mesh>
        {[-0.06, 0.06].map((x) => (
          <mesh key={x} position={[x, 0.01, 0.182]}>
            <circleGeometry args={[0.022, 16]} />
            <Glow color={accent} />
          </mesh>
        ))}
      </group>
      <mesh position={[-0.3, 0.55, 0]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.05, 0.28, 6, 10]} />
        <meshStandardMaterial {...MATERIALS.metal} />
      </mesh>
      <group ref={arm} position={[0.25, 0.72, 0]} rotation={[0, 0, 2.4]}>
        <mesh position={[0, -0.18, 0]}>
          <capsuleGeometry args={[0.05, 0.28, 6, 10]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
      </group>
    </group>
  );
}

const up = new Vector3(0, 1, 0);

/** Linked nodes: a communication network. */
export function NetworkModel({ accent, secondary }: ModelProps) {
  const group = useRef<Group>(null);
  useAnimation((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.3;
  });

  const { nodes, links } = useMemo(() => {
    const points = Array.from({ length: 12 }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / 12;
      const r = Math.sqrt(1 - y * y);
      return new Vector3(Math.cos(i * 2.4) * r, y, Math.sin(i * 2.4) * r).multiplyScalar(0.55);
    });
    const pairs = points.flatMap((a, i) =>
      points.slice(i + 1).filter((b) => a.distanceTo(b) < 0.62).map((b) => {
        const direction = b.clone().sub(a);
        return {
          middle: a.clone().add(b).multiplyScalar(0.5),
          length: direction.length(),
          turn: new Quaternion().setFromUnitVectors(up, direction.normalize()),
        };
      }),
    );
    return { nodes: points, links: pairs };
  }, []);

  return (
    <group ref={group} position={[0, 0.7, 0]}>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <Glow color={i % 3 ? accent : secondary} />
        </mesh>
      ))}
      {links.map(({ middle, length, turn }, i) => (
        <mesh key={i} position={middle} quaternion={turn}>
          <cylinderGeometry args={[0.006, 0.006, length, 5]} />
          <Glow color="#64748b" />
        </mesh>
      ))}
    </group>
  );
}

/** Floating lesson screens above an open tablet. */
export function LearningModel({ accent, secondary }: ModelProps) {
  const screens = useRef<Group>(null);
  useAnimation((t) => {
    screens.current?.children.forEach((screen, i) => {
      screen.position.y = 0.75 + (i % 2) * 0.2 + Math.sin(t * 1.4 + i * 2) * 0.05;
    });
  });

  return (
    <group>
      <mesh position={[0, 0.04, 0.1]} rotation={[-0.15, 0, 0]}>
        <boxGeometry args={[0.8, 0.04, 0.5]} />
        <meshStandardMaterial {...MATERIALS.dark} />
      </mesh>
      <group ref={screens}>
        {[-0.42, 0, 0.42].map((x, i) => (
          <group key={x} position={[x, 0.75, -0.1]} rotation={[0, -x * 0.7, 0]}>
            <mesh>
              <planeGeometry args={[0.38, 0.28]} />
              <Glow color={i === 1 ? secondary : accent} transparent opacity={0.3} side={DoubleSide} />
            </mesh>
            {[0.07, 0, -0.07].map((y, row) => (
              <mesh key={y} position={[-0.03 * row, y, 0.005]}>
                <planeGeometry args={[0.28 - row * 0.06, 0.025]} />
                <Glow color="#ffffff" side={DoubleSide} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}
