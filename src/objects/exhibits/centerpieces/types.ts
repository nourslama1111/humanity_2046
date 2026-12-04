import type { AnomalyId } from '../../../types/anomaly';

export interface CentrepieceProps {
  /** Present only in the close-up view: reports a detail the visitor has examined. */
  onExamine?: (id: AnomalyId) => void;
}
