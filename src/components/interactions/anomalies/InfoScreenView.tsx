import { useState } from 'react';
import { screenResponses, screenViews, type ScreenView } from '../../../data/anomalies';
import { useGameStore } from '../../../store/gameStore';
import { DocumentDialog } from './DocumentDialog';
import { quietButton } from './styles';

export function InfoScreenView() {
  const discover = useGameStore((s) => s.discover);
  const found = useGameStore((s) => s.discoveredAnomalyIds.includes('contradictory-statistics'));
  const [active, setActive] = useState<ScreenView['id']>('visitor');
  const [read, setRead] = useState<ScreenView['id'][]>(['visitor']);
  const [response, setResponse] = useState('');
  const view = screenViews.find((v) => v.id === active)!;

  const show = (id: ScreenView['id']) => {
    setActive(id);
    setRead((r) => (r.includes(id) ? r : [...r, id]));
    setResponse('');
  };

  const compare = () => {
    if (!found && read.length < screenViews.length) return setResponse(screenResponses.tooEarly);
    discover('contradictory-statistics');
    setResponse(screenResponses.found);
  };

  return (
    <DocumentDialog title="Museum information" subtitle="Public screen · The Digital Age">
      <div role="tablist" className="flex flex-wrap gap-2">
        {screenViews.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={v.id === active}
            onClick={() => show(v.id)}
            className={`${quietButton} ${v.id === active ? 'border-cyan-glow/70 bg-cyan-glow/15' : ''}`}
          >
            {v.tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-4 rounded-lg border border-sky-400/20 bg-void/70 p-5 font-mono text-sm">
        <h3 className="mb-3 text-sky-300">{view.heading}</h3>
        <dl className="divide-y divide-white/10">
          {view.rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2">
              <dt className="text-slate-400">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className={quietButton} onClick={compare}>
          Compare the figures
        </button>
        <p aria-live="polite" className="text-sm text-slate-300">
          {response}
        </p>
      </div>
    </DocumentDialog>
  );
}
