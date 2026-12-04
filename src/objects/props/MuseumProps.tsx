import type { ComponentType } from 'react';
import { props, type PropId } from '../../data/props';
import { useGameStore } from '../../store/gameStore';
import { ArchiveTerminal } from './ArchiveTerminal';
import { FloorMapStand } from './FloorMapStand';
import { Guestbook } from './Guestbook';
import { GuideHologram } from './GuideHologram';
import { InfoScreen } from './InfoScreen';
import { TimelineKiosk } from './TimelineKiosk';

type PlainPropId = Exclude<PropId, `r6-${string}`>;

const models: Record<PlainPropId, ComponentType> = {
  // Drawn by the lobby's sealed section.
  'sealed-panel': () => null,
  'floor-map': FloorMapStand,
  guide: GuideHologram,
  'info-screen': InfoScreen,
  guestbook: Guestbook,
  'archive-terminal': ArchiveTerminal,
  'timeline-kiosk': TimelineKiosk,
};

/** Places the examinable objects that are not exhibits. */
export function MuseumProps() {
  const currentRoomId = useGameStore((s) => s.currentRoomId);

  return props.filter((p) => p.roomId !== 'room-06').map(({ id, position, rotationY, roomId }) => {
    const Model = models[id as PlainPropId];
    // Like exhibits, objects in other rooms are not drawn while the player is inside one.
    const visible = !roomId || !currentRoomId || currentRoomId === roomId;
    return (
      <group key={id} position={position} rotation={[0, rotationY, 0]} visible={visible}>
        <Model />
      </group>
    );
  });
}
