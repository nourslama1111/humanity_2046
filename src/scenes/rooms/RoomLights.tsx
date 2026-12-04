import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { PointLight } from 'three';
import { portals, secretPortal } from '../../data/lobbyLayout';
import { fromRoom, ROOM } from '../../data/roomLayout';
import { themeOf } from '../../data/roomThemes';
import { useGameStore } from '../../store/gameStore';
import { isRoom06Unlocked } from '../../systems/investigation/progress';

const lamps = [
  { x: 0, y: 5.1, z: ROOM.centre.z - 1.5, intensity: 34, tint: 'light' as const },
  { x: -4, y: 3.8, z: 3, intensity: 12, tint: 'accent' as const },
  { x: 4, y: 3.8, z: 11, intensity: 18, tint: 'light' as const },
];

/** The room the player is in or, from the lobby, the one on their side of the hall. */
function focusPortal(x: number, z: number) {
  const state = useGameStore.getState();
  const open = isRoom06Unlocked(state) ? [...portals, secretPortal] : portals;
  const inside = open.find((p) => p.roomId === state.currentRoomId);
  if (inside) return inside;
  const angle = Math.atan2(x, z);
  return open.reduce((best, p) => (Math.cos(p.bearing - angle) > Math.cos(best.bearing - angle) ? p : best));
}

/**
 * A single set of lamps that moves to whichever room matters. Lighting all five at once
 * would make every surface far more expensive to draw.
 */
export function RoomLights() {
  const lights = useRef<(PointLight | null)[]>([]);

  useFrame(({ camera }) => {
    const { roomId, bearing } = focusPortal(camera.position.x, camera.position.z);
    const theme = themeOf(roomId);
    // The sealed room is left much darker than the galleries.
    const dim = roomId === 'room-06' ? 0.55 : 1;
    lamps.forEach((lamp, i) => {
      const light = lights.current[i];
      if (!light) return;
      const [x, z] = fromRoom(bearing, lamp.x, lamp.z);
      light.position.set(x, lamp.y, z);
      light.color.set(theme[lamp.tint]);
      light.intensity = lamp.intensity * dim;
    });
  });

  return (
    <>
      {lamps.map((lamp, i) => (
        <pointLight key={i} ref={(l) => void (lights.current[i] = l)} intensity={lamp.intensity} distance={14} />
      ))}
    </>
  );
}
