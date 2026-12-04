import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Ray } from 'three';
import { interactables } from '../../data/interactables';
import { museumUnsealed } from '../../data/lobby';
import { useGameStore } from '../../store/gameStore';
import { isRoom06Unlocked } from '../../systems/investigation/progress';
import { findTarget, wallVolumes } from '../../systems/interaction/raycast';
import { ExhibitHighlight } from './ExhibitHighlight';

const walls = wallVolumes(museumUnsealed.colliders);
// Once the wall has opened there is no panel left to examine.
const withoutPanel = interactables.filter((i) => i.id !== 'sealed-panel');

/** Casts a ray from the centre of the view and highlights whatever it finds. */
export function ExhibitInteraction() {
  const ray = useRef(new Ray());

  useFrame(({ camera }) => {
    const state = useGameStore.getState();
    const { phase, focusedId, focus } = state;
    // While a panel is open the focus is left as it was.
    if (phase !== 'playing') return;

    ray.current.origin.copy(camera.position);
    camera.getWorldDirection(ray.current.direction);
    const target = findTarget(ray.current, isRoom06Unlocked(state) ? withoutPanel : interactables, walls);
    if (target !== focusedId) focus(target);
  });

  return <ExhibitHighlight />;
}
