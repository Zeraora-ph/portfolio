'use client';

import { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Mail, MessageCircle } from 'lucide-react';
import { FOCUS_AREAS, PROFILE, PROJECTS } from '@/data/profile';
import { useTheme } from '@/components/ThemeContext';
import { ActionButton, SelectorTab, SelectorWell } from '@/components/ui/Buttons';
import { ProjectVisual } from '@/components/ProjectVisual';

type FilterKey = 'Todos' | 'Web & IA' | 'Web & 3D' | 'SaaS & IA' | 'Bots & Automação';
const FILTERS: FilterKey[] = ['Todos', 'Web & IA', 'Web & 3D', 'SaaS & IA', 'Bots & Automação'];

export function PortfolioContent() {
  const { theme } = useTheme();
  const surface = theme === 'dark' ? 'dark' : 'light';
  const [filter, setFilter] = useState<FilterKey>('Todos');

  const visibleProjects =
    filter === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <MotionConfig reducedMotion="user">
      <main id="topo" className="min-h-screen">
        {/* Hero editorial limpo com respiro até a dobra */}
        <section className="mx-auto max-w-[1200px] px-6 sm:px-10 min-h-[calc(100svh-1px)] flex flex-col justify-between pt-32 sm:pt-40 pb-12 sm:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-7 my-auto"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#215C4B] dark:bg-[#6BC0A6]" />
              <p className="text-[13px] font-medium text-[#215C4B] dark:text-[#6BC0A6]">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </div>

            <h1 className="text-[38px] sm:text-[56px] lg:text-[66px] font-semibold tracking-[-0.036em] leading-[1.04] text-[#18191B] dark:text-[#F3EFE6]">
              {PROFILE.headline}
            </h1>

            <p className="max-w-xl text-[16px] sm:text-[18px] leading-[1.6] text-[#52545A] dark:text-[#A5A8AE]">
              {PROFILE.bio}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-7">
              <ActionButton href="#projetos" tone="primary" surface={surface}>
                <span>Ver projetos</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" strokeWidth={1.75} />
              </ActionButton>
              <ActionButton
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                tone="secondary"
                surface={surface}
              >
                <span>Falar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
              </ActionButton>
            </div>
          </motion.div>

          {/* Índice editorial horizontal sem caixas */}
          <div className="pt-8 border-t border-[#18191B]/12 dark:border-[#F3EFE6]/12 grid grid-cols-2 sm:grid-cols-4 gap-6 text-[13px]">
            {PROJECTS.map((project) => (
              <a
                key={project.id}
                href={`#projeto-${project.id}`}
                className="group space-y-1 transition-colors"
              >
                <p className="text-[12px] font-semibold tabular-nums text-[#215C4B] dark:text-[#6BC0A6]">
                  {project.index}
                </p>
                <p className="font-medium text-[#18191B] dark:text-[#F3EFE6] group-hover:text-[#215C4B] dark:group-hover:text-[#6BC0A6] transition-colors">
                  {project.title}
                </p>
                <p className="text-[12px] text-[#52545A] dark:text-[#A5A8AE] leading-[1.35]">
                  {project.category} · {project.status}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Projects Showcase */}
        <section
          id="projetos"
          className="mx-auto max-w-[1200px] px-6 sm:px-10 py-20 sm:py-28 border-t border-[#18191B]/12 dark:border-[#F3EFE6]/12"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-[#18191B]/12 dark:border-[#F3EFE6]/12">
            <div className="space-y-1.5">
              <p className="text-[13px] font-medium text-[#52545A] dark:text-[#A5A8AE]">
                Seleção de trabalhos reais
              </p>
              <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.028em] text-[#18191B] dark:text-[#F3EFE6]">
                Projetos em destaque
              </h2>
            </div>

            <SelectorWell aria-label="Filtrar projetos por categoria">
              {FILTERS.map((item) => (
                <SelectorTab
                  key={item}
                  selected={filter === item}
                  indicatorId="portfolio-filter-cap"
                  onClick={() => setFilter(item)}
                >
                  {item}
                </SelectorTab>
              ))}
            </SelectorWell>
          </div>

          <div className="divide-y divide-[#18191B]/12 dark:divide-[#F3EFE6]/12">
            {visibleProjects.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  id={`projeto-${project.id}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="py-14 sm:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center scroll-mt-20"
                >
                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                    {project.liveUrl || project.repoUrl ? (
                      <a
                        href={project.liveUrl ?? project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir ${project.title}`}
                        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#215C4B] dark:focus-visible:outline-[#6BC0A6] rounded-[6px]"
                      >
                        <ProjectVisual project={project} />
                      </a>
                    ) : (
                      <ProjectVisual project={project} />
                    )}
                  </div>

                  <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3 text-[12px] font-medium text-[#52545A] dark:text-[#A5A8AE]">
                      <span className="text-[#215C4B] dark:text-[#6BC0A6] font-semibold tabular-nums">
                        {project.index}
                      </span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.028em] leading-[1.1] text-[#18191B] dark:text-[#F3EFE6]">
                        {project.title}
                      </h3>
                      <p className="text-[15px] font-medium text-[#52545A] dark:text-[#A5A8AE]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#52545A] dark:text-[#A5A8AE]">
                      {project.summary}
                    </p>

                    <ul className="space-y-2.5 pt-1 text-[13px] sm:text-[14px] text-[#18191B] dark:text-[#F3EFE6]">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5">
                          <span aria-hidden="true" className="text-[#215C4B] dark:text-[#6BC0A6] shrink-0">
                            —
                          </span>
                          <span className="leading-[1.52]">{h}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="pt-2 text-[12px] font-medium text-[#52545A] dark:text-[#A5A8AE]">
                      {project.stack.join(' · ')}
                    </p>

                    {(project.liveUrl || project.repoUrl) && (
                      <div className="pt-3 flex flex-wrap items-center gap-6">
                        {project.liveUrl && (
                          <ActionButton
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tone="primary"
                            surface={surface}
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
                            surface={surface}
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
          className="mx-auto max-w-[1200px] px-6 sm:px-10 py-20 sm:py-24 border-t border-[#18191B]/12 dark:border-[#F3EFE6]/12"
        >
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-[13px] font-medium text-[#215C4B] dark:text-[#6BC0A6]">
                Atuação
              </p>
              <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#18191B] dark:text-[#F3EFE6]">
                Do conceito à publicação
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#18191B]/12 dark:divide-[#F3EFE6]/12">
              {FOCUS_AREAS.map((area) => (
                <div
                  key={area.label}
                  className="py-5 first:pt-0 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <h3 className="sm:col-span-4 text-[16px] font-semibold text-[#18191B] dark:text-[#F3EFE6]">
                    {area.label}
                  </h3>
                  <p className="sm:col-span-8 text-[14px] sm:text-[15px] leading-[1.6] text-[#52545A] dark:text-[#A5A8AE]">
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
          className="mx-auto max-w-[1200px] px-6 sm:px-10 pt-20 pb-14 border-t border-[#18191B]/12 dark:border-[#F3EFE6]/12"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 pb-16">
            <div className="space-y-3 max-w-xl">
              <p className="text-[13px] font-medium text-[#215C4B] dark:text-[#6BC0A6]">
                Contato direto
              </p>
              <h2 className="text-[30px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#18191B] dark:text-[#F3EFE6]">
                Vamos tirar seu próximo projeto do papel?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-7">
              <ActionButton
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                tone="primary"
                surface={surface}
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>{PROFILE.whatsappDisplay}</span>
              </ActionButton>
              <ActionButton
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                tone="secondary"
                surface={surface}
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span>GitHub</span>
              </ActionButton>
              {PROFILE.email && (
                <ActionButton href={`mailto:${PROFILE.email}`} tone="secondary" surface={surface}>
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  <span>{PROFILE.email}</span>
                </ActionButton>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-[#18191B]/10 dark:border-[#F3EFE6]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12px] text-[#52545A] dark:text-[#A5A8AE]">
            <span>
              {PROFILE.name} · {PROFILE.handle}
            </span>
            <span>{PROFILE.location} · 2026</span>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
