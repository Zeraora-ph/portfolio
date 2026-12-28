export interface ProjectItem {
  id: 'pokecofre' | 'mfe' | 'slothlux' | 'alfred';
  index: string;
  title: string;
  subtitle: string;
  category: 'Web & IA' | 'Web & 3D' | 'SaaS & IA' | 'Bots & Automação';
  year: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  visualType: 'pokecofre' | 'mfe' | 'slothlux' | 'alfred';
}

export const PROFILE = {
  name: 'Pedro Henrique',
  handle: 'Zeraora-ph',
  role: 'Desenvolvedor Full Stack',
  location: 'Duque de Caxias · RJ',
  headline: 'Produtos web, automação com IA e experiências interativas em 3D.',
  bio: 'Construo aplicações pensadas para resolver problemas reais — de inteligência de preços para colecionadores de Pokémon TCG a simuladores 3D para fábricas, gestão financeira por voz e bots modulares.',
  githubUrl: 'https://github.com/Zeraora-ph',
  whatsappNumber: '5521981371204',
  whatsappDisplay: '(21) 98137-1204',
  whatsappUrl:
    'https://wa.me/5521981371204?text=Ol%C3%A1%20Pedro%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.',
  /** Preencha com seu e-mail para ativar o botão de envio direto */
  email: '',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pokecofre',
    index: '01',
    title: 'PokéCofre',
    subtitle: 'Cotações, histórico e cofre de coleções de Pokémon TCG',
    category: 'Web & IA',
    year: '2026',
    status: 'Em produção',
    summary:
      'Plataforma independente para colecionadores no Brasil comparar cotações internacionais ao vivo via TCGdex (TCGplayer e Cardmarket) convertidas pelo câmbio real, com links diretos para MYP Cards e Liga Pokémon, catálogo com mais de 5.630 cartas e gestão de coleção em tema claro e escuro.',
    highlights: [
      'Cotações multi-mercado com câmbio real (BRL, USD e EUR), alternância de edição (PT-BR, EN e JP) e idioma da interface (PT, EN e ES).',
      'Tendências de 30 dias com maiores altas e baixas, curadoria baseada no cofre do usuário e comparação de fontes no detalhe da carta.',
      'Visualização em grade ou tabela com brilho holográfico contido no hover, favoritos e histórico de preços no Cloud Run.',
    ],
    stack: ['Next.js', 'TypeScript', 'TCGdex API', 'Tailwind CSS', 'Cloud Run'],
    liveUrl: 'https://pokecofre.cloud.run/',
    visualType: 'pokecofre',
  },
  {
    id: 'mfe',
    index: '02',
    title: 'MFE Pré-Moldados',
    subtitle: 'Landing page institucional com simulador paramétrico em 3D',
    category: 'Web & 3D',
    year: '2026',
    status: 'Em produção',
    summary:
      'Fachada digital da fábrica de artefatos de concreto MFE em Xerém, Duque de Caxias. Combina direção editorial com tema claro e escuro, recortes PNG transparentes sem moldura, link oficial do Google Maps e um simulador 3D interativo para cálculo de peças com envio direto ao WhatsApp.',
    highlights: [
      'Simulador 3D em Three.js / React Three Fiber com piso grama de encaixes reais e contagem simulada exibida no visor.',
      'Trava de interação Play/Pause para o 3D nunca sequestrar a rolagem da página e elevação arquitetônica neutra nos produtos.',
      'Persistência de leads no Cloud Firestore e deploy contínuo no Google Cloud Run.',
    ],
    stack: ['Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Firestore', 'Cloud Run'],
    liveUrl: 'https://mfe-premoldados-93389260101.us-east1.run.app',
    visualType: 'mfe',
  },
  {
    id: 'slothlux',
    index: '03',
    title: 'Slothlux',
    subtitle: 'Gestão financeira para pequenas empresas com IA e voz',
    category: 'SaaS & IA',
    year: '2026',
    status: 'Ambiente piloto',
    summary:
      'Plataforma pensada para devolver tempo a quem toca um negócio: registro por voz, conferência de comprovantes, alertas de caixa e consultor financeiro integrado com visualização clara de entradas, saídas e vencimentos.',
    highlights: [
      'Fluxo guiado em três etapas: registrar sem redigitar, conferir vencimentos e entender o resultado.',
      'Explorador semanal interativo e consultor financeiro com exemplos acionáveis.',
      'Interface minimalista em tema claro e escuro hospedada na borda via Cloudflare Workers.',
    ],
    stack: ['Cloudflare Workers', 'Interface Web', 'Modo Escuro', 'IA Aplicada'],
    liveUrl: 'https://finsight-piloto.pedro-snakeyce.workers.dev',
    visualType: 'slothlux',
  },
  {
    id: 'alfred',
    index: '04',
    title: 'Alfred Discord Bot',
    subtitle: 'Assistente modular com IA em cascata, memória RAG, voz e música',
    category: 'Bots & Automação',
    year: '2026',
    status: 'Open source',
    summary:
      'Bot modular em Node.js e discord.js v14 que integra conversação por IA com cadeia de fallback resiliente, memória vetorial persistente, escuta ativa por wake word, música dual-bot e painel web administrativo para gestão de servidores e logs.',
    highlights: [
      'Fallback automático de IA: Groq (Llama 3.3) → OpenRouter → Ollama local (Qwen 2.5).',
      'Memória RAG com SQLite3 e embeddings locais via nomic-embed-text.',
      'Arquitetura dual-bot de voz + música (Lavalink v4 / Shoukaku) com audio ducking e TTS em 3 camadas.',
    ],
    stack: ['Node.js', 'discord.js v14', 'SQLite3', 'Ollama', 'Lavalink v4', 'Express'],
    repoUrl: 'https://github.com/Zeraora-ph/alfred-discord-bot',
    visualType: 'alfred',
  },
];

export const FOCUS_AREAS = [
  {
    label: 'Interfaces Web',
    detail: 'Next.js, React, TypeScript, Tailwind CSS e micro-interações fluidas com Framer Motion e Lenis.',
  },
  {
    label: 'Experiências 3D',
    detail: 'Modelagem paramétrica procedural em Three.js e React Three Fiber com foco em performance real.',
  },
  {
    label: 'IA & Automação',
    detail: 'Fluxos com LLMs em cascata, RAG local com embeddings, voz (STT/TTS) e bots em Node.js.',
  },
  {
    label: 'Cloud & Dados',
    detail: 'Deploy em Google Cloud Run e Cloudflare Workers, Firestore, SQLite e APIs REST.',
  },
];
