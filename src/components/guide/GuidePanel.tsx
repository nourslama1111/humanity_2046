import { useEffect, useRef, useState, type FormEvent } from 'react';
import { FiSend, FiX } from 'react-icons/fi';
import { restrictedPattern } from '../../data/guide';
import { closeOverlayAndResume } from '../../hooks/useGameKeys';
import { useGameStore } from '../../store/gameStore';
import { guideMood } from '../../systems/guide/mood';
import { GuideAvatar } from './GuideAvatar';
import { GuideMessages } from './GuideMessages';
import { GuideSuggestions } from './GuideSuggestions';
import { useGuideConversation } from './useGuideConversation';

export function GuidePanel() {
  const mood = useGameStore((s) => guideMood(s.discoveredAnomalyIds, s.restrictedQuestions));
  const { lines, thinking, ask } = useGuideConversation();
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.focus();
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question || thinking) return;
    ask(question);
    setDraft('');
  };

  return (
    <div className="absolute inset-0 z-20 flex animate-fade-in items-center justify-end bg-linear-to-l from-void/85 via-void/45 to-void/10 p-4 sm:p-8">
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Museum guide"
        className="glass guide-panel flex h-full max-h-[40rem] w-full max-w-md animate-fade-up flex-col overflow-hidden rounded-2xl"
      >
        <header className="flex items-center gap-4 border-b border-cyan-glow/20 px-5 py-4">
          <GuideAvatar mood={mood} />
          <div className="flex-1">
            <h2 className="font-display text-lg font-semibold tracking-wide">Museum guide</h2>
            <p className="text-xs text-cyan-200">Official artificial intelligence · Online</p>
          </div>
          <button
            type="button"
            onClick={closeOverlayAndResume}
            aria-label="Close"
            className="rounded-md p-2 text-xl text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-glow"
          >
            <FiX />
          </button>
        </header>

        <GuideMessages lines={lines} thinking={thinking} />

        <GuideSuggestions disabled={thinking} onAsk={ask} askedAboutIt={lines.some((l) => restrictedPattern.test(l.text))} />
        <form onSubmit={submit} className="flex gap-2 px-5 pt-2 pb-5">
          <input
            ref={input}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Your question"
            placeholder="Ask the guide…"
            maxLength={140}
            className="min-w-0 flex-1 rounded-lg border border-cyan-glow/25 bg-void/60 px-4 py-2.5 text-sm select-text focus:border-cyan-glow focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send"
            className="rounded-lg border border-cyan-glow/50 bg-cyan-glow/10 px-4 transition hover:bg-cyan-glow/25 focus-visible:outline-2 focus-visible:outline-cyan-glow"
          >
            <FiSend />
          </button>
        </form>
      </section>
    </div>
  );
}
