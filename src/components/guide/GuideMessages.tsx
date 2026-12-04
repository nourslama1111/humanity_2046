import { useEffect, useRef } from 'react';
import type { ChatLine } from './useGuideConversation';

export function GuideMessages({ lines, thinking }: { lines: ChatLine[]; thinking: boolean }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [lines, thinking]);

  return (
    <ul ref={list} aria-live="polite" tabIndex={0} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 py-4">
      {lines.map((line, i) => (
        <li key={i} className={`animate-fade-up ${line.speaker === 'You' ? 'text-right' : ''}`}>
          <span className="block text-[0.65rem] tracking-widest text-slate-400 uppercase">{line.speaker}</span>
          <span
            className={`mt-1 inline-block max-w-[92%] rounded-xl border px-4 py-2 text-left text-sm leading-relaxed ${
              line.speaker === 'You' ? 'border-electric/40 bg-electric/25' : 'border-cyan-glow/20 bg-cyan-glow/[0.07]'
            }`}
          >
            {line.text}
          </span>
        </li>
      ))}
      {thinking && (
        <li aria-label="The guide is answering" className="flex gap-1.5 px-1 py-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-1.5 animate-pulse rounded-full bg-cyan-glow" style={{ animationDelay: `${i * 150}ms` }} />
          ))}
        </li>
      )}
    </ul>
  );
}
