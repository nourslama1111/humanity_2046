export function EndingStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass flex flex-col-reverse rounded-xl px-2 py-3">
      <dt className="mt-1 text-[0.65rem] tracking-widest text-slate-400 uppercase">{label}</dt>
      <dd className="font-display text-2xl text-amber-100">{value}</dd>
    </div>
  );
}
