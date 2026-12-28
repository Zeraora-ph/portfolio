'use client';

import { useCallback, useState, type MouseEvent, type ReactNode } from 'react';
import type { ProjectItem } from '@/data/profile';

/**
 * Superfície com iluminação Spotlight contida e reativa ao cursor.
 * Sem bordas soltas, sem neon e sem estourar o branco da imagem.
 */
function SpotlightFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y, active: true });
  }, []);

  const handleLeave = useCallback(() => {
    setPos((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative overflow-hidden rounded-[6px] bg-[#ECE7DB] dark:bg-[#202226] aspect-[16/10] shadow-[0_18px_42px_-26px_rgba(24,25,27,0.34)] dark:shadow-[0_22px_50px_-24px_rgba(0,0,0,0.68)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${className}`}
    >
      {children}

      {/* Luz especular sutil guiada pelo cursor */}
      <div
        aria-hidden="true"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${pos.x}% ${pos.y}%, rgba(255, 252, 244, 0.14), transparent 58%)`,
          transition: 'opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
      />
    </div>
  );
}

export function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.visualType === 'pokecofre') {
    return (
      <SpotlightFrame>
        <img
          src="/projects/pokecofre-light.png"
          alt="Interface inicial do PokéCofre em tema claro exibindo cotações de Pokémon TCG e destaque Zeraora V"
          className="h-full w-full object-cover object-top dark:hidden transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
        <img
          src="/projects/pokecofre-dark.png"
          alt="Interface inicial do PokéCofre em tema escuro exibindo cotações de Pokémon TCG e destaque Zeraora V"
          className="hidden h-full w-full object-cover object-top dark:block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
      </SpotlightFrame>
    );
  }

  if (project.visualType === 'mfe') {
    return (
      <SpotlightFrame>
        <img
          src="/projects/mfe-light.jpg"
          alt="Showcase arquitetônico da MFE Pré-Moldados em tema claro"
          className="h-full w-full object-cover dark:hidden transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
        <img
          src="/projects/mfe-dark.jpg"
          alt="Showcase arquitetônico da MFE Pré-Moldados em tema escuro"
          className="hidden h-full w-full object-cover dark:block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
      </SpotlightFrame>
    );
  }

  if (project.visualType === 'slothlux') {
    return (
      <SpotlightFrame>
        <img
          src="/projects/slothlux.png"
          alt="Interface inicial da plataforma financeira Slothlux"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
        />
      </SpotlightFrame>
    );
  }

  const layers = [
    {
      stage: 'Entrada',
      items: ['Texto & slash commands', 'Voz com wake word', 'Whisper STT'],
    },
    {
      stage: 'Cérebro IA',
      items: ['Groq · Llama 3.3', 'OpenRouter fallback', 'Ollama local · Qwen 2.5'],
    },
    {
      stage: 'Memória RAG',
      items: ['SQLite3 persistente', 'nomic-embed-text', 'Painel web admin'],
    },
    {
      stage: 'Saída & Áudio',
      items: ['TTS 3 camadas', 'Lavalink v4 dual-bot', 'Audio ducking'],
    },
  ];

  return (
    <SpotlightFrame className="p-7 sm:p-10 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[12px] font-medium text-[#52545A] dark:text-[#A5A8AE]">
        <span>Arquitetura modular</span>
        <span>Node.js · discord.js v14</span>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-6 my-auto pt-4">
        {layers.map((layer) => (
          <div
            key={layer.stage}
            className="border-t border-[#18191B]/14 dark:border-[#F3EFE6]/14 pt-3 space-y-1.5"
          >
            <p className="text-[12px] font-semibold text-[#215C4B] dark:text-[#6BC0A6]">
              {layer.stage}
            </p>
            <ul className="space-y-1 text-[13px] text-[#18191B] dark:text-[#F3EFE6] leading-[1.4]">
              {layer.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="text-[12px] text-[#52545A] dark:text-[#A5A8AE]">
        Baseado no README oficial de Zeraora-ph/alfred-discord-bot
      </p>
    </SpotlightFrame>
  );
}
