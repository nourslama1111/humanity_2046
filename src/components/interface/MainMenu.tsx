import { FiCommand, FiInfo, FiPlay, FiRotateCcw } from 'react-icons/fi';
import { useGameStore } from '../../store/gameStore';
import { SoundToggle } from '../hud/SoundToggle';
import { MenuButton } from './MenuButton';
import { MenuPanels } from './MenuPanels';

export function MainMenu() {
  const hasSave = useGameStore((s) => s.hasSave);
  const panelOpen = useGameStore((s) => s.menuPanel !== 'none');
  const startNewGame = useGameStore((s) => s.startNewGame);
  const continueGame = useGameStore((s) => s.continueGame);
  const openPanel = useGameStore((s) => s.openPanel);
  const completed = useGameStore((s) => s.completed);

  return (
    <div className="absolute inset-0 z-10">
      {/* inert keeps keyboard focus out of the menu while a panel is open */}
      <div
        inert={panelOpen}
        className="flex h-full animate-fade-in overflow-y-auto bg-linear-to-r from-void via-void/70 to-transparent px-6 py-10 sm:px-16"
      >
        <div className="my-auto w-full max-w-md">
          <p className="animate-fade-up font-display text-xs tracking-[0.4em] text-cyan-glow uppercase">
            Museum of Humanity's Achievements
          </p>
          <h1 className="mt-4 animate-fade-up font-display text-5xl leading-none font-bold tracking-tight sm:text-6xl">
            HUMANITY
            <span className="block bg-linear-to-r from-electric via-cyan-glow to-violet-glow bg-clip-text text-transparent">
              2046
            </span>
          </h1>
          <p className="mt-3 animate-fade-up text-sm tracking-[0.35em] text-slate-400 uppercase">The Lost Archives</p>

          <nav aria-label="Main menu" className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:150ms]">
            <MenuButton primary icon={<FiPlay />} onClick={() => (hasSave ? openPanel('confirm-new') : startNewGame())}>
              Start exploration
            </MenuButton>
            <MenuButton icon={<FiRotateCcw />} onClick={continueGame} disabled={!hasSave}>
              Continue
            </MenuButton>
            <MenuButton icon={<FiCommand />} onClick={() => openPanel('controls')}>
              Controls
            </MenuButton>
            <MenuButton icon={<FiInfo />} onClick={() => openPanel('about')}>
              About the museum
            </MenuButton>
          </nav>

          {completed && (
            <p className="mt-4 animate-fade-up text-sm text-amber-200">Room 06 restored. Continue to walk the complete museum.</p>
          )}
          <p className="mt-4 hidden text-sm text-amber-200 pointer-coarse:block">
            The 3D museum is designed for a computer with a keyboard and mouse.
          </p>
          <div className="mt-8 flex items-center justify-between">
            <p className="text-xs text-slate-500">Nuit de l'Info 2026</p>
            <SoundToggle />
          </div>
        </div>
      </div>
      <MenuPanels />
    </div>
  );
}
