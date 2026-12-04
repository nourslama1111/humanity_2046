import { useEffect, useState } from 'react';
import { useGameStore } from '../../store/gameStore';

const MINIMUM_MS = 1400;

/** Stays up until the canvas and fonts are ready, and long enough not to flash. */
export function LoadingScreen({ sceneReady }: { sceneReady: boolean }) {
  const finishLoading = useGameStore((s) => s.finishLoading);
  const [fontsReady, setFontsReady] = useState(false);
  const [minimumElapsed, setMinimumElapsed] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true));
    const timer = window.setTimeout(() => setMinimumElapsed(true), MINIMUM_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const steps = [sceneReady, fontsReady, minimumElapsed];
  const completed = steps.filter(Boolean).length;
  const done = completed === steps.length;

  useEffect(() => {
    if (!done) return;
    const timer = window.setTimeout(finishLoading, 350);
    return () => window.clearTimeout(timer);
  }, [done, finishLoading]);

  const percent = Math.round((completed / steps.length) * 100);

  return (
    <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-void px-6 text-center">
      <span aria-hidden="true" className="mb-8 size-14 animate-spin rounded-full border-2 border-white/10 border-t-cyan-glow [animation-duration:1.4s]" />
      <p className="font-display text-xs tracking-[0.5em] text-cyan-glow">MUSEUM ARCHIVE SYSTEM</p>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-[0.2em] sm:text-4xl">HUMANITY 2046</h1>
      <div
        role="progressbar"
        aria-label="Loading"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-10 h-px w-64 overflow-hidden bg-white/10"
      >
        <div
          className="h-full bg-linear-to-r from-electric via-cyan-glow to-violet-glow transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-4 text-xs text-slate-400">{done ? 'Archive online' : 'Restoring archives…'}</p>
      <p className="mt-8 text-xs text-slate-500">Best with headphones, a keyboard and a mouse.</p>
    </div>
  );
}
