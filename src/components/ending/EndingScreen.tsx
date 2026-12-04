import { useEffect, useRef } from 'react';
import { anomalies } from '../../data/anomalies';
import { ending } from '../../data/room06';
import { useGameStore } from '../../store/gameStore';
import { requestPointerLock } from '../../systems/movement/pointerLock';
import { EndingStat } from './EndingStat';

const button =
  'rounded-lg border px-5 py-2.5 font-display text-sm tracking-wider uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-glow';

export function EndingScreen() {
  const clues = useGameStore((s) => s.discoveredAnomalyIds.length);
  const galleries = useGameStore((s) => s.visitedRoomIds.length);
  const quiz = useGameStore((s) => s.quizBestScore);
  const keepExploring = useGameStore((s) => s.keepExploring);
  const openQuiz = useGameStore((s) => s.openQuiz);
  const returnToMenu = useGameStore((s) => s.returnToMenu);
  const first = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    first.current?.focus();
  }, []);

  return (
    <div className="absolute inset-0 z-30 flex animate-fade-in overflow-y-auto bg-radial from-amber-950/80 to-void/95 p-4">
      <section aria-label="Investigation complete" className="m-auto w-full max-w-xl animate-fade-up py-6 text-center">
        <p className="font-display text-xs tracking-[0.45em] text-amber-300 uppercase">Investigation complete</p>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{ending.heading}</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-300">{ending.text}</p>
        <blockquote className="mx-auto mt-5 max-w-md border-y border-amber-400/30 py-4 font-display text-lg text-amber-100">
          “{ending.closing}”
        </blockquote>
        <dl className="mt-6 grid grid-cols-3 gap-3">
          <EndingStat label="Clues" value={`${clues}/${anomalies.length}`} />
          <EndingStat label="Rooms entered" value={`${galleries}/6`} />
          <EndingStat label="Quiz best" value={quiz === null ? '—' : String(quiz)} />
        </dl>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button ref={first} type="button" onClick={openQuiz} className={`${button} border-amber-400/70 bg-amber-500/15 hover:bg-amber-500/30`}>
            Take the final quiz
          </button>
          <button
            type="button"
            onClick={() => {
              keepExploring();
              void requestPointerLock();
            }}
            className={`${button} border-white/20 hover:bg-white/10`}
          >
            Keep exploring
          </button>
          <button type="button" onClick={returnToMenu} className={`${button} border-white/20 hover:bg-white/10`}>
            Main menu
          </button>
        </div>
      </section>
    </div>
  );
}
