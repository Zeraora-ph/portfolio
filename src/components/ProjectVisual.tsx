'use client';

import type { ProjectItem } from '@/data/profile';

export function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.visualType === 'mfe') {
    return (
      <div className="relative overflow-hidden bg-[#EBE8DF] dark:bg-[#181A1D] aspect-[16/10]">
        <img
          src="/projects/mfe-light.jpg"
          alt="Showcase arquitetônico da MFE Pré-Moldados em tema claro"
          className="h-full w-full object-cover dark:hidden transition-transform duration-700 hover:scale-[1.03]"
        />
        <img
          src="/projects/mfe-dark.jpg"
          alt="Showcase arquitetônico da MFE Pré-Moldados em tema escuro"
          className="hidden h-full w-full object-cover dark:block transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (project.visualType === 'slothlux') {
    return (
      <div className="relative overflow-hidden bg-[#EBE8DF] dark:bg-[#181A1D] aspect-[16/10]">
        <img
          src="/projects/slothlux.png"
          alt="Interface inicial da plataforma financeira Slothlux"
          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (project.visualType === 'alfred') {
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
      <div className="bg-[#EBE8DF] dark:bg-[#181A1D] aspect-[16/10] p-6 sm:p-9 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[12px] font-medium text-[#535854] dark:text-[#A2A6A3]">
          <span>Arquitetura modular</span>
          <span>Node.js · discord.js v14</span>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-5 my-auto pt-4">
          {layers.map((layer) => (
            <div
              key={layer.stage}
              className="border-t border-[#141615]/15 dark:border-white/15 pt-3 space-y-1.5"
            >
              <p className="text-[12px] font-semibold text-[#2D6A5A] dark:text-[#5DA892]">
                {layer.stage}
              </p>
              <ul className="space-y-1 text-[12px] sm:text-[13px] text-[#141615] dark:text-[#F1EFE9] leading-[1.35]">
                {layer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-[#535854] dark:text-[#A2A6A3]">
          Baseado no README oficial de Zeraora-ph/alfred-discord-bot
        </p>
      </div>
    );
  }

  // Lajeasy clean honest placeholder ready for real assets
  return (
    <div className="bg-[#EBE8DF] dark:bg-[#181A1D] aspect-[16/10] p-8 flex flex-col items-center justify-center text-center gap-3">
      <span className="text-[13px] font-semibold text-[#2D6A5A] dark:text-[#5DA892]">
        Lajeasy
      </span>
      <p className="max-w-xs text-[14px] leading-[1.55] text-[#535854] dark:text-[#A2A6A3]">
        Espaço reservado para os prints reais, descrição e stack assim que o repositório for conectado.
      </p>
    </div>
  );
}
