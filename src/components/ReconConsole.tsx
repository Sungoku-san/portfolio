import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronDown, ChevronUp, Terminal } from 'lucide-react';
import { portfolio, type ProjectItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ConsoleEntry {
  id: number;
  command?: string;
  output: ReactNode;
  tone?: 'default' | 'error' | 'accent';
}

interface ReconConsoleProps {
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

const VALID_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'certs',
  'projects',
  'contact',
  'clear',
  'open github',
  'open linkedin',
] as const;

const QUICK_COMMANDS = ['whoami', 'skills', 'certs', 'projects', 'contact'] as const;

let entryId = 0;

function createBootEntries(): ConsoleEntry[] {
  return [
    {
      id: ++entryId,
      output: (
        <div className="space-y-1 text-[11.5px] leading-relaxed text-[#94A3B8]">
          <p>
            <span className="text-emerald-400">●</span> session ready · read-only client simulation
          </p>
          <p>
            Type <span className="text-cyan-300">help</span> or click a command pill below to inspect profile telemetry.
          </p>
        </div>
      ),
    },
  ];
}

export function ReconConsole({ onSelectProject, onCopyEmail }: ReconConsoleProps) {
  const [entries, setEntries] = useState<ConsoleEntry[]>(() => createBootEntries());
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [collapsed, setCollapsed] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries, collapsed]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    setHistory((prev) => (prev[prev.length - 1] === trimmed ? prev : [...prev, trimmed]));
    setHistoryIdx(-1);
    setInput('');
    if (collapsed) setCollapsed(false);

    if (cmd === 'clear') {
      setEntries(createBootEntries());
      return;
    }

    let output: ReactNode;
    let tone: ConsoleEntry['tone'] = 'default';

    switch (cmd) {
      case 'help':
        output = (
          <div className="grid grid-cols-1 gap-x-4 gap-y-1 text-[11.5px] sm:grid-cols-2">
            {[
              ['whoami', 'Identity & focus'],
              ['skills', 'Technical arsenal'],
              ['certs', 'Verified credentials'],
              ['projects', 'Case-study index'],
              ['contact', 'Email, phone & links'],
              ['open github', 'Launch GitHub profile'],
              ['open linkedin', 'Launch LinkedIn profile'],
              ['clear', 'Reset console buffer'],
            ].map(([name, desc]) => (
              <div key={name} className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => execute(name)}
                  className="text-left text-cyan-300 underline-offset-2 hover:underline"
                >
                  {name}
                </button>
                <span className="text-[#64748B]">{desc}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'whoami':
        output = (
          <div className="space-y-1 text-[11.5px] leading-relaxed">
            <p className="font-semibold text-[#F8FAFC]">{portfolio.identity.fullName}</p>
            <p className="text-[#94A3B8]">{portfolio.identity.role}</p>
            <p className="text-[#94A3B8]">
              <span className="text-[#64748B]">edu:</span> {portfolio.identity.education.degree} (
              {portfolio.identity.education.year}) — {portfolio.identity.education.institution}
            </p>
            <p className="text-[#94A3B8]">
              <span className="text-[#64748B]">loc:</span> {portfolio.identity.location} ·{' '}
              {portfolio.identity.openTo}
            </p>
            <p className="text-emerald-400">status: {portfolio.identity.statusText}</p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1.5 text-[11.5px] leading-relaxed">
            <div>
              <span className="text-cyan-300">sec/</span>{' '}
              <span className="text-[#CBD5E1]">
                Kali Linux, Nmap, Wireshark, msfconsole, msfvenom, VirtualBox, VAPT
              </span>
            </div>
            <div>
              <span className="text-emerald-400">ai/</span>{' '}
              <span className="text-[#CBD5E1]">
                Python, FastAPI, WebSockets, OpenCV, Whisper, FFmpeg, Groq, Google GenAI
              </span>
            </div>
            <div>
              <span className="text-[#94A3B8]">sys/</span>{' '}
              <span className="text-[#CBD5E1]">C, C++ (Arduino), Java, JS/TS, React, Git</span>
            </div>
          </div>
        );
        break;

      case 'certs':
        output = (
          <div className="space-y-2 text-[11.5px] leading-relaxed">
            {portfolio.experience.map((item) => (
              <div key={item.id} className="border-l border-cyan-400/35 pl-2.5">
                <p className="text-[#F8FAFC]">
                  {item.role} — <span className="text-[#94A3B8]">{item.organization}</span>
                </p>
                <p className="text-[11px] text-[#64748B]">
                  {item.period} · <span className="text-cyan-300">ID: {item.credentialId}</span>
                </p>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-1.5 text-[11.5px]">
            {portfolio.projects.map((proj, idx) => (
              <div key={proj.id} className="flex flex-wrap items-baseline justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  className="text-left text-[#F8FAFC] transition-colors hover:text-cyan-300"
                >
                  <span className="text-[#64748B]">0{idx + 1}</span> {proj.title}
                </button>
                <span className="text-[10.5px] text-emerald-400/90">
                  [{proj.primaryLanguage}] open ↗
                </span>
              </div>
            ))}
            <p className="pt-1 text-[10.5px] text-[#64748B]">
              Click any project row above to open its architecture drawer.
            </p>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-[11.5px] leading-relaxed">
            <p>
              <span className="text-[#64748B]">email:</span>{' '}
              <button
                type="button"
                onClick={onCopyEmail}
                className="text-cyan-300 underline-offset-2 hover:underline"
              >
                {portfolio.identity.email}
              </button>{' '}
              <span className="text-[10.5px] text-[#64748B]">(click to copy)</span>
            </p>
            <p>
              <span className="text-[#64748B]">phone:</span>{' '}
              <a
                href={portfolio.identity.phoneHref}
                className="text-[#CBD5E1] hover:text-[#F8FAFC]"
              >
                {portfolio.identity.phone}
              </a>
            </p>
            <p className="flex flex-wrap gap-3 pt-0.5">
              <a
                href={portfolio.identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 underline-offset-2 hover:underline"
              >
                github ↗
              </a>
              <a
                href={portfolio.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 underline-offset-2 hover:underline"
              >
                linkedin ↗
              </a>
            </p>
          </div>
        );
        break;

      case 'open github':
        window.open(portfolio.identity.github, '_blank', 'noopener,noreferrer');
        output = (
          <p className="text-[11.5px] text-emerald-400">
            Opened {portfolio.identity.github} in a new tab.
          </p>
        );
        tone = 'accent';
        break;

      case 'open linkedin':
        window.open(portfolio.identity.linkedin, '_blank', 'noopener,noreferrer');
        output = (
          <p className="text-[11.5px] text-emerald-400">
            Opened LinkedIn profile in a new tab.
          </p>
        );
        tone = 'accent';
        break;

      default:
        tone = 'error';
        output = (
          <p className="text-[11.5px] text-[#94A3B8]">
            command not found: <span className="text-rose-300">{trimmed}</span>. Try{' '}
            <button
              type="button"
              onClick={() => execute('help')}
              className="text-cyan-300 underline-offset-2 hover:underline"
            >
              help
            </button>
            .
          </p>
        );
        break;
    }

    setEntries((prev) => [...prev, { id: ++entryId, command: trimmed, output, tone }]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      execute(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      const nextIdx = historyIdx + 1;
      if (nextIdx >= history.length) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx] ?? '');
      }
    } else if (e.key === 'Tab') {
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = VALID_COMMANDS.find((c) => c.startsWith(val));
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    }
  };

  return (
    <SpotlightCard
      accent="cyan"
      className="overflow-hidden border-white/[0.08] bg-black/35"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/50" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
            <Terminal className="h-3 w-3 text-cyan-400" />
            <span>recon-console</span>
            <span className="hidden text-[#475569] sm:inline">· read-only</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Expand Recon Console' : 'Collapse Recon Console'}
          className="flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[10.5px] text-[#64748B] transition-colors hover:bg-white/[0.05] hover:text-[#CBD5E1]"
        >
          {collapsed ? (
            <>
              <span>expand</span>
              <ChevronDown className="h-3 w-3" />
            </>
          ) : (
            <>
              <span>hide</span>
              <ChevronUp className="h-3 w-3" />
            </>
          )}
        </button>
      </div>

      {!collapsed && (
        <div className="flex flex-col">
          {/* Quick-run chips */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.05] px-4 py-2">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => execute(cmd)}
                className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 font-mono text-[10.5px] text-[#94A3B8] transition-colors hover:border-cyan-400/35 hover:bg-cyan-400/10 hover:text-cyan-200"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Terminal output buffer */}
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="h-[235px] cursor-text space-y-3 overflow-y-auto px-4 py-3.5 font-mono sm:h-[260px]"
          >
            {entries.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                {entry.command && (
                  <div className="flex items-center gap-2 text-[11.5px]">
                    <span className="select-none text-emerald-400">$</span>
                    <span className="text-[#F8FAFC]">{entry.command}</span>
                  </div>
                )}
                <div className={entry.command ? 'pl-3.5' : ''}>{entry.output}</div>
              </div>
            ))}
          </div>

          {/* Active prompt */}
          <div className="flex items-center gap-2 border-t border-white/[0.07] bg-black/25 px-4 py-2.5 font-mono text-[12px]">
            <label htmlFor="recon-console-input" className="select-none text-cyan-400">
              mujeeb@portfolio:~$
            </label>
            <input
              id="recon-console-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="help"
              aria-label="Recon Console command input"
              className="min-w-0 flex-1 bg-transparent text-[#F8FAFC] placeholder-[#475569] focus:outline-none"
            />
          </div>
        </div>
      )}
    </SpotlightCard>
  );
}
