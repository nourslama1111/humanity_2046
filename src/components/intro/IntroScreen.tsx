import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { requestPointerLock } from '../../systems/movement/pointerLock';
import { ControlsList } from '../interface/ControlsList';
import { introSteps } from './introSteps';

const button =
  'rounded-lg border px-5 py-2.5 font-display text-sm tracking-wider uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-glow';

/** Three short pages before the first visit: the story, the controls, the goal. */
export function IntroScreen() {
  const [step, setStep] = useState(0);
  const begin = useGameStore((s) => s.beginExploring);
  const next = useRef<HTMLButtonElement>(null);
  const page = introSteps[step]!;
  const last = step === introSteps.length - 1;

  useEffect(() => {
    next.current?.focus();
  }, [step]);

  const start = () => {
    begin();
    void requestPointerLock();
  };

  return (
    <div className="absolute inset-0 z-20 flex animate-fade-in items-center justify-center bg-void/80 p-4">
      <section key={step} aria-label="Introduction" className="glass flex max-h-full w-full max-w-lg animate-fade-up flex-col rounded-2xl p-7">
        <p className="font-display text-xs tracking-[0.35em] text-cyan-glow uppercase">{page.eyebrow}</p>
        <h2 className="mt-2 font-display text-2xl font-semibold">{page.title}</h2>
        <div className="mt-4 min-h-0 flex-1 overflow-y-auto text-sm leading-relaxed text-slate-300">
          {page.paragraphs.map((text) => (
            <p key={text} className="mb-3">
              {text}
            </p>
          ))}
          {page.showControls && <ControlsList />}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div aria-label={`Page ${step + 1} of ${introSteps.length}`} className="flex gap-1.5">
            {introSteps.map((s, i) => (
              <span key={s.title} className={`h-1.5 w-6 rounded-full ${i <= step ? 'bg-cyan-glow' : 'bg-white/15'}`} />
            ))}
          </div>
          <div className="flex gap-2">
            {!last && (
              <button type="button" onClick={start} className={`${button} border-white/15 hover:bg-white/10`}>
                Skip
              </button>
            )}
            <button
              ref={next}
              type="button"
              onClick={() => (last ? start() : setStep(step + 1))}
              className={`${button} border-cyan-glow/70 bg-cyan-glow/15 hover:bg-cyan-glow/30`}
            >
              {last ? 'Enter the museum' : 'Next'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
