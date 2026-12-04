import { rooms } from '../../../data/rooms';
import { useGameStore } from '../../../store/gameStore';

/** Names the room the player has walked into. */
export function RoomBanner() {
  const room = useGameStore((s) => rooms.find((r) => r.id === s.currentRoomId));

  return (
    <div aria-live="polite" className="absolute top-52 left-1/2 -translate-x-1/2 md:top-20 xl:top-5">
      {room && (
        <p key={room.id} className="glass w-max animate-fade-up rounded-full px-5 py-2 font-display text-sm tracking-[0.2em] uppercase">
          <span className="mr-3 text-cyan-glow">{String(room.number).padStart(2, '0')}</span>
          {room.title}
        </p>
      )}
    </div>
  );
}
