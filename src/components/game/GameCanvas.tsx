import { Canvas } from '@react-three/fiber';
import { MuseumScene } from '../../scenes/MuseumScene';
import { useGameStore } from '../../store/gameStore';
import { SceneErrorBoundary } from './SceneErrorBoundary';

interface GameCanvasProps {
  onReady: () => void;
}

export function GameCanvas({ onReady }: GameCanvasProps) {
  // The close-up view covers the whole screen, so the museum need not be redrawn behind it.
  const covered = useGameStore((s) => s.closeUp);

  return (
    <div className="absolute inset-0">
      <SceneErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          frameloop={covered ? 'never' : 'always'}
          camera={{ position: [0, 1.7, 8], fov: 60, near: 0.1, far: 100 }}
          gl={{ antialias: true, powerPreference: 'high-performance', toneMappingExposure: 1.08 }}
          onCreated={onReady}
        >
          <MuseumScene />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
