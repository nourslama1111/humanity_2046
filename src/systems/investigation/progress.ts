import { anomalies } from '../../data/anomalies';
import type { AnomalyId } from '../../types/anomaly';
import type { SaveData } from '../../types/game';
import type { RoomId } from '../../types/museum';

const isAnomalyId = (value: unknown): value is AnomalyId => anomalies.some((a) => a.id === value);

const uniqueList = <T,>(value: unknown, valid: (item: unknown) => item is T): T[] =>
  Array.isArray(value) ? [...new Set(value.filter(valid))] : [];

/** Turns whatever is in storage into well-formed progress. Older saves lack some fields. */
export function restoreSave(stored: unknown): SaveData {
  const save = (typeof stored === 'object' && stored !== null ? stored : {}) as Record<string, unknown>;
  const discoveredAnomalyIds = uniqueList(save.discoveredAnomalyIds, isAnomalyId);

  return {
    hasSave: save.hasSave === true,
    visitedRoomIds: uniqueList(save.visitedRoomIds, (id): id is RoomId => typeof id === 'string'),
    discoveredAnomalyIds,
    restrictedQuestions: Number.isInteger(save.restrictedQuestions) ? Math.max(0, save.restrictedQuestions as number) : 0,
    quizBestScore: Number.isInteger(save.quizBestScore) ? Math.max(0, save.quizBestScore as number) : null,
    completed: save.completed === true,
    connectedAnomalyIds: uniqueList(save.connectedAnomalyIds, isAnomalyId).filter((id) => discoveredAnomalyIds.includes(id)),
  };
}

/**
 * An answer maps a clue to the clue whose statement the player chose for it, so a link
 * is right when the two match. Links already made are never lost.
 */
export function checkConnections(
  answers: Partial<Record<AnomalyId, AnomalyId>>,
  discovered: AnomalyId[],
  connected: AnomalyId[],
): AnomalyId[] {
  const correct = discovered.filter((id) => !connected.includes(id) && answers[id] === id);
  return [...connected, ...correct];
}

/** Connecting every clue is the final puzzle: it breaks the seal on Room 06. */
export const isRoom06Unlocked = ({ connectedAnomalyIds }: Pick<SaveData, 'connectedAnomalyIds'>) =>
  connectedAnomalyIds.length === anomalies.length;

/** The player has discovered the room once they have stood inside it. */
export const isRoom06Discovered = ({ visitedRoomIds }: Pick<SaveData, 'visitedRoomIds'>) => visitedRoomIds.includes('room-06');
