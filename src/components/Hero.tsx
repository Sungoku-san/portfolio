import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { portfolio, type ProjectItem } from '../data/portfolio';
import { ReconConsole } from './ReconConsole';

interface HeroProps {
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero({ onSelectProject, onCopyEmail, emailCopied }: HeroProps) {
  return (
    <section
      id="overview"
      aria-label="Introduction"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Cinematic Typography & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="lg:col-span-7"
        >
          {/* Live availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
            className="mb-8 inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.06] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
            </span>
            <span className="truncate font-mono text-[11px] font-medium tracking-tight text-emerald-300">
              {portfolio.identity.statusText}
            </span>
          </motion.div>

          {/* Display Title with silver-to-ice-cyan gradient */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="bg-gradient-to-b from-white to-cyan-100/70 bg-clip-text font-display text-4xl font-bold leading-[1.03] tracking-[-0.04em] text-transparent sm:text-5xl lg:text-[3.65rem]"
          >
            {portfolio.identity.displayName}
          </motion.h1>

          {/* Role line in crisp monospace */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="mt-5 font-mono text-[12.5px] leading-relaxed tracking-tight text-cyan-300/90 sm:text-[13.5px]"
          >
            {portfolio.identity.role}
          </motion.p>

          {/* Short 2-line punchy summary */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            className="mt-6 max-w-xl text-[15.5px] leading-[1.75] text-[#94A3B8] sm:text-base"
          >
            {portfolio.identity.summaryLine1}
            <br className="hidden sm:block" /> {portfolio.identity.summaryLine2}
          </motion.p>

          {/* Pill CTAs + social icon buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] px-6 py-3 text-sm font-medium text-[#05060A] shadow-[0_0_28px_rgba(165,243,252,0.16)] transition-all duration-300 hover:bg-cyan-100"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#F8FAFC] backdrop-blur-md transition-all duration-300 hover:border-cyan-500/35 hover:bg-white/[0.08]"
            >
              {emailCopied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#94A3B8]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={portfolio.identity.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#94A3B8] backdrop-blur-md transition-all duration-300 hover:border-cyan-500/35 hover:bg-white/[0.08] hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={portfolio.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#94A3B8] backdrop-blur-md transition-all duration-300 hover:border-cyan-500/35 hover:bg-white/[0.08] hover:text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Sleek Frosted-Glass Recon Console */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
          className="lg:col-span-5"
        >
          <ReconConsole onSelectProject={onSelectProject} onCopyEmail={onCopyEmail} />
        </motion.div>
      </div>
    </section>
  );
}
