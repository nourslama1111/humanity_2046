import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface MenuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  primary?: boolean;
}

export function MenuButton({ icon, primary = false, className = '', children, ...props }: MenuButtonProps) {
  const tone = primary
    ? 'border-cyan-glow/60 bg-linear-to-r from-electric/35 to-cyan-glow/10'
    : 'border-white/10 bg-white/[0.03]';

  return (
    <button
      type="button"
      className={`group flex w-full items-center gap-4 rounded-lg border px-5 py-3.5 text-left font-display text-sm tracking-[0.18em] uppercase backdrop-blur-md transition duration-300 enabled:hover:translate-x-1 enabled:hover:border-cyan-glow/70 enabled:hover:bg-cyan-glow/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-glow disabled:opacity-35 ${tone} ${className}`}
      {...props}
    >
      <span className="text-lg text-cyan-glow" aria-hidden="true">
        {icon}
      </span>
      {children}
    </button>
  );
}
