import { useCallback, useState } from 'react';
import { GameCanvas } from './components/game/GameCanvas';
import { InterfaceLayer } from './components/interface/InterfaceLayer';
import { LoadingScreen } from './components/interface/LoadingScreen';
import { useGameKeys } from './hooks/useGameKeys';
import { useGameAudio } from './systems/audio/useGameAudio';
import { useGameStore } from './store/gameStore';

export function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const isLoading = useGameStore((s) => s.phase === 'loading');
  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  useGameKeys();
  useGameAudio();

  return (
    <main className="relative h-full w-full overflow-hidden">
      <GameCanvas onReady={handleSceneReady} />
      {isLoading ? <LoadingScreen sceneReady={sceneReady} /> : <InterfaceLayer />}
    </main>
  );
}
