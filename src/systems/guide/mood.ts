import type { GuideMood } from '../../data/guide';
import type { AnomalyId } from '../../types/anomaly';

/**
 * How uncomfortable the guide is. Every clue the player has found elsewhere and every
 * question about the sixth room adds pressure.
 */
export function guideMood(discovered: AnomalyId[], restrictedQuestions: number): GuideMood {
  const pressure = discovered.filter((id) => id !== 'suspicious-guide').length + restrictedQuestions;
  if (pressure === 0) return 0;
  if (pressure <= 2) return 1;
  if (pressure <= 4) return 2;
  return 3;
}
