import { useEffect, useId, useRef, type ReactNode } from 'react';
import { FiX } from 'react-icons/fi';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ title, onClose, children }: ModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => closeRef.current?.focus(), []);

  return (
    <div className="absolute inset-0 z-20 flex animate-fade-in items-center justify-center bg-void/70 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="glass max-h-full w-full max-w-lg animate-fade-up overflow-y-auto rounded-2xl p-7"
      >
        <header className="mb-5 flex items-center justify-between gap-4">
          <h2 id={titleId} className="font-display text-lg tracking-[0.2em] uppercase">
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-2 text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-glow"
          >
            <FiX />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}
