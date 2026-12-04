import { useEffect } from 'react';
import { anomalies, anomalyById } from '../../data/anomalies';
import { useGameStore } from '../../store/gameStore';

const SHOWN_MS = 6000;

/** Announces new evidence, above whatever else is on screen. */
export function DiscoveryToast() {
  const notice = useGameStore((s) => s.notice);
  const found = useGameStore((s) => s.discoveredAnomalyIds.length);
  const dismiss = useGameStore((s) => s.dismissNotice);
  const panelOpen = useGameStore((s) => s.phase !== 'playing');

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(dismiss, SHOWN_MS);
    return () => window.clearTimeout(timer);
  }, [notice, dismiss]);

  return (
    <div role="status" // Moves aside while a panel is open, so it never covers the panel's header.
      className={`pointer-events-none absolute z-50 max-w-xs ${panelOpen ? 'bottom-4 left-4' : 'top-28 right-4 sm:top-16'}`}>
      {notice && (
        <div key={notice} className="glass animate-fade-up rounded-xl border-l-2 border-l-violet-glow px-5 py-3">
          <p className="font-display text-xs tracking-[0.25em] text-violet-200 uppercase">Evidence recorded · {found}/{anomalies.length}</p>
          <p className="mt-1 text-sm font-medium">{anomalyById(notice).title}</p>
        </div>
      )}
    </div>
  );
}
