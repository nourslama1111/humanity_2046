import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { createMessage, MESSAGES_KEPT, restoreMessages, type VisitorMessage } from '../systems/guestbook/messages';

interface GuestbookState {
  /** Newest first. The museum's own historical pages are not stored here. */
  messages: VisitorMessage[];
  /** Adds a message. Returns false if a field was empty. There is no edit or delete. */
  sign: (nickname: string, text: string) => boolean;
}

/** Kept apart from the game save, so starting a new game does not erase visitors' words. */
export const useGuestbookStore = create<GuestbookState>()(
  persist(
    (set) => ({
      messages: [],
      sign: (nickname, text) => {
        const message = createMessage(nickname, text);
        if (!message) return false;
        set((s) => ({ messages: [message, ...s.messages].slice(0, MESSAGES_KEPT) }));
        return true;
      },
    }),
    {
      name: 'humanity-2046:guestbook',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      merge: (stored, current) => ({ ...current, messages: restoreMessages(stored) }),
    },
  ),
);
