import {
  useCallback,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  accent?: 'cyan' | 'emerald' | 'mono';
  className?: string;
}

const ACCENT_STYLES: Record<'cyan' | 'emerald' | 'mono', CSSProperties> = {
  cyan: {
    ['--spot-color' as string]: 'rgba(34, 211, 238, 0.36)',
    ['--spot-bg' as string]: 'rgba(34, 211, 238, 0.05)',
  },
  emerald: {
    ['--spot-color' as string]: 'rgba(16, 185, 129, 0.34)',
    ['--spot-bg' as string]: 'rgba(16, 185, 129, 0.045)',
  },
  mono: {
    ['--spot-color' as string]: 'rgba(165, 243, 252, 0.24)',
    ['--spot-bg' as string]: 'rgba(255, 255, 255, 0.03)',
  },
};

/**
 * True glassmorphism surface with deep shadow, cyan hover edge transition,
 * and smooth GPU-composited radial spotlight tracking.
 */
export function SpotlightCard({
  children,
  accent = 'cyan',
  className = '',
  style,
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (node) {
        const rect = node.getBoundingClientRect();
        node.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        node.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ ...ACCENT_STYLES[accent], ...style }}
      className={`spotlight-surface group rounded-2xl border border-white/[0.08] bg-white/[0.03] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-xl transition-all duration-500 hover:border-cyan-500/30 hover:bg-white/[0.045] ${className}`}
      {...rest}
    >
      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
}
