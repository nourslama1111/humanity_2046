import { useFrame, type RootState } from '@react-three/fiber';

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** useFrame for decorative movement, which stays still for people who ask for less motion. */
export function useAnimation(animate: (time: number, delta: number, state: RootState) => void) {
  useFrame((state, delta) => {
    if (!reducedMotion) animate(state.clock.elapsedTime, delta, state);
  });
}
