import { DocumentDialog } from '../interactions/anomalies/DocumentDialog';
import { FinalQuiz } from './FinalQuiz';

export function QuizView() {
  return (
    <DocumentDialog title="Final quiz">
      <FinalQuiz />
    </DocumentDialog>
  );
}
