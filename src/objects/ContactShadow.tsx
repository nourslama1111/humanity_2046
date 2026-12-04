import { CanvasTexture } from 'three';

function softDisc() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d')!;
  const gradient = context.createRadialGradient(64, 64, 8, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(0,0,0,0.75)');
  gradient.addColorStop(0.55, 'rgba(0,0,0,0.4)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
}

let texture: CanvasTexture | null = null;

/**
 * A soft shadow under an object. It grounds things like a real shadow would, at almost
 * no cost, in rooms whose ceilings rule out a single shadow-casting sun.
 */
export function ContactShadow({ width, depth = width, y = 0.016 }: { width: number; depth?: number; y?: number }) {
  texture ??= softDisc();

  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
      <planeGeometry args={[width, depth]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
    </mesh>
  );
}
