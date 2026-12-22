import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Phone } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ContactSectionProps {
  onCopyEmail: () => void;
  onCopyPhone: () => void;
  emailCopied: boolean;
  phoneCopied: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ContactSection({
  onCopyEmail,
  onCopyPhone,
  emailCopied,
  phoneCopied,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-4xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <SpotlightCard
          accent="cyan"
          className="overflow-hidden border-white/[0.1] bg-gradient-to-b from-white/[0.045] to-white/[0.015] px-7 py-14 text-center sm:px-12 sm:py-16"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-400/90">
            Contact
          </p>

          <h2
            id="contact-heading"
            className="text-display-gradient mx-auto mt-4 max-w-xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl"
          >
            {portfolio.contact.headline}
          </h2>

          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-[#94A3B8]">
            {portfolio.contact.subcopy}
          </p>

          {/* Primary one-click email CTA */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F8FAFC] px-6 py-3 text-sm font-medium text-[#05060A] shadow-[0_0_32px_rgba(165,243,252,0.16)] transition-all duration-300 hover:bg-cyan-100"
            >
              {emailCopied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" />
                  <span>Copied {portfolio.identity.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{portfolio.identity.email}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onCopyPhone}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 font-mono text-[12.5px] text-[#E2E8F0] backdrop-blur-md transition-all duration-300 hover:border-cyan-500/35 hover:bg-white/[0.08]"
            >
              {phoneCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Phone className="h-3.5 w-3.5 text-cyan-400/85" />
                  <span>{portfolio.identity.phone}</span>
                </>
              )}
            </button>
          </div>

          {/* Minimal social links */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <a
              href={portfolio.identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[12px] text-[#94A3B8] transition-colors duration-300 hover:text-[#F8FAFC]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 text-[#64748B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
            </a>
            <span aria-hidden="true" className="h-3 w-px bg-white/10" />
            <a
              href={portfolio.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[12px] text-[#94A3B8] transition-colors duration-300 hover:text-[#F8FAFC]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 text-[#64748B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
            </a>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
