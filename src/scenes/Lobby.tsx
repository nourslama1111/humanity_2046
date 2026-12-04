import { Sparkles } from '@react-three/drei';
import { portals } from '../data/lobbyLayout';
import { SecretPassage } from '../objects/architecture/SecretPassage';
import { rooms } from '../data/rooms';
import { Ceiling } from '../objects/architecture/Ceiling';
import { CircularWall } from '../objects/architecture/CircularWall';
import { Columns } from '../objects/architecture/Column';
import { Floor } from '../objects/architecture/Floor';
import { Portal } from '../objects/architecture/Portal';
import { SealedSection } from '../objects/architecture/SealedSection';
import { HoloGlobe } from '../objects/lobby/HoloGlobe';
import { MuseumTitle } from '../objects/lobby/MuseumTitle';
import { ReceptionDesk } from '../objects/lobby/ReceptionDesk';
import { LobbyLighting } from './LobbyLighting';

export function Lobby() {
  return (
    <>
      <LobbyLighting />
      <Floor />
      <CircularWall />
      <Ceiling />
      <Columns />
      {portals.map((layout) => (
        <Portal key={layout.roomId} layout={layout} room={rooms.find((r) => r.id === layout.roomId)!} />
      ))}
      <SealedSection />
      <SecretPassage />
      <HoloGlobe />
      <ReceptionDesk />
      <MuseumTitle />
      <Sparkles count={120} scale={[22, 7, 22]} position={[0, 4.5, 0]} size={1.5} speed={0.15} color="#93c5fd" opacity={0.5} />
    </>
  );
}
