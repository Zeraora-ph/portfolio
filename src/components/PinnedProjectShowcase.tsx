'use client';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/profile';
import { useTheme } from '@/components/ThemeContext';
import { ActionButton } from '@/components/ui/Buttons';
import { ProjectMedia } from '@/components/ProjectVisual';

const TOTAL = PROJECTS.length;

function PinnedProjectSlide({
  project,
  index,
  progress,
  surface,
}: {
  project: ProjectItem;
  index: number;
  progress: MotionValue<number>;
  surface: 'light' | 'dark';
}) {
  const step = 1 / TOTAL;
  const start = index * step;
  const end = (index + 1) * step;

  // Janelas suaves de entrada, foco total e saída (compositor-only: transform + opacity)
  const enterStart = index === 0 ? 0 : Math.max(0, start - 0.045);
  const enterEnd = index === 0 ? 0.001 : start + 0.06;
  const exitStart = index === TOTAL - 1 ? 1 : end - 0.06;
  const exitEnd = index === TOTAL - 1 ? 1.001 : Math.min(1, end + 0.04);

  const opacity = useTransform(
    progress,
    index === 0
      ? [0, exitStart, exitEnd]
      : index === TOTAL - 1
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    index === 0 ? [1, 1, 0] : index === TOTAL - 1 ? [0, 1, 1] : [0, 1, 1, 0]
  );

  // A lâmina do projeto sobe de baixo como uma carta saindo do envelope/deck e recua suavemente
  const mediaY = useTransform(
    progress,
    index === 0
      ? [0, exitStart, exitEnd]
      : index === TOTAL - 1
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    index === 0
      ? ['0%', '0%', '-10%']
      : index === TOTAL - 1
      ? ['18%', '0%', '0%']
      : ['18%', '0%', '0%', '-10%']
  );

  const mediaScale = useTransform(
    progress,
    index === 0
      ? [0, exitStart, exitEnd]
      : index === TOTAL - 1
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    index === 0 ? [1, 1, 0.94] : index === TOTAL - 1 ? [0.92, 1, 1] : [0.92, 1, 1, 0.94]
  );

  const mediaRotateX = useTransform(
    progress,
    index === 0
      ? [0, exitStart, exitEnd]
      : index === TOTAL - 1
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    index === 0 ? [0, 0, -4] : index === TOTAL - 1 ? [6, 0, 0] : [6, 0, 0, -4]
  );

  const textY = useTransform(
    progress,
    index === 0
      ? [0, exitStart, exitEnd]
      : index === TOTAL - 1
      ? [enterStart, enterEnd, 1]
      : [enterStart, enterEnd, exitStart, exitEnd],
    index === 0
      ? [0, 0, -28]
      : index === TOTAL - 1
      ? [36, 0, 0]
      : [36, 0, 0, -28]
  );

  // Só mantém clique ativo na lâmina em foco
  const [isInteractive, setIsInteractive] = useState(index === 0);

  useMotionValueEvent(progress, 'change', (latest) => {
    const active = Math.min(TOTAL - 1, Math.max(0, Math.floor(latest * TOTAL)));
    setIsInteractive(active === index);
  });

  return (
    <motion.article
      style={{
        opacity,
        pointerEvents: isInteractive ? 'auto' : 'none',
        zIndex: isInteractive ? 20 : 10,
      }}
      aria-hidden={!isInteractive}
      className="absolute inset-0 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Palco visual com efeito de lâmina saindo do deck em perspectiva */}
      <div className="lg:col-span-7 [perspective:1200px]">
        <motion.div
          style={{
            y: mediaY,
            scale: mediaScale,
            rotateX: mediaRotateX,
            transformStyle: 'preserve-3d',
          }}
          className="will-change-transform origin-center"
        >
          <a
            href={project.liveUrl ?? project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isInteractive ? 0 : -1}
            aria-label={`Abrir ${project.title}`}
            className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8400C] dark:focus-visible:outline-[#FF6B35]"
          >
            <div className="relative overflow-hidden bg-[#EAECF0] dark:bg-[#15171A] shadow-[0_28px_70px_-34px_rgba(13,14,16,0.42)] dark:shadow-[0_32px_80px_-28px_rgba(0,0,0,0.75)]">
              <ProjectMedia project={project} aspectClass="aspect-[16/10]" />
            </div>
          </a>
        </motion.div>
      </div>

      {/* Especificações do capítulo sincronizadas ao scroll */}
      <motion.div
        style={{ y: textY }}
        className="lg:col-span-5 space-y-5 will-change-transform"
      >
        <div className="flex items-center gap-3 text-[12px] font-medium text-[#4B4F56] dark:text-[#9AA0A8]">
          <span className="text-[#C8400C] dark:text-[#FF6B35] font-semibold tabular-nums">
            {project.index} / {String(TOTAL).padStart(2, '0')}
          </span>
          <span aria-hidden="true">/</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.status}</span>
        </div>

        <div className="space-y-2">
          <h3 className="text-[32px] sm:text-[42px] xl:text-[48px] font-semibold tracking-[-0.036em] leading-[1.02] text-[#0D0E10] dark:text-[#F2F3F5]">
            {project.title}
          </h3>
          <p className="text-[15px] sm:text-[16px] font-medium text-[#4B4F56] dark:text-[#9AA0A8]">
            {project.subtitle}
          </p>
        </div>

        <p className="text-[14px] sm:text-[15px] leading-[1.62] text-[#4B4F56] dark:text-[#9AA0A8] max-w-[48ch]">
          {project.summary}
        </p>

        <ul className="hidden sm:block space-y-2 pt-3 border-t border-[#0D0E10]/14 dark:border-[#F2F3F5]/14 text-[13px] text-[#0D0E10] dark:text-[#F2F3F5]">
          {project.highlights.slice(0, 2).map((h) => (
            <li key={h} className="leading-[1.48]">
              {h}
            </li>
          ))}
        </ul>

        <p className="text-[12px] text-[#4B4F56] dark:text-[#9AA0A8] pt-1">
          {project.stack.join(' / ')}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-6">
          {project.liveUrl && (
            <ActionButton
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="primary"
              surface={surface}
              tabIndex={isInteractive ? 0 : -1}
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
              tabIndex={isInteractive ? 0 : -1}
            >
              <Github className="h-4 w-4" strokeWidth={1.75} />
              <span>Código no GitHub</span>
            </ActionButton>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}

/**
 * Palco fixo (sticky scrollytelling) — a viewport permanece na mesma região enquanto
 * o scroll avança suavemente por cada projeto como uma sequência de lâminas em perspectiva.
 * Importante: sem useSpring em volta de scrollYProgress (Lenis já suaviza o scroll).
 */
export function PinnedProjectShowcase() {
  const { theme } = useTheme();
  const surface = theme === 'dark' ? 'dark' : 'light';
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = Math.min(TOTAL - 1, Math.max(0, Math.floor(latest * TOTAL)));
    setActiveIndex(next);
  });

  // Fallback acessível se prefers-reduced-motion estiver ativo
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const jumpToChapter = (idx: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetProgress = (idx + 0.35) / TOTAL;
    window.scrollTo({
      top: containerTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  if (mounted && prefersReduced) {
    return (
      <section
        id="projetos"
        className="mx-auto max-w-[1360px] px-6 sm:px-10 py-20 border-t border-[#0D0E10]/14 dark:border-[#F2F3F5]/14 space-y-20"
      >
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            id={`projeto-${project.id}`}
            className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-7">
              <ProjectMedia project={project} aspectClass="aspect-[16/10]" />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[12px] font-semibold text-[#C8400C] dark:text-[#FF6B35] tabular-nums">
                {project.index} · {project.category} · {project.status}
              </p>
              <h3 className="text-[32px] font-semibold tracking-[-0.03em] text-[#0D0E10] dark:text-[#F2F3F5]">
                {project.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#4B4F56] dark:text-[#9AA0A8]">
                {project.summary}
              </p>
              <div className="pt-2">
                <ActionButton
                  href={project.liveUrl ?? project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="primary"
                  surface={surface}
                >
                  <span>{project.liveUrl ? 'Visitar projeto' : 'Código no GitHub'}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </ActionButton>
              </div>
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section
      id="projetos"
      ref={containerRef}
      style={{ height: `${TOTAL * 92}svh` }}
      className="relative border-t border-[#0D0E10]/14 dark:border-[#F2F3F5]/14"
    >
      {/* Região fixa que permanece ancorada enquanto o usuário rola */}
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-between mx-auto max-w-[1360px] px-6 sm:px-10 pt-20 sm:pt-24 pb-8 sm:pb-10">
        {/* Topo discreto com rótulo + capítulos clicáveis */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#0D0E10]/12 dark:border-[#F2F3F5]/12 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#C8400C] dark:text-[#FF6B35]">
              Showcase ao rolar
            </span>
            <span className="hidden sm:inline text-[12px] text-[#4B4F56] dark:text-[#9AA0A8]">
              Role para avançar entre os projetos
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Capítulos dos projetos"
            className="flex items-center gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROJECTS.map((project, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => jumpToChapter(idx)}
                  className={`text-[12px] font-medium whitespace-nowrap cursor-pointer transition-colors inline-flex items-baseline gap-1.5 ${
                    active
                      ? 'text-[#0D0E10] dark:text-[#F2F3F5]'
                      : 'text-[#4B4F56]/75 hover:text-[#0D0E10] dark:text-[#9AA0A8]/75 dark:hover:text-[#F2F3F5]'
                  }`}
                >
                  <span
                    className={`tabular-nums font-semibold ${
                      active ? 'text-[#C8400C] dark:text-[#FF6B35]' : ''
                    }`}
                  >
                    {project.index}
                  </span>
                  <span className="hidden md:inline">{project.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Palco central onde as lâminas entram e saem sobre a mesma região */}
        <div className="relative flex-1 min-h-0 my-6 sm:my-8">
          {PROJECTS.map((project, idx) => (
            <PinnedProjectSlide
              key={project.id}
              project={project}
              index={idx}
              progress={scrollYProgress}
              surface={surface}
            />
          ))}
        </div>

        {/* Barra de progresso contínua da sequência */}
        <div className="shrink-0 space-y-2.5">
          <div className="relative h-[2px] w-full bg-[#0D0E10]/12 dark:bg-[#F2F3F5]/14 overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX }}
              className="absolute inset-y-0 left-0 right-0 origin-left bg-[#C8400C] dark:bg-[#FF6B35] will-change-transform"
            />
          </div>
          <div className="flex items-center justify-between text-[12px] text-[#4B4F56] dark:text-[#9AA0A8]">
            <span className="tabular-nums font-medium text-[#0D0E10] dark:text-[#F2F3F5]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')} —{' '}
              {PROJECTS[activeIndex]?.title}
            </span>
            <span>
              {activeIndex < TOTAL - 1
                ? 'Continue rolando para o próximo ↓'
                : 'Fim da sequência — continue para ver atuação ↓'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
