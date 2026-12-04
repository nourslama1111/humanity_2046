import { FiClock } from 'react-icons/fi';
import { useGameStore } from '../../store/gameStore';

/** The timeline button. While the mouse is locked, its key does the same. */
export function HudToolbar() {
  const openObject = useGameStore((s) => s.openObject);

  return (
    <button
      type="button"
      onClick={() => openObject('timeline-kiosk')}
      aria-keyshortcuts="T"
      className="glass pointer-events-auto flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-glow"
    >
      <FiClock aria-hidden="true" />
      Timeline
      <kbd className="rounded border border-white/25 px-1.5">T</kbd>
    </button>
  );
}
