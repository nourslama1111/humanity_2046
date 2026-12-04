import { useGameStore } from '../../store/gameStore';
import { EndingScreen } from '../ending/EndingScreen';
import { InspectionOverlay } from '../interactions/InspectionOverlay';
import { IntroScreen } from '../intro/IntroScreen';
import { DiscoveryToast } from '../investigation/DiscoveryToast';
import { ExplorationHud } from './ExplorationHud';
import { MainMenu } from './MainMenu';
import { PauseMenu } from './PauseMenu';

/** Chooses which 2D interface sits on top of the 3D canvas. */
function PhaseScreen() {
  const phase = useGameStore((s) => s.phase);

  switch (phase) {
    case 'menu':
      return <MainMenu />;
    case 'playing':
      return <ExplorationHud />;
    case 'paused':
      return <PauseMenu />;
    case 'inspecting':
      return <InspectionOverlay />;
    case 'intro':
      return <IntroScreen />;
    case 'ending':
      return <EndingScreen />;
    case 'loading':
      return null;
  }
}

export function InterfaceLayer() {
  return (
    <>
      <PhaseScreen />
      <DiscoveryToast />
    </>
  );
}
