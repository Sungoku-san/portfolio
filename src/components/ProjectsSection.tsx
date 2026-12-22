import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { portfolio, type ProjectItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const featured = portfolio.projects.filter((p) => p.tier === 'featured');
  const secondary = portfolio.projects.filter((p) => p.tier === 'secondary');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="mb-14 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-400/90">
            Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="text-display-gradient mt-3 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
          >
            Selected engineering case studies.
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
          Click any card for architecture &amp; source
        </p>
      </motion.div>

      {/* Primary 3-card grid — ultra-clean: Title, 1-line pitch, 3-4 pills, Case Study -> */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {featured.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
            className="flex"
          >
            <SpotlightCard
              accent={project.accent}
              className="flex w-full cursor-pointer flex-col p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_48px_-12px_rgba(34,211,238,0.12)] sm:p-8"
              role="button"
              tabIndex={0}
              aria-label={`Open case study for ${project.title}`}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
            >
              <div className="flex h-full flex-col justify-between gap-10">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-[#F8FAFC] transition-colors duration-300 group-hover:text-cyan-100">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#94A3B8]">
                    {project.pitch}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10.5px] text-[#CBD5E1] transition-colors duration-300 group-hover:border-cyan-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-[#E2E8F0] transition-colors duration-300 group-hover:text-cyan-300">
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                      {project.license ?? project.primaryLanguage}
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.article>
        ))}
      </div>

      {/* Secondary Card — LinguaBridge */}
      {secondary.length > 0 && (
        <div className="mt-5">
          {secondary.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, ease: EASE }}
            >
              <SpotlightCard
                accent={project.accent}
                className="cursor-pointer p-7 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_-12px_rgba(16,185,129,0.1)] sm:p-8"
                role="button"
                tabIndex={0}
                aria-label={`Open case study for ${project.title}`}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-[#F8FAFC] transition-colors duration-300 group-hover:text-emerald-100">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                        Secondary
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#94A3B8]">
                      {project.pitch}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10.5px] text-[#CBD5E1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11.5px] font-medium text-[#E2E8F0] transition-colors duration-300 group-hover:text-emerald-300">
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
