import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { InteractableId } from '../data/interactables';
import { checkConnections, restoreSave } from '../systems/investigation/progress';
import type { AnomalyId } from '../types/anomaly';
import type { GamePhase, MenuPanel, OpenId, SaveData } from '../types/game';
import type { RoomId } from '../types/museum';

interface GameState extends SaveData {
  phase: GamePhase;
  menuPanel: MenuPanel;
  isPointerLocked: boolean;
  /** The exhibition room the player is standing in; null in the lobby. */
  currentRoomId: RoomId | null;
  /** The object under the crosshair and within reach. */
  focusedId: InteractableId | null;
  /** The object whose panel is open. Only one can ever be open. */
  openId: OpenId | null;
  closeUp: boolean;
  /** A discovery still being announced. */
  notice: AnomalyId | null;

  finishLoading: () => void;
  startNewGame: () => void;
  beginExploring: () => void;
  completeInvestigation: () => void;
  keepExploring: () => void;
  openQuiz: () => void;
  continueGame: () => void;
  pause: () => void;
  resume: () => void;
  returnToMenu: () => void;
  openPanel: (panel: MenuPanel) => void;
  closePanel: () => void;
  setPointerLocked: (locked: boolean) => void;

  focus: (id: InteractableId | null) => void;
  /** Opens the panel for the focused object, if the player is exploring. */
  inspectFocused: () => void;
  setCloseUp: (closeUp: boolean) => void;
  /** Closes whatever panel is open and returns to exploring. */
  closeOverlay: () => void;

  discover: (id: AnomalyId) => void;
  dismissNotice: () => void;
  countRestrictedQuestion: () => void;
  /** Opens the guide or the timeline from anywhere while exploring. */
  openObject: (id: InteractableId) => void;
  recordQuizScore: (score: number) => void;

  /** Keeps the correct links among the answers given. */
  connectEvidence: (answers: Partial<Record<AnomalyId, AnomalyId>>) => void;

  enterRoom: (id: RoomId | null) => void;
}

const emptySave: SaveData = {
  hasSave: false,
  visitedRoomIds: [],
  discoveredAnomalyIds: [],
  connectedAnomalyIds: [],
  restrictedQuestions: 0,
  quizBestScore: null,
  completed: false,
};

/** Screen state that must not survive leaving a game. */
const idleView = { currentRoomId: null, focusedId: null, openId: null, closeUp: false, notice: null };

const addUnique = <T,>(list: T[], item: T): T[] => (list.includes(item) ? list : [...list, item]);

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      ...emptySave,
      phase: 'loading',
      menuPanel: 'none',
      isPointerLocked: false,
      ...idleView,

      finishLoading: () => set((s) => (s.phase === 'loading' ? { phase: 'menu' } : {})),
      startNewGame: () => set({ ...emptySave, hasSave: true, phase: 'intro', menuPanel: 'none', ...idleView }),
      beginExploring: () => set((s) => (s.phase === 'intro' ? { phase: 'playing' } : {})),
      completeInvestigation: () =>
        set((s) => (s.phase === 'inspecting' ? { phase: 'ending', completed: true, openId: null, notice: null } : {})),
      keepExploring: () => set((s) => (s.phase === 'ending' ? { phase: 'playing' } : {})),
      openQuiz: () => set((s) => (s.phase === 'ending' || s.phase === 'inspecting' ? { phase: 'inspecting', openId: 'quiz' } : {})),
      continueGame: () => set((s) => (s.hasSave ? { phase: 'playing', menuPanel: 'none' } : {})),
      pause: () => set((s) => (s.phase === 'playing' ? { phase: 'paused' } : {})),
      resume: () => set((s) => (s.phase === 'paused' ? { phase: 'playing' } : {})),
      returnToMenu: () => set({ phase: 'menu', menuPanel: 'none', ...idleView }),
      openPanel: (menuPanel) => set({ menuPanel }),
      closePanel: () => set({ menuPanel: 'none' }),
      setPointerLocked: (isPointerLocked) => set({ isPointerLocked }),

      focus: (focusedId) => set({ focusedId }),
      inspectFocused: () =>
        set((s) => (s.phase === 'playing' && s.focusedId ? { phase: 'inspecting', openId: s.focusedId, closeUp: false } : {})),
      setCloseUp: (closeUp) => set({ closeUp }),
      closeOverlay: () =>
        set((s) =>
          s.phase === 'inspecting' ? { phase: 'playing', openId: null, closeUp: false } : {},
        ),

      discover: (id) =>
        set((s) =>
          s.discoveredAnomalyIds.includes(id)
            ? {}
            : { discoveredAnomalyIds: [...s.discoveredAnomalyIds, id], notice: id },
        ),
      dismissNotice: () => set({ notice: null }),
      countRestrictedQuestion: () => set((s) => ({ restrictedQuestions: s.restrictedQuestions + 1 })),
      openObject: (id) =>
        set((s) =>
          s.phase === 'playing' ? { phase: 'inspecting', openId: id, closeUp: false } : {},
        ),
      recordQuizScore: (score) => set((s) => ({ quizBestScore: Math.max(score, s.quizBestScore ?? 0) })),

      connectEvidence: (answers) =>
        set((s) => ({ connectedAnomalyIds: checkConnections(answers, s.discoveredAnomalyIds, s.connectedAnomalyIds) })),

      enterRoom: (id) =>
        set((s) => ({
          currentRoomId: id,
          visitedRoomIds: id ? addUnique(s.visitedRoomIds, id) : s.visitedRoomIds,
        })),
    }),
    {
      name: 'humanity-2046:save',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Only progress is saved; screen state always starts fresh.
      partialize: ({ hasSave, visitedRoomIds, discoveredAnomalyIds, connectedAnomalyIds, restrictedQuestions, quizBestScore, completed }): SaveData => ({
        hasSave,
        visitedRoomIds,
        discoveredAnomalyIds,
        connectedAnomalyIds,
        restrictedQuestions,
        quizBestScore,
        completed,
      }),
      // A stored save is checked before use: no duplicates or unknown entries.
      merge: (stored, current) => ({ ...current, ...restoreSave(stored) }),
    },
  ),
);
