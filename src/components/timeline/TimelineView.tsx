import { useState } from 'react';
import { FIRST_PROJECTED_YEAR, periods, timelineEvents } from '../../data/timeline';
import { DocumentDialog } from '../interactions/anomalies/DocumentDialog';
import { TimelineEntries } from './TimelineEntries';
import { YearPicker } from './YearPicker';

const yearsWithEntries = new Set(timelineEvents.map((e) => e.year));
const firstYearFrom = (from: number) => [...yearsWithEntries].filter((y) => y >= from).sort()[0]!;

export function TimelineView() {
  const [period, setPeriod] = useState(0);
  const [year, setYear] = useState(() => firstYearFrom(periods[0]!.from));
  const range = periods[period]!;

  const choosePeriod = (index: number) => {
    setPeriod(index);
    setYear(firstYearFrom(periods[index]!.from));
  };

  return (
    <DocumentDialog title="Timeline 2006 – 2046" subtitle="Choose a period, then a year.">
      <div role="tablist" aria-label="Periods" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {periods.map(({ from, to }, index) => {
          const projected = from >= FIRST_PROJECTED_YEAR;
          return (
            <button
              key={from}
              type="button"
              role="tab"
              aria-selected={index === period}
              onClick={() => choosePeriod(index)}
              className={`rounded-lg border px-2 py-2 transition focus-visible:outline-2 focus-visible:outline-cyan-glow ${
                index === period ? 'border-cyan-glow bg-cyan-glow/15' : 'border-white/15 hover:bg-white/10'
              }`}
            >
              <span className="block font-display text-sm">
                {from}–{to}
              </span>
              <span className={`block text-[0.65rem] tracking-widest uppercase ${projected ? 'text-violet-200' : 'text-cyan-200'}`}>
                {projected ? 'Fictional' : 'History'}
              </span>
            </button>
          );
        })}
      </div>
      <YearPicker from={range.from} to={range.to} selected={year} available={yearsWithEntries} onSelect={setYear} />
      <TimelineEntries year={year} events={timelineEvents.filter((e) => e.year === year)} />
    </DocumentDialog>
  );
}
