import { motion } from 'framer-motion';
import { Code2, Cpu, LayoutPanelLeft, ShieldCheck } from 'lucide-react';
import { portfolio, type SkillGroup } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP: Record<SkillGroup['iconName'], typeof ShieldCheck> = {
  shield: ShieldCheck,
  cpu: Cpu,
  code: Code2,
  layout: LayoutPanelLeft,
};

const SPAN_MAP: Record<SkillGroup['span'], string> = {
  large: 'md:col-span-2 lg:col-span-8',
  medium: 'md:col-span-1 lg:col-span-4',
  'medium-wide': 'md:col-span-1 lg:col-span-7',
  small: 'md:col-span-1 lg:col-span-5',
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ArsenalBento() {
  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mb-14 max-w-2xl"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-400/90">
          Technical Arsenal
        </p>
        <h2
          id="arsenal-heading"
          className="text-display-gradient mt-3 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
        >
          Offensive labs, defensive tooling &amp; AI systems.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {portfolio.arsenal.map((group, idx) => {
          const Icon = ICON_MAP[group.iconName];

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: idx * 0.06, ease: EASE }}
              className={SPAN_MAP[group.span]}
            >
              <SpotlightCard accent={group.accent} className="h-full p-7 sm:p-8">
                <div className="flex h-full flex-col justify-between gap-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-500 ${
                          group.accent === 'cyan'
                            ? 'border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300 group-hover:border-cyan-400/40'
                            : group.accent === 'emerald'
                              ? 'border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300 group-hover:border-emerald-400/40'
                              : 'border-white/10 bg-white/[0.04] text-[#E2E8F0] group-hover:border-cyan-400/30'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                          {group.eyebrow}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-xl">
                          {group.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[13.5px] leading-relaxed text-[#94A3B8]">
                      {group.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-all duration-300 ${
                            group.accent === 'cyan'
                              ? 'border-cyan-400/15 bg-cyan-400/[0.04] text-cyan-100/90 group-hover:border-cyan-400/30'
                              : group.accent === 'emerald'
                                ? 'border-emerald-400/15 bg-emerald-400/[0.04] text-emerald-100/90 group-hover:border-emerald-400/30'
                                : 'border-white/[0.09] bg-white/[0.03] text-[#E2E8F0] group-hover:border-white/20'
                          }`}
                        >
                          <span>{item.name}</span>
                          {item.detail && (
                            <span className="text-[10px] text-[#64748B]">({item.detail})</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
