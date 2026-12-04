import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useSettingsStore } from '../store/settingsStore';
import { requestPointerLock } from '../systems/movement/pointerLock';

/** Closes the open panel and takes the mouse back, so exploring resumes at once. */
export function closeOverlayAndResume() {
  useGameStore.getState().closeOverlay();
  // Browsers may refuse after Esc; the "Click to explore" surface then covers it.
  void requestPointerLock();
}

/** Letters typed into a form control are text, not game commands. */
const isTyping = (target: EventTarget | null) => target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement;

/** E examines, G calls the guide, T shows the timeline, M mutes, Esc backs out. */
export function useGameKeys() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // Leave browser shortcuts such as Ctrl+F and Ctrl+N alone.
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      const state = useGameStore.getState();
      const { phase } = state;

      if (event.code === 'Escape') {
        if (phase === 'menu' && state.menuPanel !== 'none') state.closePanel();
        else if (phase === 'inspecting' && state.closeUp) state.setCloseUp(false);
        else if (phase === 'inspecting') state.closeOverlay();
        else if (phase === 'playing') state.pause();
        else if (phase === 'paused') state.resume();
        else if (phase === 'ending') state.keepExploring();
        return;
      }

      if (isTyping(event.target)) return;

      switch (event.code) {
        case 'KeyE':
          if (phase === 'playing') state.inspectFocused();
          else if (phase === 'inspecting') {
            event.preventDefault();
            closeOverlayAndResume();
          }
          break;
        case 'KeyM':
          useSettingsStore.getState().toggleSound();
          break;
        case 'KeyG':
          if (phase === 'playing') {
            // Stops the letter from being typed into the guide's question box.
            event.preventDefault();
            state.openObject('guide');
          } else if (phase === 'inspecting' && state.openId === 'guide') closeOverlayAndResume();
          break;
        case 'KeyT':
          if (phase === 'playing') state.openObject('timeline-kiosk');
          else if (phase === 'inspecting' && state.openId === 'timeline-kiosk') closeOverlayAndResume();
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
