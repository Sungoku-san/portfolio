import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Github,
  Hash,
  Layers,
  Linkedin,
  Mail,
  Phone,
  Search,
} from 'lucide-react';
import { portfolio, type ProjectItem } from '../data/portfolio';
import { useEscapeKey } from '../hooks/useGlobalShortcut';

interface PaletteAction {
  id: string;
  group: 'Navigation' | 'Case Studies' | 'Contact' | 'External';
  label: string;
  hint?: string;
  keywords: string;
  icon: ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onCopyPhone: () => void;
  onCopyCredential: (id: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
  onCopyPhone,
  onCopyCredential,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEscapeKey(open, onClose);

  const actions = useMemo<PaletteAction[]>(() => {
    const navActions: PaletteAction[] = portfolio.navigation.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigation',
      label: `Jump to ${item.label}`,
      hint: `#${item.id}`,
      keywords: `navigate section go jump ${item.label} ${item.id}`,
      icon: <Hash className="h-4 w-4 text-[#64748B]" />,
      run: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const projectActions: PaletteAction[] = portfolio.projects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Case Studies',
      label: `Open ${project.title}`,
      hint: project.primaryLanguage,
      keywords: `project case study drawer ${project.title} ${project.tags.join(' ')} ${project.category}`,
      icon: <Layers className="h-4 w-4 text-cyan-400/85" />,
      run: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const contactActions: PaletteAction[] = [
      {
        id: 'copy-email',
        group: 'Contact',
        label: 'Copy email address',
        hint: portfolio.identity.email,
        keywords: 'copy email mail gmail contact message',
        icon: <Mail className="h-4 w-4 text-emerald-400/85" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'copy-phone',
        group: 'Contact',
        label: 'Copy phone number',
        hint: portfolio.identity.phone,
        keywords: 'copy phone call mobile number contact',
        icon: <Phone className="h-4 w-4 text-emerald-400/85" />,
        run: () => {
          onCopyPhone();
          onClose();
        },
      },
      {
        id: 'copy-cred',
        group: 'Contact',
        label: 'Copy UNICYBERS Credential ID',
        hint: 'UVTZ24060036',
        keywords: 'credential badge cert id unicybers vapt ceh uvtz24060036',
        icon: <Copy className="h-4 w-4 text-cyan-400/85" />,
        run: () => {
          onCopyCredential('UVTZ24060036');
          onClose();
        },
      },
    ];

    const externalActions: PaletteAction[] = [
      {
        id: 'open-github',
        group: 'External',
        label: 'Open GitHub Profile',
        hint: portfolio.identity.githubHandle,
        keywords: 'github code repos source sungoku',
        icon: <Github className="h-4 w-4 text-[#CBD5E1]" />,
        run: () => {
          window.open(portfolio.identity.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'External',
        label: 'Open LinkedIn Profile',
        hint: portfolio.identity.linkedinHandle,
        keywords: 'linkedin profile network resume',
        icon: <Linkedin className="h-4 w-4 text-[#CBD5E1]" />,
        run: () => {
          window.open(portfolio.identity.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...navActions, ...projectActions, ...contactActions, ...externalActions];
  }, [onClose, onCopyCredential, onCopyEmail, onCopyPhone, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        (a.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLButtonElement>(
      `[data-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  // Group filtered items preserving order
  const groups = useMemo(() => {
    const map = new Map<string, { item: PaletteAction; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIndex });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/68 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#070910]/94 shadow-[0_24px_64px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-cyan-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Jump to section, open project, copy email..."
                aria-label="Search commands"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none"
              />
              <kbd className="rounded-md border border-white/[0.1] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                Esc
              </kbd>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[#64748B]">
                  No commands match <span className="font-mono text-[#CBD5E1]">"{query}"</span>.
                </div>
              ) : (
                groups.map(([groupName, entries]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <p className="px-3 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#475569]">
                      {groupName}
                    </p>
                    {entries.map(({ item, flatIndex }) => {
                      const active = flatIndex === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-index={flatIndex}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.run}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            active
                              ? 'bg-white/[0.08] text-[#F8FAFC]'
                              : 'text-[#CBD5E1] hover:bg-white/[0.04]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03]">
                              {item.icon}
                            </span>
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2">
                            {item.hint && (
                              <span className="hidden font-mono text-[11px] text-[#64748B] sm:inline">
                                {item.hint}
                              </span>
                            )}
                            {active && <ArrowRight className="h-3.5 w-3.5 text-cyan-400" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer bar */}
            <div className="flex items-center justify-between border-t border-white/[0.07] bg-black/25 px-4 py-2.5 font-mono text-[10.5px] text-[#64748B]">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ execute</span>
              </div>
              <span className="text-[#475569]">Quick Palette</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
