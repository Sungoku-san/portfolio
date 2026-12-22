import { motion } from 'framer-motion';
import { Award, BadgeCheck, Briefcase, Check, Copy, GraduationCap } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ExperienceTimelineProps {
  onCopyCredential: (id: string) => void;
  copiedValue: string | null;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExperienceTimeline({
  onCopyCredential,
  copiedValue,
}: ExperienceTimelineProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mb-14 max-w-2xl"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400/90">
          Experience &amp; Credentials
        </p>
        <h2
          id="experience-heading"
          className="text-display-gradient mt-3 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
        >
          Verified training &amp; hands-on VAPT lineage.
        </h2>
      </motion.div>

      <div className="relative space-y-6 pl-8 sm:pl-12">
        {/* Glowing vertical hairline gradient rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-cyan-500/40 via-white/10 to-transparent sm:left-[15px]"
        />

        {portfolio.experience.map((item, idx) => {
          const isIntern = item.type === 'internship';
          const isCopied = copiedValue === item.credentialId;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: EASE }}
              className="relative"
            >
              {/* Frosted glass timeline node */}
              <span
                aria-hidden="true"
                className={`absolute -left-8 top-8 flex h-6 w-6 items-center justify-center rounded-full border bg-[#05060A]/90 shadow-[0_0_16px_rgba(34,211,238,0.18)] backdrop-blur-md sm:-left-12 sm:h-8 sm:w-8 ${
                  isIntern
                    ? 'border-cyan-400/45 text-cyan-300'
                    : 'border-emerald-400/45 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.18)]'
                }`}
              >
                {isIntern ? (
                  <Briefcase className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                ) : (
                  <Award className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                )}
              </span>

              <SpotlightCard accent={isIntern ? 'cyan' : 'emerald'} className="p-7 sm:p-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-2xl space-y-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                      <span className={isIntern ? 'text-cyan-300' : 'text-emerald-300'}>
                        {isIntern ? 'Internship' : 'Training'}
                      </span>
                      <span className="text-[#475569]">·</span>
                      <span className="text-[#94A3B8]">{item.period}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-[#F8FAFC] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-[#CBD5E1]">{item.organization}</p>
                    <p className="pt-1 text-[14px] leading-relaxed text-[#94A3B8]">
                      {item.summary}
                    </p>
                  </div>

                  {/* Verified credential pill */}
                  <button
                    type="button"
                    onClick={() => onCopyCredential(item.credentialId)}
                    title="Copy credential ID"
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-emerald-400/25 bg-emerald-500/[0.06] px-4 py-2 font-mono text-[11px] text-emerald-200 transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500/[0.12]"
                  >
                    <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{item.credentialId}</span>
                    {isCopied ? (
                      <Check className="h-3 w-3 text-emerald-300" />
                    ) : (
                      <Copy className="h-3 w-3 text-emerald-400/65" />
                    )}
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-0.5 font-mono text-[10.5px] text-[#94A3B8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}

        {/* Minimal Education node */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.16, ease: EASE }}
          className="relative"
        >
          <span
            aria-hidden="true"
            className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#05060A]/90 text-[#CBD5E1] sm:-left-12 sm:h-8 sm:w-8"
          >
            <GraduationCap className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </span>

          <SpotlightCard accent="mono" className="px-7 py-5 sm:px-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-base font-medium text-[#F8FAFC]">
                {portfolio.identity.education.degree} — {portfolio.identity.education.institution}
              </p>
              <span className="font-mono text-[11px] text-[#94A3B8]">
                {portfolio.identity.education.year}
              </span>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
