import { useState } from 'react';
import { quizQuestions } from '../../data/quiz';
import { useGameStore } from '../../store/gameStore';
import { isRoom06Discovered } from '../../systems/investigation/progress';
import { quietButton } from '../interactions/anomalies/styles';
import { QuizQuestionCard } from './QuizQuestionCard';

export function FinalQuiz() {
  const unlocked = useGameStore((s) => isRoom06Discovered(s));
  const best = useGameStore((s) => s.quizBestScore);
  const recordScore = useGameStore((s) => s.recordQuizScore);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  // The questions would give the story away, so none are shown while locked.
  if (!unlocked) {
    return (
      <p className="rounded-lg border border-dashed border-white/15 px-5 py-6 text-center text-sm text-slate-400">
        The final quiz is locked. It opens once you have found Room 06.
      </p>
    );
  }

  const total = quizQuestions.length;
  const answered = Object.keys(answers).length;
  const score = quizQuestions.filter((q, i) => answers[i] === q.answer).length;

  const submit = () => {
    setSubmitted(true);
    recordScore(score);
  };
  const retry = () => {
    setSubmitted(false);
    setAnswers({});
  };

  return (
    <div>
      {submitted && (
        <p role="status" className="mb-4 animate-fade-up rounded-lg border border-cyan-glow/40 bg-cyan-glow/10 px-4 py-3 text-center font-display text-lg">
          Score: {score} / {total}
        </p>
      )}
      <ol className="space-y-3">
        {quizQuestions.map((question, index) => (
          <QuizQuestionCard
            key={question.question}
            index={index}
            question={question}
            chosen={answers[index]}
            revealed={submitted}
            onChoose={(option) => setAnswers((a) => ({ ...a, [index]: option }))}
          />
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {submitted ? (
          <button type="button" className={quietButton} onClick={retry}>
            Try again
          </button>
        ) : (
          <button type="button" className={quietButton} disabled={answered < total} onClick={submit}>
            Submit answers
          </button>
        )}
        <p className="text-sm text-slate-400">
          {!submitted && `${answered} of ${total} answered`}
          {best !== null && `${submitted ? '' : ' · '}Best score: ${best} / ${total}`}
        </p>
      </div>
    </div>
  );
}
