import { useEffect, useRef } from 'react';
import { FiMaximize2, FiX } from 'react-icons/fi';
import { exhibitDetails } from '../../data/exhibitDetails';
import { rooms } from '../../data/rooms';
import type { RoomTheme } from '../../data/roomThemes';
import { closeOverlayAndResume } from '../../hooks/useGameKeys';
import { useGameStore } from '../../store/gameStore';
import type { ExhibitDefinition } from '../../types/museum';
import { PanelSection } from './PanelSection';

interface ExhibitPanelProps {
  exhibit: ExhibitDefinition;
  theme: RoomTheme;
}

const button =
  'flex items-center gap-2 rounded-lg border px-4 py-2.5 font-display text-sm tracking-wider uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-glow';

export function ExhibitPanel({ exhibit, theme }: ExhibitPanelProps) {
  const setCloseUp = useGameStore((s) => s.setCloseUp);
  const closeRef = useRef<HTMLButtonElement>(null);
  const details = exhibitDetails[exhibit.id];
  const room = rooms.find((r) => r.id === exhibit.roomId)!;

  useEffect(() => closeRef.current?.focus(), []);

  return (
    <div className="absolute inset-0 z-20 flex animate-fade-in items-center justify-end bg-linear-to-l from-void/85 via-void/50 to-void/10 p-4 sm:p-8">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="exhibit-title"
        className="glass flex max-h-full w-full max-w-xl animate-fade-up flex-col rounded-2xl border-t-2"
        style={{ borderTopColor: theme.accent }}
      >
        <header className="flex items-start gap-4 px-7 pt-6 pb-4">
          <div className="flex-1">
            <p className="font-display text-xs tracking-[0.3em] uppercase" style={{ color: theme.accent }}>
              Room {String(room.number).padStart(2, '0')} · {room.title}
            </p>
            <h2 id="exhibit-title" className="mt-2 font-display text-2xl leading-tight font-semibold">
              {exhibit.title}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{exhibit.period}</p>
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

        <div tabIndex={0} className="min-h-0 flex-1 space-y-5 overflow-y-auto px-7 pb-5 focus-visible:outline-1 focus-visible:outline-cyan-glow/50">
          <p className="text-base leading-relaxed text-white">{exhibit.description}</p>
          <PanelSection title="The history">{details.history}</PanelSection>
          <PanelSection title="Museum record, 2046">{details.record2046}</PanelSection>
          <PanelSection title="Why it matters" accent={theme.accent}>
            {details.significance}
          </PanelSection>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-7 py-4">
          <button type="button" onClick={() => setCloseUp(true)} className={`${button} border-cyan-glow/60 bg-cyan-glow/10 hover:bg-cyan-glow/25`}>
            <FiMaximize2 aria-hidden="true" /> Inspect up close
          </button>
          <button type="button" onClick={closeOverlayAndResume} className={`${button} border-white/15 hover:bg-white/10`}>
            Continue exploring <kbd className="rounded border border-white/20 px-1.5 text-xs">E</kbd>
          </button>
        </footer>
      </section>
    </div>
  );
}
