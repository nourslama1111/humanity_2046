interface YearPickerProps {
  from: number;
  to: number;
  selected: number;
  available: Set<number>;
  onSelect: (year: number) => void;
}

/** Every year of the period. Those with nothing recorded are dimmed. */
export function YearPicker({ from, to, selected, available, onSelect }: YearPickerProps) {
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);

  return (
    <div role="group" aria-label="Years" className="mt-4 flex flex-wrap gap-1.5 border-b border-white/10 pb-4">
      {years.map((year) => (
        <button
          key={year}
          type="button"
          disabled={!available.has(year)}
          aria-pressed={year === selected}
          onClick={() => onSelect(year)}
          className={`rounded-md border px-2.5 py-1.5 text-xs transition focus-visible:outline-2 focus-visible:outline-cyan-glow disabled:border-transparent disabled:text-slate-600 ${
            year === selected ? 'border-cyan-glow bg-cyan-glow/20' : 'border-white/15 enabled:hover:bg-white/10'
          }`}
        >
          {year}
        </button>
      ))}
    </div>
  );
}
