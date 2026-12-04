import { useState } from 'react';
import { anomalies, connectionConclusion, connectionOrder, connections } from '../../data/anomalies';
import { useGameStore } from '../../store/gameStore';
import type { AnomalyId } from '../../types/anomaly';
import { quietButton } from '../interactions/anomalies/styles';
import { ConnectionRow } from './ConnectionRow';

/** The player states what each clue shows about the missing room. */
export function ConnectEvidence() {
  const found = useGameStore((s) => s.discoveredAnomalyIds.length);
  const connected = useGameStore((s) => s.connectedAnomalyIds);
  const connect = useGameStore((s) => s.connectEvidence);
  const [answers, setAnswers] = useState<Partial<Record<AnomalyId, AnomalyId>>>({});
  const [feedback, setFeedback] = useState('');

  // Offering the statements earlier would hint at clues not yet found.
  if (found < anomalies.length) {
    return (
      <p className="rounded-lg border border-dashed border-white/15 px-5 py-6 text-center text-sm text-slate-400">
        A seam runs round this panel, and it will not move. Clues found: {found} of {anomalies.length}. Come back when you have them all.
      </p>
    );
  }

  const complete = connected.length === anomalies.length;
  const statements = connectionOrder.filter((id) => !connected.includes(id)).map((id) => ({ id, text: connections[id] }));

  const check = () => {
    connect(answers);
    const total = useGameStore.getState().connectedAnomalyIds.length;
    setAnswers({});
    setFeedback(`${total} of ${anomalies.length} links hold.${total < anomalies.length ? ' Reconsider the others.' : ''}`);
  };

  return (
    <div>
      <p className="mb-3 text-sm text-slate-300">What does each clue tell you about the missing room?</p>
      <ul className="space-y-3">
        {anomalies.map((anomaly) => (
          <ConnectionRow
            key={anomaly.id}
            anomaly={anomaly}
            statements={statements}
            linked={connected.includes(anomaly.id) ? connections[anomaly.id] : null}
            value={answers[anomaly.id] ?? ''}
            onChange={(choice) => setAnswers((a) => ({ ...a, [anomaly.id]: choice }))}
          />
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!complete && (
          <button type="button" className={quietButton} onClick={check} disabled={!Object.keys(answers).length}>
            Test these links
          </button>
        )}
        <p aria-live="polite" className="text-sm text-slate-300">
          {feedback}
        </p>
      </div>
      {complete && (
        <section className="mt-3 animate-fade-up rounded-lg border-l-2 border-violet-glow bg-violet-glow/10 px-4 py-3">
          <h3 className="font-display text-xs tracking-[0.25em] text-violet-200 uppercase">Conclusion</h3>
          <p className="mt-1.5 text-sm leading-relaxed">{connectionConclusion}</p>
          <p className="mt-2 text-sm text-cyan-200">The panel is opening. Close this window and look.</p>
        </section>
      )}
    </div>
  );
}
