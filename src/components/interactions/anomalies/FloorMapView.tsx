import { useState } from 'react';
import { floorPlan } from '../../../data/anomalies';
import { rooms } from '../../../data/rooms';
import { useGameStore } from '../../../store/gameStore';
import { DocumentDialog } from './DocumentDialog';

// Positions round the hall as they are in the building: the sixth lies to the south.
const places = [
  { number: 1, x: 80, y: 255 },
  { number: 2, x: 80, y: 105 },
  { number: 3, x: 210, y: 40 },
  { number: 4, x: 340, y: 105 },
  { number: 5, x: 340, y: 255 },
];

export function FloorMapView() {
  const discover = useGameStore((s) => s.discover);
  const known = useGameStore((s) => s.discoveredAnomalyIds.includes('missing-room'));
  const [looked, setLooked] = useState(known);
  const lookCloser = () => {
    setLooked(true);
    discover('missing-room');
  };

  return (
    <DocumentDialog title={floorPlan.heading} subtitle={floorPlan.edition}>
      <svg viewBox="0 0 420 410" className="max-h-[52vh] w-full rounded-lg bg-[#cdbb92] font-display text-[#3d3019]">
        <circle cx="210" cy="180" r="62" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="210" y="185" textAnchor="middle" fontSize="13" fill="currentColor">LOBBY</text>
        {places.map(({ number, x, y }) => (
          <g key={number}>
            <rect x={x - 62} y={y - 30} width="124" height="60" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text x={x} y={y - 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="currentColor">
              {String(number).padStart(2, '0')}
            </text>
            <text x={x} y={y + 14} textAnchor="middle" fontSize="9" fill="currentColor">
              {rooms.find((r) => r.number === number)!.title.toUpperCase()}
            </text>
          </g>
        ))}
        <g
          role="button"
          tabIndex={0}
          aria-label="Look closer at the scored-out area"
          className="cursor-pointer outline-none focus-visible:stroke-[#1d4ed8]"
          onClick={lookCloser}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && lookCloser()}
        >
          <rect x="148" y="320" width="124" height="60" fill="#c3b087" stroke="#3d3019" strokeWidth="1.5" strokeDasharray="5 4" />
          {looked && (
            <text x="210" y="355" textAnchor="middle" fontSize="10" textLength="112" lengthAdjust="spacingAndGlyphs" fill="#3d3019">
              06 · {floorPlan.erasedLabel}
            </text>
          )}
          <path
            d="M152 333 L268 366 M156 372 L262 326 M150 352 L270 345 M170 325 L240 377 M186 374 L266 331"
            stroke="#2a1d10"
            strokeWidth={looked ? 0.8 : 2.4}
            opacity={looked ? 0.45 : 0.85}
          />
        </g>
      </svg>
      <p className="mt-3 text-sm text-slate-300">
        {looked ? floorPlan.closerNote : 'The paper is worn. Click any part of it to look closer.'}
      </p>
    </DocumentDialog>
  );
}
