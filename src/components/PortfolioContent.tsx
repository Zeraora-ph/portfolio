'use client';

import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Mail, MessageCircle } from 'lucide-react';
import { FOCUS_AREAS, PROFILE, PROJECTS } from '@/data/profile';
import { useTheme } from '@/components/ThemeContext';
import { ActionButton, IndexTab } from '@/components/ui/Buttons';
import { ALFRED_LAYERS, ProjectMedia } from '@/components/ProjectVisual';

type FilterKey = 'Todos' | 'Web & IA' | 'Web & 3D' | 'SaaS & IA' | 'Bots & Automação';
const FILTERS: FilterKey[] = ['Todos', 'Web & IA', 'Web & 3D', 'SaaS & IA', 'Bots & Automação'];

export function PortfolioContent() {
  const { theme } = useTheme();
  const surface = theme === 'dark' ? 'dark' : 'light';
  const [filter, setFilter] = useState<FilterKey>('Todos');
  const [heroActiveId, setHeroActiveId] = useState(PROJECTS[0].id);

  const heroProject = PROJECTS.find((p) => p.id === heroActiveId) ?? PROJECTS[0];
  const visibleProjects =
    filter === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const getCount = (item: FilterKey) =>
    item === 'Todos' ? PROJECTS.length : PROJECTS.filter((p) => p.category === item).length;

  const isFiltered = filter !== 'Todos';

  return (
    <MotionConfig reducedMotion="user">
      <main id="topo" className="min-h-screen">
        {/* Asymmetric Swiss Studio Hero com Preview Interativo acima da dobra */}
        <section className="mx-auto max-w-[1360px] px-6 sm:px-10 pt-28 sm:pt-32 pb-16 sm:pb-24 min-h-[calc(100svh-1px)] flex flex-col justify-between">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start my-auto">
            {/* Coluna esquerda — declaração forte */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              <p className="text-[13px] font-medium tracking-[0.01em] text-[#4B4F56] dark:text-[#9AA0A8]">
                <span className="text-[#C8400C] dark:text-[#FF6B35] font-semibold">
                  {PROFILE.role}
                </span>
                <span className="mx-2" aria-hidden="true">
                  /
                </span>
                <span>{PROFILE.location}</span>
              </p>

              <h1 className="text-[40px] sm:text-[58px] xl:text-[72px] font-semibold tracking-[-0.042em] leading-[0.98] text-[#0D0E10] dark:text-[#F2F3F5]">
                Produtos web, IA aplicada e experiências 3D feitas para uso real.
              </h1>

              <p className="max-w-[54ch] text-[16px] sm:text-[18px] leading-[1.58] text-[#4B4F56] dark:text-[#9AA0A8]">
                {PROFILE.bio}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-7">
                <ActionButton href="#projetos" tone="primary" surface={surface}>
                  <span>Explorar projetos</span>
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

            {/* Coluna direita — palco de preview interativo ao vivo */}
            <div className="lg:col-span-5 space-y-5">
              <a
                href={`#projeto-${heroProject.id}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8400C] dark:focus-visible:outline-[#FF6B35]"
                aria-label={`Ver detalhes de ${heroProject.title}`}
              >
                <div className="relative overflow-hidden bg-[#EAECF0] dark:bg-[#15171A] aspect-[16/10]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={heroProject.id}
                      initial={{ opacity: 0.2, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.2, scale: 0.99 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full"
                    >
                      <ProjectMedia project={heroProject} aspectClass="h-full w-full" compact />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </a>

              <div className="divide-y divide-[#0D0E10]/14 dark:divide-[#F2F3F5]/14 border-t border-b border-[#0D0E10]/14 dark:border-[#F2F3F5]/14">
                {PROJECTS.map((project) => {
                  const active = project.id === heroProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onMouseEnter={() => setHeroActiveId(project.id)}
                      onFocus={() => setHeroActiveId(project.id)}
                      onClick={() => setHeroActiveId(project.id)}
                      className="w-full py-3 flex items-center justify-between gap-4 text-left cursor-pointer group transition-colors"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span
                          className={`text-[12px] font-semibold tabular-nums shrink-0 transition-colors ${
                            active
                              ? 'text-[#C8400C] dark:text-[#FF6B35]'
                              : 'text-[#4B4F56] dark:text-[#9AA0A8]'
                          }`}
                        >
                          {project.index}
                        </span>
                        <span
                          className={`text-[14px] font-medium truncate transition-colors ${
                            active
                              ? 'text-[#0D0E10] dark:text-[#F2F3F5]'
                              : 'text-[#4B4F56] group-hover:text-[#0D0E10] dark:text-[#9AA0A8] dark:group-hover:text-[#F2F3F5]'
                          }`}
                        >
                          {project.title}
                        </span>
                      </div>
                      <span className="text-[12px] text-[#4B4F56] dark:text-[#9AA0A8] shrink-0">
                        {project.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-10 flex items-center justify-between text-[12px] text-[#4B4F56] dark:text-[#9AA0A8]">
            <span>{PROFILE.handle} · Portfólio selecionado</span>
            <span className="tabular-nums">04 projetos reais · 2026</span>
          </div>
        </section>

        {/* Galeria Assimétrica / Bento */}
        <section
          id="projetos"
          className="mx-auto max-w-[1360px] px-6 sm:px-10 py-20 sm:py-28 border-t border-[#0D0E10]/14 dark:border-[#F2F3F5]/14"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-[#0D0E10]/14 dark:border-[#F2F3F5]/14">
            <div className="pb-6 space-y-1.5">
              <p className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#C8400C] dark:text-[#FF6B35]">
                Índice de projetos
              </p>
              <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.032em] text-[#0D0E10] dark:text-[#F2F3F5]">
                Trabalhos em produção
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar projetos por categoria"
              className="flex items-center gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {FILTERS.map((item) => (
                <IndexTab
                  key={item}
                  selected={filter === item}
                  count={getCount(item)}
                  indicatorId="swiss-filter-underline"
                  onClick={() => setFilter(item)}
                >
                  {item}
                </IndexTab>
              ))}
            </div>
          </div>

          {/* Layout assimétrico quando em Todos; limpo em coluna única/par quando filtrado */}
          <div className="mt-14 grid lg:grid-cols-12 gap-x-10 gap-y-20">
            {visibleProjects.map((project) => {
              // Protagonista (01 PokéCofre) em largura total
              if (!isFiltered && project.id === 'pokecofre') {
                return (
                  <motion.article
                    key={project.id}
                    id={`projeto-${project.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-12 pb-16 border-b border-[#0D0E10]/14 dark:border-[#F2F3F5]/14 scroll-mt-20"
                  >
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                      <div className="lg:col-span-8">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8400C] dark:focus-visible:outline-[#FF6B35]"
                          aria-label={`Abrir ${project.title}`}
                        >
                          <ProjectMedia project={project} aspectClass="aspect-[16/9]" />
                        </a>
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-[12px] font-medium text-[#4B4F56] dark:text-[#9AA0A8]">
                            <span className="text-[#C8400C] dark:text-[#FF6B35] font-semibold tabular-nums">
                              {project.index} · Destaque
                            </span>
                            <span>
                              {project.category} · {project.status}
                            </span>
                          </div>

                          <h3 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.035em] leading-[1.04] text-[#0D0E10] dark:text-[#F2F3F5]">
                            {project.title}
                          </h3>

                          <p className="text-[15px] leading-[1.6] text-[#4B4F56] dark:text-[#9AA0A8]">
                            {project.summary}
                          </p>

                          <ul className="space-y-2 pt-2 border-t border-[#0D0E10]/12 dark:border-[#F2F3F5]/12 text-[13px] text-[#0D0E10] dark:text-[#F2F3F5]">
                            {project.highlights.map((h) => (
                              <li key={h} className="leading-[1.5]">
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-5 pt-2">
                          <p className="text-[12px] text-[#4B4F56] dark:text-[#9AA0A8]">
                            {project.stack.join(' / ')}
                          </p>
                          <ActionButton
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tone="primary"
                            surface={surface}
                          >
                            <span>Visitar PokéCofre</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
                          </ActionButton>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              }

              // Caso técnico Alfred (04) em faixa horizontal arquitetônica
              if (!isFiltered && project.id === 'alfred') {
                return (
                  <motion.article
                    key={project.id}
                    id={`projeto-${project.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-12 pt-14 border-t border-[#0D0E10]/14 dark:border-[#F2F3F5]/14 scroll-mt-20 space-y-10"
                  >
                    <div className="grid lg:grid-cols-12 gap-8 items-end">
                      <div className="lg:col-span-7 space-y-3">
                        <p className="text-[12px] font-medium text-[#4B4F56] dark:text-[#9AA0A8]">
                          <span className="text-[#C8400C] dark:text-[#FF6B35] font-semibold tabular-nums">
                            {project.index}
                          </span>
                          <span className="mx-2">/</span>
                          <span>{project.category}</span>
                          <span className="mx-2">/</span>
                          <span>{project.status}</span>
                        </p>
                        <h3 className="text-[30px] sm:text-[38px] font-semibold tracking-[-0.032em] leading-[1.06] text-[#0D0E10] dark:text-[#F2F3F5]">
                          {project.title}
                        </h3>
                        <p className="max-w-[60ch] text-[15px] leading-[1.6] text-[#4B4F56] dark:text-[#9AA0A8]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="lg:col-span-5 flex lg:justify-end">
                        <ActionButton
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tone="primary"
                          surface={surface}
                        >
                          <Github className="h-4 w-4" strokeWidth={1.75} />
                          <span>Código no GitHub</span>
                        </ActionButton>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-[#0D0E10]/14 dark:border-[#F2F3F5]/14">
                      {ALFRED_LAYERS.map((layer) => (
                        <div key={layer.stage} className="space-y-3">
                          <p className="text-[12px] font-semibold text-[#C8400C] dark:text-[#FF6B35] tabular-nums">
                            {layer.index} · {layer.stage}
                          </p>
                          <ul className="space-y-1.5 text-[14px] text-[#0D0E10] dark:text-[#F2F3F5]">
                            {layer.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <p className="text-[12px] text-[#4B4F56] dark:text-[#9AA0A8]">
                      {project.stack.join(' / ')}
                    </p>
                  </motion.article>
                );
              }

              // Par de galeria (02 MFE & 03 Slothlux) ou item filtrado
              return (
                <motion.article
                  key={project.id}
                  id={`projeto-${project.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`${
                    isFiltered ? 'lg:col-span-12 max-w-4xl' : 'lg:col-span-6'
                  } flex flex-col scroll-mt-20 space-y-6`}
                >
                  <a
                    href={project.liveUrl ?? project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8400C] dark:focus-visible:outline-[#FF6B35]"
                    aria-label={`Abrir ${project.title}`}
                  >
                    <ProjectMedia project={project} aspectClass="aspect-[16/10]" />
                  </a>

                  <div className="space-y-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-[12px] font-medium text-[#4B4F56] dark:text-[#9AA0A8]">
                      <span className="text-[#C8400C] dark:text-[#FF6B35] font-semibold tabular-nums">
                        {project.index}
                      </span>
                      <span>
                        {project.category} · {project.status}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0D0E10] dark:text-[#F2F3F5]">
                        {project.title}
                      </h3>
                      <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#4B4F56] dark:text-[#9AA0A8]">
                        {project.summary}
                      </p>
                    </div>

                    <p className="text-[12px] text-[#4B4F56] dark:text-[#9AA0A8] mt-auto pt-2">
                      {project.stack.join(' / ')}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-6">
                      {project.liveUrl && (
                        <ActionButton
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tone="secondary"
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
                          tone="secondary"
                          surface={surface}
                        >
                          <Github className="h-4 w-4" strokeWidth={1.75} />
                          <span>Código no GitHub</span>
                        </ActionButton>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Ledger Horizontal de Atuação */}
        <section
          id="atuacao"
          className="mx-auto max-w-[1360px] px-6 sm:px-10 py-20 sm:py-24 border-t border-[#0D0E10]/14 dark:border-[#F2F3F5]/14"
        >
          <div className="mb-12 space-y-1.5">
            <p className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#C8400C] dark:text-[#FF6B35]">
              Atuação
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-[#0D0E10] dark:text-[#F2F3F5]">
              Do conceito à publicação
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {FOCUS_AREAS.map((area, idx) => (
              <div
                key={area.label}
                className="border-t border-[#0D0E10]/20 dark:border-[#F2F3F5]/20 pt-5 space-y-3"
              >
                <span className="text-[12px] font-semibold text-[#C8400C] dark:text-[#FF6B35] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#0D0E10] dark:text-[#F2F3F5]">
                  {area.label}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#4B4F56] dark:text-[#9AA0A8]">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer / Contato de Alto Contraste */}
        <footer
          id="contato"
          className="mx-auto max-w-[1360px] px-6 sm:px-10 pt-20 pb-12 border-t border-[#0D0E10]/14 dark:border-[#F2F3F5]/14"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-end pb-16">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#C8400C] dark:text-[#FF6B35]">
                Contato direto
              </p>
              <h2 className="text-[32px] sm:text-[48px] font-semibold tracking-[-0.036em] leading-[1.03] text-[#0D0E10] dark:text-[#F2F3F5]">
                Tem uma ideia? Vamos colocar em produção.
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-7">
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

          <div className="pt-6 border-t border-[#0D0E10]/12 dark:border-[#F2F3F5]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12px] text-[#4B4F56] dark:text-[#9AA0A8]">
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
