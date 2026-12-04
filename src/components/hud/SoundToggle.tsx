import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import { useSettingsStore } from '../../store/settingsStore';

export function SoundToggle({ className = '' }: { className?: string }) {
  const on = useSettingsStore((s) => s.soundOn);
  const toggle = useSettingsStore((s) => s.toggleSound);

  return (
    <button
      type="button"
      onClick={(e) => {
        toggle();
        e.currentTarget.blur();
      }}
      aria-label={on ? 'Mute sound' : 'Turn sound on'}
      aria-pressed={!on}
      aria-keyshortcuts="M"
      className={`glass flex items-center gap-2 rounded-lg px-3 py-2 text-xs transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-glow ${className}`}
    >
      {on ? <FiVolume2 aria-hidden="true" /> : <FiVolumeX aria-hidden="true" />}
      <kbd className="rounded border border-white/25 px-1.5">M</kbd>
    </button>
  );
}
