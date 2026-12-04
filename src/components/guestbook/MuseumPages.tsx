import { useState } from 'react';
import { curatorNote, guestbookPages } from '../../data/anomalies';
import { useGameStore } from '../../store/gameStore';
import { quietButton } from '../interactions/anomalies/styles';

/** The museum's own pages, including the 2039 entry. They live in the code and cannot be changed. */
export function MuseumPages() {
  const [page, setPage] = useState(0);
  const discover = useGameStore((s) => s.discover);
  const found = useGameStore((s) => s.discoveredAnomalyIds.includes('strange-visitor'));

  return (
    <div>
      <p className="mb-3 text-sm text-slate-400">Click an entry to look more closely.</p>
      <ul className="space-y-3 rounded-lg bg-[#f1e7cf] p-4 text-[#2b2740]">
        {guestbookPages[page]!.map((entry) => (
          <li key={entry.date}>
            <button
              type="button"
              onClick={() => entry.anomaly && discover('strange-visitor')}
              className="w-full rounded-md p-3 text-left transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#1d4ed8]"
            >
              <span className="flex justify-between gap-3 text-xs text-[#6b5a7a]">
                <span>{entry.name}</span>
                <span>{entry.date}</span>
              </span>
              <span className="mt-1 block text-base italic">{entry.text}</span>
              {entry.anomaly && found && <span className="mt-2 block text-xs font-medium text-[#7c3aed]">Recorded as evidence.</span>}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between">
        <button type="button" className={quietButton} disabled={page === 0} onClick={() => setPage(page - 1)}>
          Previous page
        </button>
        <span className="text-xs text-slate-400">
          Page {page + 1} of {guestbookPages.length}
        </span>
        <button type="button" className={quietButton} disabled={page === guestbookPages.length - 1} onClick={() => setPage(page + 1)}>
          Next page
        </button>
      </div>
      <p className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-400">Printed inside the cover: “{curatorNote}”</p>
    </div>
  );
}
