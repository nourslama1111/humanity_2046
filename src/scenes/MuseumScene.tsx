import { Player } from '../components/game/player/Player';
import { ExhibitInteraction } from '../components/interactions/ExhibitInteraction';
import { museum, museumUnsealed } from '../data/lobby';
import { useGameStore } from '../store/gameStore';
import { isRoom06Unlocked } from '../systems/investigation/progress';
import { MenuBackdrop } from './MenuBackdrop';
import { Museum } from './Museum';

const BACKGROUND = '#02040c';

/** Root of the 3D world: the menu backdrop, or the museum while a game is in progress. */
export function MuseumScene() {
  const inMuseum = useGameStore((s) => s.phase !== 'loading' && s.phase !== 'menu');
  const level = useGameStore((s) => (isRoom06Unlocked(s) ? museumUnsealed : museum));

  return (
    <>
      <color attach="background" args={[BACKGROUND]} />
      {/* The hall is larger than the menu backdrop, so its haze starts further away. */}
      <fog attach="fog" args={[BACKGROUND, inMuseum ? 22 : 8, inMuseum ? 70 : 36]} />

      {inMuseum ? (
        <>
          <Museum />
          <Player level={level} />
          <ExhibitInteraction />
        </>
      ) : (
        <MenuBackdrop />
      )}
    </>
  );
}
