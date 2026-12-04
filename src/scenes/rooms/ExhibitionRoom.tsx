import { exhibits } from '../../data/exhibits';
import type { PortalLayout } from '../../data/lobbyLayout';
import { ROOM_START, stationSlots } from '../../data/roomLayout';
import { roomThemes } from '../../data/roomThemes';
import { rooms } from '../../data/rooms';
import { CentreDisplay } from '../../objects/room/CentreDisplay';
import { ExhibitStation } from '../../objects/room/ExhibitStation';
import { roomDecor } from '../../objects/room/RoomDecor';
import { RoomHeading } from '../../objects/room/RoomHeading';
import { RoomShell } from '../../objects/room/RoomShell';
import { useGameStore } from '../../store/gameStore';
import type { ExhibitDefinition, ModelId, OpenRoomId } from '../../types/museum';
import { centrepieces } from './centrepieces';

const isStation = (e: ExhibitDefinition): e is ExhibitDefinition & { model: ModelId } => e.model !== 'centerpiece';

/** One gallery, assembled from the shared structure and the room's own data. */
export function ExhibitionRoom({ roomId, bearing }: Pick<PortalLayout<OpenRoomId>, 'roomId' | 'bearing'>) {
  // While the player is inside another room, this one's contents cannot be seen.
  const hidden = useGameStore((s) => s.currentRoomId !== null && s.currentRoomId !== roomId);
  const room = rooms.find((r) => r.id === roomId)!;
  const theme = roomThemes[roomId];
  const own = exhibits.filter((e) => e.roomId === roomId);
  const main = own.find((e) => !isStation(e))!;
  const Centrepiece = centrepieces[roomId];
  const Decor = roomDecor[roomId];

  return (
    <group rotation={[0, bearing, 0]}>
      <group position={[0, 0, ROOM_START]}>
        <RoomShell theme={theme} />
        <group visible={!hidden}>
          <RoomHeading room={room} theme={theme} />
          <CentreDisplay exhibit={main} theme={theme}>
            <Centrepiece />
          </CentreDisplay>
          {own.filter(isStation).map((exhibit, index) => (
            <ExhibitStation key={exhibit.id} exhibit={exhibit} slot={stationSlots[index]!} theme={theme} />
          ))}
          <Decor />
        </group>
      </group>
    </group>
  );
}
