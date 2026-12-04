import type { ThreeElements } from '@react-three/fiber';

/** An unlit material that keeps its full colour, for light strips and holograms. */
export function Glow(props: ThreeElements['meshBasicMaterial']) {
  return <meshBasicMaterial toneMapped={false} {...props} />;
}
