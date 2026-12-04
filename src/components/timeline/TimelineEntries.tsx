import { FIRST_PROJECTED_YEAR, type TimelineEvent } from '../../data/timeline';

export function TimelineEntries({ year, events }: { year: number; events: TimelineEvent[] }) {
  const projected = year >= FIRST_PROJECTED_YEAR;

  return (
    <section aria-live="polite" className="mt-4">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="font-display text-3xl font-semibold">{year}</h3>
        <span
          className={`rounded-full border px-3 py-0.5 text-[0.65rem] tracking-widest uppercase ${
            projected ? 'border-violet-glow/70 text-violet-200' : 'border-cyan-glow/60 text-cyan-200'
          }`}
        >
          {projected ? 'Fictional future projection' : 'Documented history'}
        </span>
      </div>
      <ul className="mt-3 space-y-2">
        {events.map((event) => (
          <li key={event.title} className={`rounded-lg border-l-2 bg-white/[0.05] px-4 py-3 ${projected ? 'border-violet-glow' : 'border-cyan-glow'}`}>
            <h4 className="font-display text-sm font-semibold">{event.title}</h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">{event.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
