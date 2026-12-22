import { Keyboard } from 'lucide-react';
import { portfolio } from '../data/portfolio';

interface FooterProps {
  onOpenPalette: () => void;
}

export function Footer({ onOpenPalette }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-black/25">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-[#64748B]">
          © {year} {portfolio.identity.fullName}
        </p>

        <button
          type="button"
          onClick={onOpenPalette}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-[#94A3B8] transition-all duration-300 hover:border-cyan-500/35 hover:text-[#F8FAFC]"
        >
          <Keyboard className="h-3.5 w-3.5 text-cyan-400/80" />
          <span>Press</span>
          <kbd className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[10px] text-cyan-200">
            Ctrl+K
          </kbd>
          <span>to navigate</span>
        </button>
      </div>
    </footer>
  );
}
