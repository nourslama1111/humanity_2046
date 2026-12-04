import type { GuideMood } from '../../data/guide';

/** A small holographic face. Its calm blue drifts towards violet as the guide grows uneasy. */
export function GuideAvatar({ mood, size = 56 }: { mood: GuideMood; size?: number }) {
  const ring = mood >= 3 ? '#a78bfa' : mood === 2 ? '#818cf8' : '#22d3ee';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={mood >= 2 ? 'guide-flicker' : ''}>
      <circle cx="32" cy="32" r="29" fill="none" stroke={ring} strokeWidth="1" strokeDasharray="6 5" className="guide-spin" />
      <circle cx="32" cy="32" r="22" fill="rgb(37 99 235 / 0.2)" stroke="#3b82f6" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="11" fill="#bae6fd" opacity="0.9" />
      <circle cx="32" cy="32" r={mood >= 3 ? 3 : 4.5} fill="#0b2a6b" />
      <path d="M10 32h8M46 32h8" stroke={ring} strokeWidth="1.5" />
    </svg>
  );
}
