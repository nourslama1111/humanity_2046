import { PointerLockControls } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useCallback, useEffect, useRef, type ComponentRef } from 'react';
import { useGameStore } from '../../../store/gameStore';
import { releasePointerLock, setPointerLockTarget } from '../../../systems/movement/pointerLock';

/** Mouse rotates the camera. Losing the mouse lock (Esc, Alt+Tab) pauses the game. */
export function MouseLook() {
  const canvas = useThree((s) => s.gl.domElement);
  const phase = useGameStore((s) => s.phase);
  const setPointerLocked = useGameStore((s) => s.setPointerLocked);

  const controls = useRef<ComponentRef<typeof PointerLockControls>>(null);

  // Browsers can report one large, unintended movement just after locking, which
  // would spin the camera. The first movement of each lock is therefore ignored.
  const discardFirstMovement = useCallback(() => {
    const look = controls.current;
    if (!look) return;
    look.pointerSpeed = 0;
    // Added after the controls' own listener, so it runs once they have skipped the event.
    const restore = (event: MouseEvent) => {
      if (!event.movementX && !event.movementY) return;
      look.pointerSpeed = 1;
      document.removeEventListener('mousemove', restore);
    };
    document.addEventListener('mousemove', restore);
  }, []);

  useEffect(() => {
    setPointerLockTarget(canvas);
    return () => {
      releasePointerLock();
      setPointerLockTarget(null);
      setPointerLocked(false);
    };
  }, [canvas, setPointerLocked]);

  useEffect(() => {
    if (phase !== 'playing') releasePointerLock();
  }, [phase]);

  const handleLock = useCallback(() => {
    discardFirstMovement();
    setPointerLocked(true);
  }, [discardFirstMovement, setPointerLocked]);
  const handleUnlock = useCallback(() => {
    setPointerLocked(false);
    useGameStore.getState().pause();
  }, [setPointerLocked]);

  return (
    <PointerLockControls
      ref={controls}
      domElement={canvas}
      // Matches nothing: only the "Click to explore" surface may lock the mouse.
      selector="[data-pointer-lock-auto]"
      // Stops short of straight up and down, as a neck would.
      minPolarAngle={Math.PI * 0.12}
      maxPolarAngle={Math.PI * 0.88}
      onLock={handleLock}
      onUnlock={handleUnlock}
    />
  );
}
