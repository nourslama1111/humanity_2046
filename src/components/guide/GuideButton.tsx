import { useGameStore } from '../../store/gameStore';
import { guideMood } from '../../systems/guide/mood';
import { GuideAvatar } from './GuideAvatar';

/** The small icon that calls the guide from anywhere in the museum. */
export function GuideButton() {
  const openObject = useGameStore((s) => s.openObject);
  const mood = useGameStore((s) => guideMood(s.discoveredAnomalyIds, s.restrictedQuestions));

  return (
    <button
      type="button"
      onClick={() => openObject('guide')}
      aria-label="Ask the museum guide"
      aria-keyshortcuts="G"
      className="glass absolute right-4 bottom-20 flex items-center gap-2 rounded-full p-1.5 pr-3 text-xs transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-glow md:bottom-6"
    >
      <GuideAvatar mood={mood} size={36} />
      Guide
      <kbd className="rounded border border-white/25 px-1.5">G</kbd>
    </button>
  );
}
