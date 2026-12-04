interface TabsProps<T extends string> {
  tabs: readonly { id: T; label: string }[];
  selected: T;
  onSelect: (id: T) => void;
}

export function Tabs<T extends string>({ tabs, selected, onSelect }: TabsProps<T>) {
  return (
    <div role="tablist" className="mb-4 flex flex-wrap gap-1 border-b border-white/10">
      {tabs.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={selected === id}
          onClick={() => onSelect(id)}
          className={`-mb-px border-b-2 px-4 py-2 font-display text-xs tracking-[0.2em] uppercase transition focus-visible:outline-2 focus-visible:outline-cyan-glow ${
            selected === id ? 'border-cyan-glow text-white' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
