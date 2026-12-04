import { portals } from '../data/lobbyLayout';
import { MuseumProps } from '../objects/props/MuseumProps';
import { useGameStore } from '../store/gameStore';
import { isRoom06Unlocked } from '../systems/investigation/progress';
import { Lobby } from './Lobby';
import { SecretRoom } from './secret/SecretRoom';
import { ExhibitionRoom } from './rooms/ExhibitionRoom';
import { RoomLights } from './rooms/RoomLights';
import { RoomTracker } from './rooms/RoomTracker';

/** The whole building: the lobby, the five galleries and, once unsealed, the sixth. */
export function Museum() {
  const unsealed = useGameStore(isRoom06Unlocked);

  return (
    <>
      <Lobby />
      {portals.map((portal) => (
        <ExhibitionRoom key={portal.roomId} roomId={portal.roomId} bearing={portal.bearing} />
      ))}
      <MuseumProps />
      {unsealed && <SecretRoom />}
      <RoomLights />
      <RoomTracker />
    </>
  );
}
