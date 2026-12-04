import type { QuizQuestion } from '../../data/quiz';

interface QuizQuestionCardProps {
  index: number;
  question: QuizQuestion;
  chosen: number | undefined;
  revealed: boolean;
  onChoose: (option: number) => void;
}

export function QuizQuestionCard({ index, question, chosen, revealed, onChoose }: QuizQuestionCardProps) {
  const right = chosen === question.answer;

  return (
    <li className="rounded-lg bg-white/[0.05] px-4 py-3">
      <fieldset disabled={revealed}>
        <legend className="text-sm font-medium">
          <span className="mr-2 text-[0.65rem] tracking-widest text-cyan-200 uppercase">{question.topic}</span>
          <span className="block">
            {index + 1}. {question.question}
          </span>
        </legend>
        <div className="mt-2 space-y-1">
          {question.options.map((option, i) => {
            const mark = revealed && i === question.answer ? 'text-emerald-300' : revealed && i === chosen ? 'text-rose-300' : '';
            return (
              <label key={option} className={`flex cursor-pointer items-start gap-2 text-sm ${mark}`}>
                <input
                  type="radio"
                  name={`quiz-${index}`}
                  checked={chosen === i}
                  onChange={() => onChoose(i)}
                  className="mt-1 accent-cyan-400"
                />
                {option}
              </label>
            );
          })}
        </div>
      </fieldset>
      {revealed && (
        <p className="mt-2 border-t border-white/10 pt-2 text-sm text-slate-300">
          <strong className={right ? 'text-emerald-300' : 'text-rose-300'}>{right ? 'Correct. ' : 'Not quite. '}</strong>
          {question.explanation}
        </p>
      )}
    </li>
  );
}
