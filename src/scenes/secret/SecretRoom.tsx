import { Sparkles } from '@react-three/drei';
import { SEALED_BEARING } from '../../data/lobbyLayout';
import { failures } from '../../data/room06';
import { ROOM, ROOM_START, SECRET } from '../../data/roomLayout';
import { secretTheme } from '../../data/roomThemes';
import { rooms } from '../../data/rooms';
import { props } from '../../data/props';
import { RoomHeading } from '../../objects/room/RoomHeading';
import { useGameStore } from '../../store/gameStore';
import { SecretCore } from './ArchiveCore06';
import { FailureDisplay } from './FailureDisplay';
import { SecretShell } from './SecretShell';

const room = rooms.find((r) => r.id === 'room-06')!;

/** Room 06. It is only built into the scene once its seal has broken. */
export function SecretRoom() {
  const elsewhere = useGameStore((s) => s.currentRoomId !== null && s.currentRoomId !== 'room-06');

  return (
    <group visible={!elsewhere}>
      <group rotation={[0, SEALED_BEARING, 0]}>
        <group position={[0, 0, ROOM_START]}>
          <SecretShell />
          {/* Dust in air that has not moved for years */}
          <Sparkles count={90} scale={[12, 4, 12]} position={[0, 2.5, 7]} size={2} speed={0.08} color="#d6a96b" opacity={0.5} />
          <RoomHeading room={room} theme={secretTheme} />
          <group position={[0, 0, SECRET.core.z]}>
            <SecretCore />
          </group>
          <pointLight position={[0, 3.4, ROOM.depth - 2.5]} intensity={9} distance={7} color="#f59e0b" />
        </group>
      </group>
      {failures.map((record) => {
        const place = props.find((p) => p.id === record.id)!;
        return (
          <group key={record.id} position={place.position} rotation={[0, place.rotationY, 0]}>
            <FailureDisplay record={record} />
          </group>
        );
      })}
    </group>
  );
}
