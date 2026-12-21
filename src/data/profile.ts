export interface ProjectItem {
  id: 'mfe' | 'slothlux' | 'alfred' | 'lajeasy';
  index: string;
  title: string;
  subtitle: string;
  category: 'Web & 3D' | 'SaaS & IA' | 'Bots & Automação' | 'Produto Digital';
  year: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  visualType: 'mfe' | 'slothlux' | 'alfred' | 'lajeasy';
}

export const PROFILE = {
  name: 'Pedro Henrique',
  handle: 'Zeraora-ph',
  role: 'Desenvolvedor Full Stack',
  location: 'Duque de Caxias · RJ',
  headline: 'Produtos web, automação com IA e experiências interativas em 3D.',
  bio: 'Construo aplicações pensadas para resolver problemas reais — de simuladores 3D para fábricas a sistemas financeiros com voz e assistentes inteligentes com memória de longo prazo.',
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
    id: 'mfe',
    index: '01',
    title: 'MFE Pré-Moldados',
    subtitle: 'Landing page institucional com simulador paramétrico em 3D',
    category: 'Web & 3D',
    year: '2026',
    status: 'Em produção',
    summary:
      'Fachada digital da fábrica de artefatos de concreto MFE em Duque de Caxias. Em vez de um catálogo de loja comum, o site combina identidade editorial, tema claro/escuro com ativos reais e um simulador 3D interativo para cálculo de peças com envio direto ao WhatsApp.',
    highlights: [
      'Simulador 3D em Three.js / React Three Fiber com peças modeladas fielmente ao catálogo real.',
      'Trava de interação Play/Pause para o 3D nunca sequestrar a rolagem da página.',
      'Persistência de leads no Cloud Firestore e deploy contínuo no Google Cloud Run.',
    ],
    stack: ['Next.js', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Firestore', 'Cloud Run'],
    liveUrl: 'https://mfe-premoldados-93389260101.us-east1.run.app',
    visualType: 'mfe',
  },
  {
    id: 'slothlux',
    index: '02',
    title: 'Slothlux',
    subtitle: 'Gestão financeira para pequenas empresas com IA e voz',
    category: 'SaaS & IA',
    year: '2026',
    status: 'Ambiente piloto',
    summary:
      'Plataforma pensada para devolver tempo a quem toca um negócio: lançamento de movimentações por voz, conferência de comprovantes, alertas de caixa e consultor financeiro integrado com visualização clara de entradas, saídas e vencimentos.',
    highlights: [
      'Fluxo guiado em três etapas: registrar sem redigitar, conferir vencimentos e entender o resultado.',
      'Explorador semanal interativo e consultor financeiro com exemplos acionáveis.',
      'Interface minimalista em tema claro/escuro hospedada na borda via Cloudflare Workers.',
    ],
    stack: ['Cloudflare Workers', 'Interface Web', 'Modo Escuro', 'IA Aplicada'],
    liveUrl: 'https://finsight-piloto.pedro-snakeyce.workers.dev',
    visualType: 'slothlux',
  },
  {
    id: 'alfred',
    index: '03',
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
  {
    id: 'lajeasy',
    index: '04',
    title: 'Lajeasy',
    subtitle: 'Projeto em fase de conexão ao portfólio',
    category: 'Produto Digital',
    year: '2026',
    status: 'Aguardando link do repo',
    summary:
      'Espaço reservado para o Lajeasy conforme selecionado. Assim que o repositório ou link público for conectado à conta, os detalhes técnicos, stack exata e capturas reais serão preenchidos aqui sem nenhum dado fictício.',
    highlights: [
      'Slot estruturado com a mesma linguagem editorial dos demais cases.',
      'Pronto para receber descrição técnica, stack real e prints oficiais.',
      'Atualização rápida a partir do arquivo src/data/profile.ts.',
    ],
    stack: ['Em definição via repositório'],
    visualType: 'lajeasy',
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
