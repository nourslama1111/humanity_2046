import { FiCheck } from 'react-icons/fi';
import type { AnomalyDefinition, AnomalyId } from '../../types/anomaly';

interface ConnectionRowProps {
  anomaly: AnomalyDefinition;
  statements: { id: AnomalyId; text: string }[];
  /** The confirmed statement, once this clue is linked. */
  linked: string | null;
  value: AnomalyId | '';
  onChange: (choice: AnomalyId) => void;
}

export function ConnectionRow({ anomaly, statements, linked, value, onChange }: ConnectionRowProps) {
  const selectId = `link-${anomaly.id}`;

  return (
    <li className={`rounded-lg px-4 py-3 ${linked ? 'border-l-2 border-cyan-glow bg-cyan-glow/10' : 'bg-white/[0.05]'}`}>
      <label htmlFor={linked ? undefined : selectId} className="block font-display text-sm font-semibold">
        {anomaly.title}
      </label>
      <p className="mt-0.5 text-xs text-slate-400">{anomaly.evidence}</p>
      {linked ? (
        <p className="mt-2 flex items-start gap-2 text-sm text-cyan-100">
          <FiCheck aria-label="Linked" className="mt-0.5 shrink-0" />
          {linked}
        </p>
      ) : (
        <select
          id={selectId}
          value={value}
          onChange={(e) => onChange(e.target.value as AnomalyId)}
          className="mt-2 w-full rounded-md border border-white/20 bg-navy px-3 py-2 text-sm focus:border-cyan-glow focus:outline-none"
        >
          <option value="" disabled>
            Choose what this shows…
          </option>
          {statements.map((s) => (
            <option key={s.id} value={s.id}>
              {s.text}
            </option>
          ))}
        </select>
      )}
    </li>
  );
}
