import { useState } from 'react';
import { archive } from '../../../data/anomalies';
import { useGameStore } from '../../../store/gameStore';
import { DocumentDialog } from './DocumentDialog';
import { quietButton } from './styles';

export function ArchiveTerminalView() {
  const discover = useGameStore((s) => s.discover);
  const known = useGameStore((s) => s.discoveredAnomalyIds.includes('deleted-archive'));
  const [recovered, setRecovered] = useState(known);

  return (
    <DocumentDialog title="Wall terminal" subtitle="Maintenance access">
      <div className="rounded-lg bg-[#04120e] p-5 font-mono text-sm leading-7 text-teal-200">
        <p>{archive.file}</p>
        <p>STATUS: {archive.status}</p>
        <p>CLASSIFICATION: {archive.classification}</p>
        <p className="text-teal-200/60">REMOVED BY: {archive.removedBy}</p>
        <div aria-live="polite" className="mt-3 border-t border-teal-200/20 pt-3">
          {recovered ? (
            archive.content.map((line) => <p key={line}>“{line}”</p>)
          ) : (
            <p className="text-teal-200/50">Contents not shown.</p>
          )}
        </div>
      </div>
      {!recovered && (
        <button
          type="button"
          className={`${quietButton} mt-4`}
          onClick={() => {
            setRecovered(true);
            discover('deleted-archive');
          }}
        >
          Attempt recovery
        </button>
      )}
    </DocumentDialog>
  );
}
