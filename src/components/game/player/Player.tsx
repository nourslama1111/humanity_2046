import type { LevelDefinition } from '../../../types/world';
import { MouseLook } from './MouseLook';
import { useFirstPersonMovement } from './useFirstPersonMovement';

/** The first-person player: mouse look plus arrow-key walking within a level. */
export function Player({ level }: { level: LevelDefinition }) {
  useFirstPersonMovement(level);
  return <MouseLook />;
}
