import { useEffect, useRef } from 'react';
import { useGameStore } from '../../store/gameStore';
import type { MoveInput } from './stepPlayer';

const ARROW_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

/**
 * Tracks the arrow keys, the only movement keys in this game. While the game is being
 * played their default browser action (scrolling) is cancelled.
 */
export function useArrowKeys(): () => MoveInput {
  const pressed = useRef(new Set<string>());

  useEffect(() => {
    const keys = pressed.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!ARROW_KEYS.has(event.code) || useGameStore.getState().phase !== 'playing') return;
      event.preventDefault();
      keys.add(event.code);
    };
    const onKeyUp = (event: KeyboardEvent) => keys.delete(event.code);
    // A key released while the window is unfocused never sends keyup.
    const clear = () => keys.clear();

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clear);
    const unsubscribe = useGameStore.subscribe((state) => {
      if (state.phase !== 'playing' || !state.isPointerLocked) clear();
    });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clear);
      unsubscribe();
    };
  }, []);

  return useRef(() => {
    const axis = (positive: string, negative: string) =>
      Number(pressed.current.has(positive)) - Number(pressed.current.has(negative));
    return { forward: axis('ArrowUp', 'ArrowDown'), strafe: axis('ArrowRight', 'ArrowLeft') };
  }).current;
}
