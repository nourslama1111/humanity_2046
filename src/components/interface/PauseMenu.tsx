import { useState } from 'react';
import { FiCommand, FiHome, FiPlay } from 'react-icons/fi';
import { useGameStore } from '../../store/gameStore';
import { requestPointerLock } from '../../systems/movement/pointerLock';
import { SoundToggle } from '../hud/SoundToggle';
import { ControlsList } from './ControlsList';
import { MenuButton } from './MenuButton';

export function PauseMenu() {
  const resume = useGameStore((s) => s.resume);
  const returnToMenu = useGameStore((s) => s.returnToMenu);
  const [showControls, setShowControls] = useState(false);

  const resumeAndLock = () => {
    resume();
    void requestPointerLock();
  };

  return (
    <div className="absolute inset-0 z-20 flex animate-fade-in overflow-y-auto bg-void/70 p-4">
      <section aria-label="Pause menu" className="glass m-auto w-full max-w-sm animate-fade-up rounded-2xl p-7">
        <h2 className="mb-4 text-center font-display text-xl tracking-[0.35em] uppercase">Paused</h2>
        <div className="flex flex-col gap-3">
          <MenuButton primary autoFocus icon={<FiPlay />} onClick={resumeAndLock}>
            Resume
          </MenuButton>
          <MenuButton icon={<FiCommand />} aria-expanded={showControls} onClick={() => setShowControls((v) => !v)}>
            Controls
          </MenuButton>
          {showControls && <ControlsList />}
          <MenuButton icon={<FiHome />} onClick={returnToMenu}>
            Main menu
          </MenuButton>
        </div>
        <div className="mt-4 flex justify-center">
          <SoundToggle />
        </div>
      </section>
    </div>
  );
}
