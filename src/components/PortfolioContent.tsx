'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Mail, MessageCircle } from 'lucide-react';
import { FOCUS_AREAS, PROFILE, PROJECTS } from '@/data/profile';
import { ActionButton, SelectorTab } from '@/components/ui/Buttons';
import { ProjectVisual } from '@/components/ProjectVisual';

type FilterKey = 'Todos' | 'Web & 3D' | 'SaaS & IA' | 'Bots & Automação' | 'Produto Digital';
const FILTERS: FilterKey[] = ['Todos', 'Web & 3D', 'SaaS & IA', 'Bots & Automação', 'Produto Digital'];

export function PortfolioContent() {
  const [filter, setFilter] = useState<FilterKey>('Todos');

  const visibleProjects =
    filter === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <main id="topo" className="min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-[1200px] px-6 sm:px-10 pt-36 sm:pt-44 pb-20 sm:pb-28 border-b border-[#141615]/12 dark:border-white/12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-6"
        >
          <p className="text-[13px] font-medium text-[#2D6A5A] dark:text-[#5DA892]">
            {PROFILE.role} · {PROFILE.location}
          </p>

          <h1 className="text-[36px] sm:text-[54px] lg:text-[62px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#141615] dark:text-[#F1EFE9]">
            {PROFILE.headline}
          </h1>

          <p className="max-w-xl text-[16px] sm:text-[17px] leading-[1.6] text-[#535854] dark:text-[#A2A6A3]">
            {PROFILE.bio}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <ActionButton href="#projetos" tone="primary">
              Ver projetos
            </ActionButton>
            <ActionButton
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="secondary"
            >
              <span>Falar no WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
            </ActionButton>
          </div>
        </motion.div>
      </section>

      {/* Projects Showcase */}
      <section id="projetos" className="mx-auto max-w-[1200px] px-6 sm:px-10 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-8 border-b border-[#141615]/12 dark:border-white/12">
          <div className="space-y-1">
            <p className="text-[13px] font-medium text-[#535854] dark:text-[#A2A6A3]">
              Seleção de trabalhos
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-[#141615] dark:text-[#F1EFE9]">
              Projetos em destaque
            </h2>
          </div>

          <div className="flex items-center gap-5 overflow-x-auto pb-1">
            {FILTERS.map((item) => (
              <SelectorTab
                key={item}
                selected={filter === item}
                indicatorId="portfolio-filter-tab"
                onClick={() => setFilter(item)}
              >
                {item}
              </SelectorTab>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#141615]/12 dark:divide-white/12">
          {visibleProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="py-14 sm:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <ProjectVisual project={project} />
                </div>

                <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 text-[12px] font-medium text-[#535854] dark:text-[#A2A6A3]">
                    <span className="text-[#2D6A5A] dark:text-[#5DA892] font-semibold tabular-nums">
                      {project.index}
                    </span>
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.status}</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#141615] dark:text-[#F1EFE9]">
                      {project.title}
                    </h3>
                    <p className="text-[15px] font-medium text-[#535854] dark:text-[#A2A6A3]">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#535854] dark:text-[#A2A6A3]">
                    {project.summary}
                  </p>

                  <ul className="space-y-2 pt-1 text-[13px] sm:text-[14px] text-[#141615] dark:text-[#F1EFE9]">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="text-[#2D6A5A] dark:text-[#5DA892] shrink-0">—</span>
                        <span className="leading-[1.5]">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pt-2 text-[12px] font-medium text-[#535854] dark:text-[#A2A6A3]">
                    {project.stack.join(' · ')}
                  </p>

                  {(project.liveUrl || project.repoUrl) && (
                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <ActionButton
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tone="primary"
                        >
                          <span>Visitar projeto</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
                        </ActionButton>
                      )}
                      {project.repoUrl && (
                        <ActionButton
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tone={project.liveUrl ? 'secondary' : 'primary'}
                        >
                          <Github className="h-4 w-4" strokeWidth={1.75} />
                          <span>Código no GitHub</span>
                        </ActionButton>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Focus Areas */}
      <section
        id="areas"
        className="mx-auto max-w-[1200px] px-6 sm:px-10 py-20 sm:py-24 border-t border-[#141615]/12 dark:border-white/12"
      >
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-[13px] font-medium text-[#2D6A5A] dark:text-[#5DA892]">
              Atuação
            </p>
            <h2 className="text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#141615] dark:text-[#F1EFE9]">
              Do conceito à publicação
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#141615]/12 dark:divide-white/12">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.label}
                className="py-5 first:pt-0 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <h3 className="sm:col-span-4 text-[16px] font-semibold text-[#141615] dark:text-[#F1EFE9]">
                  {area.label}
                </h3>
                <p className="sm:col-span-8 text-[14px] sm:text-[15px] leading-[1.6] text-[#535854] dark:text-[#A2A6A3]">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer
        id="contato"
        className="mx-auto max-w-[1200px] px-6 sm:px-10 pt-20 pb-14 border-t border-[#141615]/12 dark:border-white/12"
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 pb-16">
          <div className="space-y-3 max-w-xl">
            <p className="text-[13px] font-medium text-[#2D6A5A] dark:text-[#5DA892]">
              Contato direto
            </p>
            <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141615] dark:text-[#F1EFE9]">
              Vamos tirar seu próximo projeto do papel?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ActionButton
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="primary"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              <span>{PROFILE.whatsappDisplay}</span>
            </ActionButton>
            <ActionButton
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="secondary"
            >
              <Github className="h-4 w-4" strokeWidth={1.75} />
              <span>GitHub</span>
            </ActionButton>
            {PROFILE.email && (
              <ActionButton href={`mailto:${PROFILE.email}`} tone="secondary">
                <Mail className="h-4 w-4" strokeWidth={1.75} />
                <span>{PROFILE.email}</span>
              </ActionButton>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-[#141615]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12px] text-[#535854] dark:text-[#A2A6A3]">
          <span>
            {PROFILE.name} · {PROFILE.handle}
          </span>
          <span>{PROFILE.location} · 2026</span>
        </div>
      </footer>
    </main>
  );
}
