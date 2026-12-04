import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  soundOn: boolean;
  toggleSound: () => void;
}

/** Preferences, kept apart from game progress so that a new game does not reset them. */
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      soundOn: true,
      toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
    }),
    { name: 'humanity-2046:settings', version: 1 },
  ),
);
