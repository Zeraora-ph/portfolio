'use client';

import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Mail, MessageCircle } from 'lucide-react';
import { FOCUS_AREAS, PROFILE, PROJECTS } from '@/data/profile';
import { useTheme } from '@/components/ThemeContext';
import { ActionButton } from '@/components/ui/Buttons';
import { ProjectMedia } from '@/components/ProjectVisual';
import { PinnedProjectShowcase } from '@/components/PinnedProjectShowcase';

export function PortfolioContent() {
  const { theme } = useTheme();
  const surface = theme === 'dark' ? 'dark' : 'light';
  const [heroActiveId, setHeroActiveId] = useState(PROJECTS[0].id);

  const heroProject = PROJECTS.find((p) => p.id === heroActiveId) ?? PROJECTS[0];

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
                href="#projetos"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8400C] dark:focus-visible:outline-[#FF6B35]"
                aria-label={`Ir para a sequência de projetos — ${heroProject.title}`}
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

        {/* Seção fixa ao rolar (Pinned Scrollytelling) */}
        <PinnedProjectShowcase />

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
