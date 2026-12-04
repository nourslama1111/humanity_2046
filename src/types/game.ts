import type { InteractableId } from '../data/interactables';
import type { AnomalyId } from './anomaly';
import type { RoomId } from './museum';

export type GamePhase = 'loading' | 'menu' | 'playing' | 'paused' | 'inspecting' | 'intro' | 'ending';

/** What a panel can show: something in the museum, or the final quiz. */
export type OpenId = InteractableId | 'quiz';

export type MenuPanel = 'none' | 'controls' | 'about' | 'confirm-new';

/** The part of the game state that is saved to LocalStorage. */
export interface SaveData {
  hasSave: boolean;
  visitedRoomIds: RoomId[];
  /** In the order they were found. */
  discoveredAnomalyIds: AnomalyId[];
  /** Clues correctly linked under “Connect the evidence”. */
  connectedAnomalyIds: AnomalyId[];
  /** How often the guide has been asked about the sixth room. */
  restrictedQuestions: number;
  quizBestScore: number | null;
  /** The erased archive has been restored. */
  completed: boolean;
}
