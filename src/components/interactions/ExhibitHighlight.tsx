import { useMemo, useRef } from 'react';
import { BufferGeometry, Float32BufferAttribute, type LineBasicMaterial } from 'three';
import { interactables, type HitVolume } from '../../data/interactables';
import { useAnimation } from '../../objects/animation';
import { useGameStore } from '../../store/gameStore';

/** The twelve little corner marks of a box, as line segments. */
function cornerBrackets([width, height, depth]: HitVolume['size']): BufferGeometry {
  const half = [width / 2 + 0.04, height / 2 + 0.04, depth / 2 + 0.04] as const;
  const points: number[] = [];
  for (const x of [-1, 1]) {
    for (const y of [-1, 1]) {
      for (const z of [-1, 1]) {
        const corner = [x * half[0], y * half[1], z * half[2]];
        [x, y, z].forEach((sign, axis) => {
          const end = [...corner];
          end[axis]! -= sign * Math.min(0.3, half[axis]! * 0.6);
          points.push(...corner, ...end);
        });
      }
    }
  }
  return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(points, 3));
}

function Frame({ volume }: { volume: HitVolume }) {
  const material = useRef<LineBasicMaterial>(null);
  const geometry = useMemo(() => cornerBrackets(volume.size), [volume]);

  useAnimation((time) => {
    if (material.current) material.current.opacity = 0.75 + Math.sin(time * 5) * 0.25;
  });

  return (
    <group position={volume.position} rotation={[0, volume.rotationY, 0]}>
      {/* A faint wash inside the corners makes the target unmistakable. */}
      <mesh>
        <boxGeometry args={volume.size} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.06} depthWrite={false} toneMapped={false} />
      </mesh>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial ref={material} color="#67e8f9" transparent toneMapped={false} />
      </lineSegments>
    </group>
  );
}

/** Glowing corners around the installation and description being looked at. */
export function ExhibitHighlight() {
  const focused = useGameStore((s) => (s.phase === 'playing' ? s.focusedId : null));
  const target = interactables.find((i) => i.id === focused);

  return target?.volumes.map((volume) => <Frame key={volume.position.join()} volume={volume} />);
}
