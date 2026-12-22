import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { useEscapeKey } from '../hooks/useGlobalShortcut';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEscapeKey(project !== null, onClose);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: '100%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.6 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/[0.1] bg-[#06080E]/95 shadow-[0_8px_48px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
          >
            {/* Top accent hairline */}
            <div
              aria-hidden="true"
              className={`h-[2px] w-full ${
                project.accent === 'emerald'
                  ? 'bg-gradient-to-r from-emerald-400/70 via-cyan-400/40 to-transparent'
                  : 'bg-gradient-to-r from-cyan-400/80 via-emerald-400/40 to-transparent'
              }`}
            />

            {/* Sticky Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                  <span
                    className={
                      project.accent === 'emerald' ? 'text-emerald-300' : 'text-cyan-300'
                    }
                  >
                    {project.category}
                  </span>
                  {project.license && (
                    <>
                      <span className="text-[#475569]">·</span>
                      <span className="text-[#94A3B8]">{project.license}</span>
                    </>
                  )}
                </div>
                <h2
                  id="drawer-project-title"
                  className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-[#F8FAFC]"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-[#94A3B8]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-[#CBD5E1] transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              {/* Action links */}
              <div className="flex flex-wrap items-center gap-2.5">
                {project.repos.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
                      repo.primary
                        ? 'bg-[#F8FAFC] text-[#07080C] hover:bg-cyan-100'
                        : 'border border-white/[0.12] bg-white/[0.04] text-[#F8FAFC] hover:border-cyan-400/35 hover:bg-white/[0.08]'
                    }`}
                  >
                    <Github className="h-3.5 w-3.5" />
                    {repo.label}
                  </a>
                ))}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/[0.08] px-4 py-2 text-xs font-medium text-emerald-200 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/[0.14]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Deployment
                  </a>
                )}
              </div>

              {/* Overview */}
              <section aria-labelledby="drawer-overview-heading">
                <h3
                  id="drawer-overview-heading"
                  className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]"
                >
                  <Layers className="h-3.5 w-3.5 text-cyan-400" />
                  Overview
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.72] text-[#CBD5E1]">
                  {project.overview}
                </p>
              </section>

              {/* Architecture / Pipeline */}
              <section aria-labelledby="drawer-arch-heading">
                <h3
                  id="drawer-arch-heading"
                  className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]"
                >
                  <Cpu className="h-3.5 w-3.5 text-emerald-400" />
                  Architecture &amp; Key Components
                </h3>

                {/* Pipeline flow strip */}
                <div className="mt-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.architectureFlow.map((node, idx) => (
                      <div key={node} className="flex items-center gap-2">
                        <span className="rounded-lg border border-white/[0.09] bg-[#0D1119] px-2.5 py-1 font-mono text-[10.5px] text-[#E2E8F0]">
                          {node}
                        </span>
                        {idx < project.architectureFlow.length - 1 && (
                          <ArrowRight
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0 text-cyan-400/70"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Component breakdown */}
                <div className="mt-4 grid gap-3">
                  {project.architectureComponents.map((node) => (
                    <div
                      key={node.stage}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-cyan-400/80">
                          {node.stage}
                        </span>
                        <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                          {node.component}
                        </h4>
                      </div>
                      <p className="mt-1.5 pl-6 text-[13px] leading-relaxed text-[#94A3B8]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Security & Privacy Design */}
              <section aria-labelledby="drawer-security-heading">
                <h3
                  id="drawer-security-heading"
                  className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Security &amp; Privacy Design
                </h3>
                <ul className="mt-3 space-y-2.5 rounded-xl border border-emerald-400/15 bg-emerald-500/[0.03] p-4">
                  {project.securityDesign.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#CBD5E1]"
                    >
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/85" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Tech Stack */}
              <section aria-labelledby="drawer-stack-heading">
                <h3
                  id="drawer-stack-heading"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]"
                >
                  Tech Stack
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.techStack.map((bucket) => (
                    <div
                      key={bucket.group}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                        {bucket.group}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {bucket.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[#E2E8F0]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-white/[0.07] bg-black/25 px-6 py-3 font-mono text-[10.5px] text-[#64748B] sm:px-8">
              <span>{project.statusLabel}</span>
              <span className="flex items-center gap-1.5">
                Press{' '}
                <kbd className="rounded border border-white/[0.12] bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-[#CBD5E1]">
                  Esc
                </kbd>{' '}
                to close
              </span>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
