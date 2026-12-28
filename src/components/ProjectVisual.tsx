'use client';

import type { ProjectItem } from '@/data/profile';

export const ALFRED_LAYERS = [
  {
    index: '01',
    stage: 'Entrada',
    items: ['Texto & slash commands', 'Voz com wake word', 'Whisper STT'],
  },
  {
    index: '02',
    stage: 'Cérebro IA',
    items: ['Groq · Llama 3.3', 'OpenRouter fallback', 'Ollama local · Qwen 2.5'],
  },
  {
    index: '03',
    stage: 'Memória RAG',
    items: ['SQLite3 persistente', 'nomic-embed-text', 'Painel web admin'],
  },
  {
    index: '04',
    stage: 'Saída & Áudio',
    items: ['TTS 3 camadas', 'Lavalink v4 dual-bot', 'Audio ducking'],
  },
];

export function ProjectMedia({
  project,
  aspectClass = 'aspect-[16/10]',
  compact = false,
}: {
  project: ProjectItem;
  aspectClass?: string;
  compact?: boolean;
}) {
  if (project.visualType === 'pokecofre') {
    return (
      <div className={`relative overflow-hidden bg-[#EAECF0] dark:bg-[#15171A] ${aspectClass}`}>
        <img
          src="/projects/pokecofre-light.png"
          alt="Interface inicial do PokéCofre em tema claro"
          className="h-full w-full object-cover object-top dark:hidden transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
        <img
          src="/projects/pokecofre-dark.png"
          alt="Interface inicial do PokéCofre em tema escuro"
          className="hidden h-full w-full object-cover object-top dark:block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  if (project.visualType === 'mfe') {
    return (
      <div className={`relative overflow-hidden bg-[#EAECF0] dark:bg-[#15171A] ${aspectClass}`}>
        <img
          src="/projects/mfe-light.jpg"
          alt="Showcase arquitetônico da MFE Pré-Moldados em tema claro"
          className="h-full w-full object-cover object-center dark:hidden transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
        <img
          src="/projects/mfe-dark.jpg"
          alt="Showcase arquitetônico da MFE Pré-Moldados em tema escuro"
          className="hidden h-full w-full object-cover object-center dark:block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  if (project.visualType === 'slothlux') {
    return (
      <div className={`relative overflow-hidden bg-[#EAECF0] dark:bg-[#15171A] ${aspectClass}`}>
        <img
          src="/projects/slothlux.png"
          alt="Interface inicial da plataforma financeira Slothlux"
          className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`bg-[#EAECF0] dark:bg-[#15171A] ${aspectClass} ${
        compact ? 'p-6' : 'p-7 sm:p-10'
      } flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between text-[12px] font-medium text-[#4B4F56] dark:text-[#9AA0A8]">
        <span>Arquitetura modular</span>
        <span>Node.js · discord.js v14</span>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-5 my-auto pt-3">
        {ALFRED_LAYERS.map((layer) => (
          <div
            key={layer.stage}
            className="border-t border-[#0D0E10]/16 dark:border-[#F2F3F5]/16 pt-2.5 space-y-1"
          >
            <p className="text-[11px] font-semibold text-[#C8400C] dark:text-[#FF6B35] tabular-nums">
              {layer.index} · {layer.stage}
            </p>
            <ul className="space-y-0.5 text-[12px] text-[#0D0E10] dark:text-[#F2F3F5] leading-[1.35]">
              {layer.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
