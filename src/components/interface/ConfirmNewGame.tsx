interface ConfirmNewGameProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmNewGame({ onConfirm, onCancel }: ConfirmNewGameProps) {
  const base = 'rounded-lg border px-4 py-2 text-sm transition focus-visible:outline-2 focus-visible:outline-cyan-glow';

  return (
    <>
      <p className="text-sm text-slate-300">Starting again erases your saved investigation.</p>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={onCancel} className={`${base} border-white/15 hover:bg-white/10`}>
          Keep my save
        </button>
        <button type="button" onClick={onConfirm} className={`${base} border-violet-glow/60 bg-violet-glow/15 hover:bg-violet-glow/30`}>
          Start over
        </button>
      </div>
    </>
  );
}
