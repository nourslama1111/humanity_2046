import { useFrame } from '@react-three/fiber';
import { roomAt } from '../../data/roomLayout';
import { useGameStore } from '../../store/gameStore';

/** Records which room the player is standing in. */
export function RoomTracker() {
  useFrame(({ camera }) => {
    const { phase, currentRoomId, enterRoom } = useGameStore.getState();
    if (phase !== 'playing') return;
    const id = roomAt(camera.position.x, camera.position.z)?.roomId ?? null;
    if (id !== currentRoomId) enterRoom(id);
  });

  return null;
}
