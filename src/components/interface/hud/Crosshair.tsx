import { useGameStore } from '../../../store/gameStore';

export function Crosshair() {
  const onTarget = useGameStore((s) => s.focusedId !== null);

  return (
    <div
      data-testid="crosshair"
      aria-hidden="true"
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_0_1px_rgb(0_0_0/0.6),0_0_8px_#22d3ee] transition-all duration-200 ${
        onTarget ? 'size-2.5 bg-cyan-glow' : 'size-1.5 bg-white'
      }`}
    />
  );
}
