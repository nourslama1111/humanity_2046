import { useEffect } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useSettingsStore } from '../../store/settingsStore';
import { isRoom06Unlocked } from '../investigation/progress';
import { playSound, setSecretAmbience, setSoundEnabled, unlockAudio } from './engine';

const panels = ['inspecting', 'paused', 'intro'];

/** Plays sounds in response to changes of game state, so components need not know about audio. */
export function useGameAudio() {
  useEffect(() => {
    const events = ['pointerdown', 'keydown'] as const;
    events.forEach((e) => window.addEventListener(e, unlockAudio));
    setSoundEnabled(useSettingsStore.getState().soundOn);
    const offSettings = useSettingsStore.subscribe((s) => setSoundEnabled(s.soundOn));

    const offGame = useGameStore.subscribe((now, before) => {
      if (now.phase !== before.phase) {
        if (now.phase === 'ending') playSound('complete');
        else if (panels.includes(now.phase)) playSound('open');
        else if (now.phase === 'playing' && panels.includes(before.phase)) playSound('close');
      }
      if (now.focusedId && now.focusedId !== before.focusedId) playSound('focus');
      if (now.discoveredAnomalyIds.length > before.discoveredAnomalyIds.length) playSound('discover');
      if (isRoom06Unlocked(now) && !isRoom06Unlocked(before)) playSound('unlock');
      if (now.currentRoomId !== before.currentRoomId) setSecretAmbience(now.currentRoomId === 'room-06');
    });

    return () => {
      events.forEach((e) => window.removeEventListener(e, unlockAudio));
      offSettings();
      offGame();
    };
  }, []);
}
