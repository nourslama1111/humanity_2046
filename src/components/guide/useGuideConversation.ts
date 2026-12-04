import { useEffect, useRef, useState } from 'react';
import { greetings } from '../../data/guide';
import { useGameStore } from '../../store/gameStore';
import { guideMood } from '../../systems/guide/mood';
import { respond } from '../../systems/guide/respond';
import type { ExhibitId, OpenRoomId } from '../../types/museum';

export interface ChatLine {
  speaker: 'Guide' | 'You';
  text: string;
}

const currentMood = () => {
  const s = useGameStore.getState();
  return guideMood(s.discoveredAnomalyIds, s.restrictedQuestions);
};

/** One conversation with the guide, including the pause before each answer. */
export function useGuideConversation() {
  const [lines, setLines] = useState<ChatLine[]>(() => [{ speaker: 'Guide', text: greetings[currentMood()] }]);
  const [thinking, setThinking] = useState(false);
  const lastExhibit = useRef<ExhibitId | null>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (question: string) => {
    if (thinking) return;
    const state = useGameStore.getState();
    const mood = currentMood();
    const reply = respond(question, {
      mood,
      restrictedQuestions: state.restrictedQuestions,
      currentRoomId: state.currentRoomId as OpenRoomId | null,
      lastExhibitId: lastExhibit.current,
    });
    lastExhibit.current = reply.lastExhibitId;
    setLines((l) => [...l, { speaker: 'You', text: question }]);
    setThinking(true);

    // The more uneasy the guide, the longer it hesitates over the sixth room.
    timer.current = window.setTimeout(
      () => {
        setLines((l) => [...l, { speaker: 'Guide', text: reply.text }]);
        setThinking(false);
        if (!reply.restricted) return;
        state.countRestrictedQuestion();
        // A calm denial is not evidence; evasion is.
        if (mood > 0) state.discover('suspicious-guide');
      },
      350 + (reply.restricted ? mood * 350 : 0),
    );
  };

  return { lines, thinking, ask };
}
