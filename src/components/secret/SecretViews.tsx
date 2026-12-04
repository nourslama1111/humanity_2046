import { archiveCore, failures, type FailureId } from '../../data/room06';
import { closeOverlayAndResume } from '../../hooks/useGameKeys';
import { useGameStore } from '../../store/gameStore';
import { DocumentDialog } from '../interactions/anomalies/DocumentDialog';
import { quietButton } from '../interactions/anomalies/styles';
import { PanelSection } from '../interactions/PanelSection';

export function FailureView({ id }: { id: FailureId }) {
  const record = failures.find((f) => f.id === id)!;

  return (
    <DocumentDialog title={record.title} subtitle={`Room 06 · ${record.year}`}>
      <div className="space-y-4 border-l-2 border-amber-500/70 pl-4">
        <PanelSection title="What happened">{record.happened}</PanelSection>
        <PanelSection title="What it taught us" accent="#f59e0b">
          {record.lesson}
        </PanelSection>
      </div>
    </DocumentDialog>
  );
}

export function ArchiveCoreView() {
  const completed = useGameStore((s) => s.completed);
  const restore = useGameStore((s) => s.completeInvestigation);
  const openQuiz = useGameStore((s) => s.openQuiz);

  return (
    <DocumentDialog title={archiveCore.title} subtitle="Room 06 · The Human Failure">
      <p className="text-sm leading-relaxed text-slate-200">{archiveCore.text}</p>
      <div className="mt-5">
        {completed ? (
          <div className="flex flex-wrap gap-3">
            <button type="button" className={quietButton} onClick={openQuiz}>
              Take the final quiz
            </button>
            <button type="button" className={quietButton} onClick={closeOverlayAndResume}>
              Already restored. Continue exploring
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={restore}
            className="rounded-lg border border-amber-400/70 bg-amber-500/15 px-5 py-3 font-display text-sm tracking-wider uppercase transition hover:bg-amber-500/30 focus-visible:outline-2 focus-visible:outline-amber-300"
          >
            {archiveCore.action}
          </button>
        )}
      </div>
    </DocumentDialog>
  );
}
