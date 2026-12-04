import { useGameStore } from '../../store/gameStore';
import { requestPointerLock } from '../../systems/movement/pointerLock';
import { GuideButton } from '../guide/GuideButton';
import { SoundToggle } from '../hud/SoundToggle';
import { InteractionPrompt } from '../interactions/InteractionPrompt';
import { HudToolbar } from '../investigation/HudToolbar';
import { ControlHint } from './hud/ControlHint';
import { Crosshair } from './hud/Crosshair';
import { RoomBanner } from './hud/RoomBanner';

export function ExplorationHud() {
  const pause = useGameStore((s) => s.pause);
  const isPointerLocked = useGameStore((s) => s.isPointerLocked);

  return (
    <div className="absolute inset-0 z-10 animate-fade-in">
      {!isPointerLocked && (
        <button
          type="button"
          aria-label="Click to explore"
          onClick={() => void requestPointerLock()}
          className="absolute inset-0 h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cyan-glow"
        />
      )}

      {/* Top left: tools. */}
      <div className="pointer-events-none absolute top-4 left-4 flex max-w-[calc(100%-9rem)] flex-col items-start gap-2 md:max-w-none">
        <HudToolbar />
      </div>
      <div className="absolute top-4 right-4 flex flex-col-reverse items-end gap-2 sm:flex-row">
        <SoundToggle />
        {!isPointerLocked && (
          <button
            type="button"
            onClick={pause}
            className="glass rounded-lg px-4 py-2 text-xs transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-glow"
          >
            Pause (Esc)
          </button>
        )}
      </div>

      <GuideButton />
      <div className="pointer-events-none">
        <RoomBanner />
        <Crosshair />
        <InteractionPrompt />
        <ControlHint />
      </div>
    </div>
  );
}
