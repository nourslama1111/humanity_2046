import type { ThreeEvent } from '@react-three/fiber';
import { roverPlate } from '../../../data/anomalies';
import { TextPanel, type TextLine } from '../../TextPanel';

const lines: TextLine[] = [{ text: roverPlate.text, size: 0.042, color: '#2b1d05', weight: 700 }];

/** The maker's plate on the rover's tail. Faces +Z. */
export function RoverPlate({ onRead }: { onRead?: () => void }) {
  const handlers = onRead && {
    onClick: (event: ThreeEvent<MouseEvent>) => {
      event.stopPropagation();
      // A drag that happens to end on the plate is not a click.
      if (event.delta < 6) onRead();
    },
    onPointerOver: () => void (document.body.style.cursor = 'pointer'),
    onPointerOut: () => void (document.body.style.cursor = ''),
  };

  return (
    <group {...handlers}>
      <mesh>
        <boxGeometry args={[0.52, 0.11, 0.015]} />
        <meshStandardMaterial color="#c9a24a" metalness={0.7} roughness={0.4} emissive="#3d2c08" />
      </mesh>
      <TextPanel width={0.5} height={0.09} lines={lines} resolution={900} position={[0, 0, 0.009]} />
    </group>
  );
}
