import { Canvas } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { anomalyById, roverPlate } from '../../data/anomalies';
import { FiArrowLeft } from 'react-icons/fi';
import type { RoomTheme } from '../../data/roomThemes';
import { useGameStore } from '../../store/gameStore';
import type { ExhibitDefinition } from '../../types/museum';
import { CloseUpScene } from './CloseUpScene';

interface CloseUpViewProps {
  exhibit: ExhibitDefinition;
  theme: RoomTheme;
}

/** A full-screen view of the exhibit's object alone, which can be turned and zoomed. */
export function CloseUpView({ exhibit, theme }: CloseUpViewProps) {
  const setCloseUp = useGameStore((s) => s.setCloseUp);
  const backRef = useRef<HTMLButtonElement>(null);
  const isCentrepiece = exhibit.model === 'centerpiece';
  const plateRead = useGameStore((s) => exhibit.id === 'mars-rover' && s.discoveredAnomalyIds.includes('impossible-date'));

  useEffect(() => backRef.current?.focus(), []);

  return (
    <div role="dialog" aria-modal="true" aria-label={`Close-up of ${exhibit.title}`} className="absolute inset-0 z-30 animate-fade-in bg-void">
      <Canvas
        dpr={[1, 1.75]}
        // Centrepieces face -Z and side models +Z, so each is viewed from its front.
        camera={{ position: isCentrepiece ? [1.8, 2.3, -5] : [1, 1.25, 2.4], fov: 42 }}
        className="cursor-grab active:cursor-grabbing"
      >
        <CloseUpScene exhibit={exhibit} theme={theme} />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 top-0 p-6 text-center">
        <p className="font-display text-xs tracking-[0.3em] uppercase" style={{ color: theme.accent }}>
          Close-up inspection
        </p>
        <h2 className="mt-1 font-display text-xl font-semibold">{exhibit.title}</h2>
      </div>
      {plateRead && (
        <div className="glass pointer-events-none absolute bottom-20 left-1/2 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 animate-fade-up rounded-xl px-5 py-3 text-center">
          <p className="font-display text-lg text-amber-200">{roverPlate.text}</p>
          <p className="mt-1 text-xs text-slate-300">
            {roverPlate.note} · {anomalyById('impossible-date').title}
          </p>
        </div>
      )}
      <button
        ref={backRef}
        type="button"
        onClick={() => setCloseUp(false)}
        className="glass absolute top-4 left-4 flex items-center gap-2 rounded-md px-4 py-2 text-sm transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-glow"
      >
        <FiArrowLeft aria-hidden="true" /> Back (Esc)
      </button>
      <p className="glass pointer-events-none absolute bottom-6 left-1/2 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-full px-5 py-2 text-center text-sm text-slate-200">
        Drag to rotate | Scroll to zoom | Click small details
      </p>
    </div>
  );
}
