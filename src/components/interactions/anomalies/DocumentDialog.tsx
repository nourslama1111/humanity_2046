import { useEffect, useId, useRef, type ReactNode } from 'react';
import { FiX } from 'react-icons/fi';
import { closeOverlayAndResume } from '../../../hooks/useGameKeys';

interface DocumentDialogProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** The shared window for examining a document or object. */
export function DocumentDialog({ title, subtitle, children }: DocumentDialogProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), []);

  return (
    <div className="absolute inset-0 z-20 flex animate-fade-in items-center justify-center bg-void/75 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="glass flex max-h-full w-full max-w-2xl animate-fade-up flex-col rounded-2xl"
      >
        <header className="flex items-start justify-between gap-4 px-7 pt-6 pb-3">
          <div>
            <h2 id={titleId} className="font-display text-xl font-semibold tracking-wide">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeOverlayAndResume}
            aria-label="Close"
            className="rounded-md p-2 text-xl text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-glow"
          >
            <FiX />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-7 pb-6">{children}</div>
      </section>
    </div>
  );
}
