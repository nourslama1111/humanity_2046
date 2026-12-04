import { useGameStore } from '../../store/gameStore';
import type { AnomalyId } from '../../types/anomaly';

const ordinary = ['What is this museum?', 'How many rooms are there?', 'What is 2046 like?', 'Tell me about the Mars rover'];
const restricted = 'What is Room 06?';
/** Finding one of these gives the player a reason to ask about a sixth room. */
const prompts: AnomalyId[] = ['missing-room', 'strange-visitor', 'contradictory-statistics'];

interface GuideSuggestionsProps {
  disabled: boolean;
  askedAboutIt: boolean;
  onAsk: (question: string) => void;
}

export function GuideSuggestions({ disabled, askedAboutIt, onAsk }: GuideSuggestionsProps) {
  const suspects = useGameStore((s) => s.restrictedQuestions > 0 || prompts.some((id) => s.discoveredAnomalyIds.includes(id)));
  const inRoom = useGameStore((s) => s.currentRoomId !== null);
  const questions = [...(inRoom ? ['Tell me about this room'] : []), ...ordinary, ...(suspects || askedAboutIt ? [restricted] : [])];

  return (
    <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-5 pt-3">
      {questions.map((question) => (
        <button
          key={question}
          type="button"
          disabled={disabled}
          onClick={() => onAsk(question)}
          className="rounded-full border border-cyan-glow/30 px-3 py-1 text-xs text-cyan-50 transition enabled:hover:bg-cyan-glow/15 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-cyan-glow"
        >
          {question}
        </button>
      ))}
    </div>
  );
}
