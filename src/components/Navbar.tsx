import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Keyboard, Menu, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onOpenPalette: () => void;
}

export function Navbar({ activeSection, onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-5 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 md:justify-center">
        {/* Desktop Floating Frosted Pill Dock */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 px-3 py-2 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)] backdrop-blur-md md:flex"
        >
          <ul className="flex items-center gap-0.5 px-1">
            {portfolio.navigation.map((item) => {
              const active = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={active ? 'location' : undefined}
                    className={`relative block rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 ${
                      active ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                        className="absolute inset-0 z-0 rounded-full border border-white/[0.12] bg-white/[0.09] shadow-[0_0_20px_rgba(34,211,238,0.08)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                        />
                      )}
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <span aria-hidden="true" className="mx-1.5 h-4 w-px bg-white/10" />

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-[#CBD5E1] transition-all duration-300 hover:border-cyan-500/40 hover:bg-cyan-400/[0.08] hover:text-cyan-100"
          >
            <Keyboard className="h-3.5 w-3.5 text-cyan-400/85 transition-transform duration-300 group-hover:scale-105" />
            <span>Press Ctrl+K</span>
          </button>
        </nav>

        {/* Mobile Compact Pill Header */}
        <div className="flex w-full items-center justify-between rounded-full border border-white/10 bg-black/45 px-4 py-2.5 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)] backdrop-blur-md md:hidden">
          <a
            href="#overview"
            className="font-display text-sm font-semibold tracking-tight text-[#F8FAFC]"
          >
            {portfolio.identity.shortName}
            <span className="text-cyan-400">.</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] text-[#CBD5E1]"
            >
              <Keyboard className="h-3 w-3 text-cyan-400" />
              <span>Ctrl+K</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#E2E8F0]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2.5 max-w-6xl rounded-2xl border border-white/10 bg-[#07090F]/95 p-2 shadow-[0_16px_48px_rgba(0,0,0,0.65)] backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {portfolio.navigation.map((item) => {
                const active = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-white/[0.08] text-[#F8FAFC]'
                          : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            active ? 'bg-cyan-400' : 'bg-white/15'
                          }`}
                        />
                        {item.label}
                      </span>
                      <span className="font-mono text-[10.5px] text-[#475569]">
                        0{item.shortcut}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
