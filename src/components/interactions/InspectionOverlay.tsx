import type { ComponentType } from 'react';
import { exhibits } from '../../data/exhibits';
import type { PropId } from '../../data/props';
import { roomThemes } from '../../data/roomThemes';
import { useGameStore } from '../../store/gameStore';
import { GuidePanel } from '../guide/GuidePanel';
import { TimelineView } from '../timeline/TimelineView';
import { SealedPanelView } from '../investigation/SealedPanelView';
import { QuizView } from '../quiz/QuizView';
import { ArchiveCoreView, FailureView } from '../secret/SecretViews';
import { ArchiveTerminalView } from './anomalies/ArchiveTerminalView';
import { FloorMapView } from './anomalies/FloorMapView';
import { GuestbookView } from './anomalies/GuestbookView';
import { InfoScreenView } from './anomalies/InfoScreenView';
import { CloseUpView } from './CloseUpView';
import { ExhibitPanel } from './ExhibitPanel';

const propViews: Record<PropId, ComponentType> = {
  'floor-map': FloorMapView,
  guide: GuidePanel,
  'info-screen': InfoScreenView,
  guestbook: GuestbookView,
  'archive-terminal': ArchiveTerminalView,
  'sealed-panel': SealedPanelView,
  'timeline-kiosk': TimelineView,
  'r6-finance': () => <FailureView id="r6-finance" />,
  'r6-spill': () => <FailureView id="r6-spill" />,
  'r6-privacy': () => <FailureView id="r6-privacy" />,
  'r6-climate': () => <FailureView id="r6-climate" />,
  'r6-core': ArchiveCoreView,
};

/** The modal layer for the one object being examined. */
export function InspectionOverlay() {
  const openId = useGameStore((s) => s.openId);
  const closeUp = useGameStore((s) => s.closeUp);
  if (!openId) return null;
  if (openId === 'quiz') return <QuizView />;

  const exhibit = exhibits.find((e) => e.id === openId);
  if (!exhibit) {
    const View = propViews[openId as PropId];
    return <View />;
  }

  const theme = roomThemes[exhibit.roomId];
  return closeUp ? <CloseUpView exhibit={exhibit} theme={theme} /> : <ExhibitPanel exhibit={exhibit} theme={theme} />;
}
