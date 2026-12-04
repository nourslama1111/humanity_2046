import { interactables } from '../../data/interactables';
import { useGameStore } from '../../store/gameStore';

/** The ring around the crosshair and the "Press E" message. */
export function InteractionPrompt() {
  const target = useGameStore((s) => interactables.find((i) => i.id === s.focusedId));

  return (
    <div aria-live="polite">
      {target && (
        <>
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-glow shadow-[0_0_12px_#22d3ee]"
          />
          <div className="glass absolute top-[calc(50%+2.5rem)] left-1/2 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 animate-fade-in items-center gap-3 rounded-xl py-2.5 pr-5 pl-3">
            <kbd className="rounded-md border border-cyan-glow/60 bg-cyan-glow/15 px-2.5 py-1 font-display text-sm">E</kbd>
            <span>
              <span className="block text-sm font-medium">Press E to inspect</span>
              <span className="block text-xs text-cyan-200">{target.label}</span>
            </span>
          </div>
        </>
      )}
    </div>
  );
}
