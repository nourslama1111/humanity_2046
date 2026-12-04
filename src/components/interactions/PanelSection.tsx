import type { ReactNode } from 'react';

interface PanelSectionProps {
  title: string;
  accent?: string;
  children: ReactNode;
}

export function PanelSection({ title, accent, children }: PanelSectionProps) {
  return (
    <section className={accent ? 'rounded-lg border-l-2 bg-white/[0.04] py-3 pr-3 pl-4' : ''} style={{ borderColor: accent }}>
      <h3 className="mb-1.5 font-display text-xs tracking-[0.25em] text-cyan-200 uppercase">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-300">{children}</p>
    </section>
  );
}
