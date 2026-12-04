import { controlBindings } from '../../data/controls';

export function ControlsList() {
  return (
    <ul className="divide-y divide-white/10">
      {controlBindings.map(({ action, keys }) => (
        <li key={action} className="flex items-center justify-between gap-4 py-3 text-sm">
          <span className="text-slate-300">{action}</span>
          <span className="flex gap-1.5">
            {keys.map((key) => (
              <kbd key={key} className="min-w-8 rounded-md border border-cyan-glow/30 bg-cyan-glow/5 px-2 py-1 text-center font-display text-xs text-cyan-100">
                {key}
              </kbd>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}
