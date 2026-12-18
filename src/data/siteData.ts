export type Language = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface NowBullet {
  id: string;
  badge?: string;
  text: LocalizedText;
}

export interface LifeMetric {
  emoji: string;
  primary: LocalizedText;
  secondary: LocalizedText;
}

export interface BlogPost {
  slug: string;
  title: LocalizedText;
  date: LocalizedText;
  year: number;
  summary: LocalizedText;
  paragraphs: LocalizedText[];
  tags: string[];
}

export interface OpenSourceRepo {
  name: string;
  stars: number;
  language: string;
  description: LocalizedText;
  url: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  status: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  previewImage?: string;
  components: { layer: string; detail: LocalizedText }[];
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: LocalizedText;
  status: LocalizedText;
  accent: string;
  note: LocalizedText;
}

export interface LocationStop {
  code: string;
  flagUrl: string;
  country: LocalizedText;
  role: LocalizedText;
  period: string;
  description: LocalizedText;
}

export interface ArchiveEntry {
  id: string;
  year: number;
  dateLabel: LocalizedText;
  category: 'work' | 'project' | 'opensource' | 'study' | 'life';
  title: LocalizedText;
  detail: LocalizedText;
  url?: string;
}

export const PROFILE = {
  name: 'Carlos Daniel Sucre Cordova',
  shortName: 'Carlos Sucre',
  handle: '@CarlosDanielSucre',
  avatarUrl: 'https://avatars.githubusercontent.com/u/143762705?v=4',
  githubUrl: 'https://github.com/CarlosDanielSucre',
  linkedinUrl: 'https://www.linkedin.com/in/carlos-daniel-sucre-cordova-509769193/',
  email: 'carlosdanielsucre568@gmail.com',
  footerBio: {
    pt: 'Carlos Daniel Sucre é um desenvolvedor venezuelano vivendo no Brasil, construindo software de ponta a ponta — entre sistemas corporativos na área fiscal, ferramentas pessoais e desenvolvimento de jogos.',
    en: 'Carlos Daniel Sucre is a Venezuelan developer living in Brazil, building software end to end — across enterprise fiscal systems, personal tools, and game development.',
  },
  originNote: {
    pt: 'Feito no Brasil',
    en: 'Built in Brazil',
  },
};

export const NOW_BULLETS: NowBullet[] = [
  {
    id: 'tasy',
    text: {
      pt: 'Atualmente trabalhando com o software de gestão hospitalar Tasy na área fiscal, na Philips Clinical Informatics.',
      en: 'Currently working on the Tasy enterprise healthcare platform in the fiscal area at Philips Clinical Informatics.',
    },
  },
  {
    id: 'field-service',
    text: {
      pt: 'Construindo um projeto pessoal de software de Field Service voltado para gestão de equipes externas.',
      en: 'Building a personal Field Service software project focused on managing external field teams.',
    },
  },
  {
    id: 'between-planets',
    text: {
      pt: 'Em paralelo, desenvolvendo meu próprio jogo — Between Planets — explorando sistemas, física e mecânicas do zero.',
      en: 'In parallel, building my own game — Between Planets — exploring systems, physics, and mechanics from scratch.',
    },
  },
  {
    id: 'end-to-end',
    text: {
      pt: 'Construindo software de ponta a ponta: da modelagem de dados em Oracle/PostgreSQL e APIs em Java até a interface final.',
      en: 'Building software end to end: from data modeling in Oracle/PostgreSQL and Java APIs to the final interface.',
    },
  },
];

export const LIFE_METRICS: LifeMetric[] = [
  {
    emoji: '💼',
    primary: { pt: 'Tasy · Área Fiscal', en: 'Tasy · Fiscal Area' },
    secondary: { pt: 'Philips Clinical Informatics', en: 'Philips Clinical Informatics' },
  },
  {
    emoji: '🛠️',
    primary: { pt: 'Field Service', en: 'Field Service' },
    secondary: { pt: 'Gestão de equipes externas', en: 'Field team management' },
  },
  {
    emoji: '🪐',
    primary: { pt: 'Between Planets', en: 'Between Planets' },
    secondary: { pt: 'Jogo autoral em paralelo', en: 'Indie game in parallel' },
  },
  {
    emoji: '📦',
    primary: { pt: '23 repositórios públicos', en: '23 public repositories' },
    secondary: { pt: 'Java, SQL/PL-SQL & TypeScript', en: 'Java, SQL/PL-SQL & TypeScript' },
  },
  {
    emoji: '🗣️',
    primary: { pt: '3 idiomas', en: '3 languages' },
    secondary: { pt: 'ES Nativo · PT Fluente · EN', en: 'ES Native · PT Fluent · EN' },
  },
  {
    emoji: '📍',
    primary: { pt: 'Vivendo no Brasil', en: 'Living in Brazil' },
    secondary: { pt: 'Natural da Venezuela', en: 'Originally from Venezuela' },
  },
  {
    emoji: '🧱',
    primary: { pt: 'Ponta a ponta', en: 'End to end' },
    secondary: { pt: 'Banco, API, interface & infra', en: 'DB, API, UI & infra' },
  },
  {
    emoji: '🎮',
    primary: { pt: 'Emulador DMG a 60 FPS', en: 'DMG Emulator at 60 FPS' },
    secondary: { pt: 'Tetris rodando em Java puro', en: 'Tetris running in pure Java' },
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'building-end-to-end-software',
    title: {
      pt: 'Construindo software de ponta a ponta: do banco à interface',
      en: 'Building end-to-end software: from database to interface',
    },
    date: { pt: 'Dezembro 2026', en: 'December 2026' },
    year: 2026,
    summary: {
      pt: 'Notas sobre conectar regras de negócio, modelagem relacional, APIs e experiência do usuário.',
      en: 'Notes on connecting business rules, relational modeling, APIs, and user experience.',
    },
    tags: ['Architecture', 'Java', 'SQL'],
    paragraphs: [
      {
        pt: 'Trabalhar diariamente com um sistema corporativo grande como o Tasy na área fiscal ensina rapidamente que problemas raramente moram em uma única camada. Um comportamento inesperado pode começar em uma constraint ou procedure PL/SQL no Oracle, atravessar uma regra em Java e só aparecer na tela em Angular.',
        en: 'Working daily on a large enterprise system like Tasy in the fiscal domain quickly teaches you that issues rarely live in a single layer. An unexpected behavior can start inside an Oracle PL/SQL procedure, pass through a Java service, and only surface in the Angular UI.',
      },
      {
        pt: 'Nos meus projetos pessoais — como o Field Service para equipes externas e o Roadmap Tracker — sigo a mesma mentalidade: começar pelo domínio e pelos dados, manter contratos claros de API e fechar o ciclo com uma interface simples e direta.',
        en: 'In my personal projects — such as the Field Service software for external teams and Roadmap Tracker — I follow the same mindset: start with domain and data, keep API contracts explicit, and close the loop with a clean interface.',
      },
    ],
  },
  {
    slug: 'gameboy-emulator-from-scratch',
    title: {
      pt: 'O que aprendi escrevendo um emulador de Game Boy em Java puro',
      en: 'What I learned building a Game Boy emulator in pure Java',
    },
    date: { pt: 'Outubro 2026', en: 'October 2026' },
    year: 2026,
    summary: {
      pt: 'CPU, MMU, PPU, interrupções e o momento em que Tetris finalmente rodou a ~60 FPS.',
      en: 'CPU, MMU, PPU, interrupts, and the moment original Tetris finally ran at ~60 FPS.',
    },
    tags: ['Java', 'Systems', 'Emulation'],
    paragraphs: [
      {
        pt: 'Construir um emulador de Game Boy (DMG) sem frameworks força você a pensar em ciclos de clock, máscaras de bits, mapeamento de memória e sincronização entre CPU e vídeo (PPU).',
        en: 'Building a Game Boy (DMG) emulator with zero frameworks forces you to reason about clock cycles, bitwise masks, memory buses, and synchronization between the CPU and PPU.',
      },
      {
        pt: 'Validar instruções com a suíte de ROMs do Blargg e ver o Tetris rodar jogável a ~60 FPS no Java Swing mostrou na prática como hardware e software conversam em baixo nível — algo que também influencia a forma como projeto o Between Planets.',
        en: 'Validating opcodes against Blargg test ROMs and watching playable Tetris run at ~60 FPS in Java Swing made hardware-software boundaries concrete — a mindset that also feeds into building Between Planets.',
      },
    ],
  },
  {
    slug: 'modeling-nfse-fiscal-domain',
    title: {
      pt: 'Modelando regras fiscais brasileiras no NFS-e Sandbox',
      en: 'Modeling Brazilian fiscal rules in NFS-e Sandbox',
    },
    date: { pt: 'Novembro 2026', en: 'November 2026' },
    year: 2026,
    summary: {
      pt: 'Máquinas de estado de RPS, cálculo de ISS com BigDecimal e isolamento de XML ABRASF.',
      en: 'RPS state machines, BigDecimal ISS tax math, and isolating ABRASF XML generation.',
    },
    tags: ['Spring Boot', 'Fiscal', 'Domain Modeling'],
    paragraphs: [
      {
        pt: 'Sistemas fiscais não aceitam ambiguidade. Ao modelar o ciclo de vida de uma Nota Fiscal de Serviço Eletrônica (NFS-e) no padrão ABRASF 2.04, o foco principal foi tornar transições de estado, validação de entrada e proteção contra duplicidade explícitas no código.',
        en: 'Fiscal systems leave no room for ambiguity. Modeling the lifecycle of a Brazilian electronic service invoice (ABRASF 2.04) focused on making state transitions, input validation, and idempotency explicit in the domain layer.',
      },
    ],
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    name: 'BaseballAsciiJava',
    stars: 5,
    language: 'Java',
    description: {
      pt: 'Jogo de beisebol retrô em ASCII para terminal com mecânicas de arremesso, rebatida e innings.',
      en: 'Retro ASCII baseball game for the terminal with pitch, swing, and inning mechanics.',
    },
    url: 'https://github.com/CarlosDanielSucre/BaseballAsciiJava',
  },
  {
    name: 'task-tracker-cli',
    stars: 2,
    language: 'Java',
    description: {
      pt: 'Gerenciador de tarefas em linha de comando feito em Java puro.',
      en: 'Command-line task tracker built in pure Java.',
    },
    url: 'https://github.com/CarlosDanielSucre/task-tracker-cli',
  },
  {
    name: 'java-gameboy-emulator',
    stars: 0,
    language: 'Java',
    description: {
      pt: 'Emulador de Game Boy (DMG) escrito do zero em Java capaz de rodar Tetris a ~60 FPS.',
      en: 'Game Boy (DMG) emulator built from scratch in Java capable of running Tetris at ~60 FPS.',
    },
    url: 'https://github.com/CarlosDanielSucre/java-gameboy-emulator',
  },
  {
    name: 'NFS-e-Sandbox',
    stars: 0,
    language: 'Java',
    description: {
      pt: 'Sandbox educacional simulando o ciclo de emissão de NFS-e do RPS até autorização ou rejeição.',
      en: 'Educational sandbox simulating the Brazilian NFS-e lifecycle from RPS to authorization/rejection.',
    },
    url: 'https://github.com/CarlosDanielSucre/NFS-e-Sandbox',
  },
  {
    name: 'roadmap-tracker',
    stars: 0,
    language: 'Java / JS',
    description: {
      pt: 'App full-stack (Spring Boot 3 + PostgreSQL + Docker + ES Modules) para metas de estudo e Pomodoro.',
      en: 'Full-stack app (Spring Boot 3 + PostgreSQL + Docker + ES Modules) for study goals and Pomodoro.',
    },
    url: 'https://github.com/CarlosDanielSucre/roadmap-tracker',
  },
  {
    name: '2D-PingPong',
    stars: 0,
    language: 'Java',
    description: {
      pt: "Turbo Pong '97: arcade em Java2D com scanlines CRT, física angular e áudio 8-bit sintetizado em código.",
      en: "Turbo Pong '97: Java2D arcade with CRT scanlines, angle physics, and code-synthesized 8-bit audio.",
    },
    url: 'https://github.com/CarlosDanielSucre/2D-PingPong',
  },
  {
    name: 'oracle-sql-lab',
    stars: 0,
    language: 'Oracle SQL',
    description: {
      pt: 'Laboratório prático de Oracle SQL e PL/SQL: analytic functions, JSON_TABLE, cursors e procedures.',
      en: 'Hands-on Oracle SQL & PL/SQL lab: analytic functions, JSON_TABLE, cursors, and procedures.',
    },
    url: 'https://github.com/CarlosDanielSucre/oracle-sql-lab',
  },
  {
    name: 'github-activity-cli',
    stars: 0,
    language: 'Java',
    description: {
      pt: 'CLI em Java que consulta a API pública do GitHub e faz parse de JSON sem bibliotecas externas.',
      en: 'Java CLI querying the GitHub REST API and parsing JSON with zero external libraries.',
    },
    url: 'https://github.com/CarlosDanielSucre/github-activity-cli',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'field-service',
    name: 'Field Service',
    status: { pt: 'Em construção · Projeto Pessoal', en: 'In Progress · Personal Project' },
    tagline: {
      pt: 'Software completo para gestão de equipes externas, ordens de serviço e operação em campo.',
      en: 'End-to-end software for managing field teams, work orders, and on-site operations.',
    },
    description: {
      pt: 'Projeto pessoal focado em resolver o fluxo completo de atendimento em campo — do agendamento e despacho de técnicos até o acompanhamento de ordens de serviço e histórico operacional.',
      en: 'Personal project focused on the full field operations loop — from scheduling and technician dispatch to work-order tracking and operational history.',
    },
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API', 'TypeScript'],
    components: [
      {
        layer: 'Domain & Dispatch',
        detail: {
          pt: 'Modelagem de equipes externas, ordens de serviço, status operacionais e regras de negócio.',
          en: 'Modeling of external teams, work orders, operational states, and business rules.',
        },
      },
      {
        layer: 'Backend & Persistence',
        detail: {
          pt: 'API REST estruturada com persistência relacional e validações de consistência.',
          en: 'Structured REST API backed by relational persistence and consistency checks.',
        },
      },
    ],
  },
  {
    id: 'between-planets',
    name: 'Between Planets',
    status: { pt: 'Em paralelo · Jogo Autoral', en: 'Side Project · Indie Game' },
    tagline: {
      pt: 'Jogo próprio sendo construído em paralelo, explorando sistemas de jogo, movimento e mundo.',
      en: 'Original game being built in parallel, exploring game systems, movement, and world mechanics.',
    },
    description: {
      pt: 'Desenvolvimento paralelo do meu próprio jogo para unir programação de sistemas, game loop, física e design de experiência do zero.',
      en: 'Parallel development of my own game combining systems programming, game loops, physics, and interactive design from scratch.',
    },
    stack: ['Game Dev', 'Game Loop', 'Systems Design', 'Physics'],
    components: [
      {
        layer: 'Core Gameplay Loop',
        detail: {
          pt: 'Estruturação de mecânicas centrais, controle de estado e resposta de entrada.',
          en: 'Core gameplay mechanics, state orchestration, and input responsiveness.',
        },
      },
      {
        layer: 'World & Systems',
        detail: {
          pt: 'Construção progressiva de sistemas de navegação, física e interação entre mundos.',
          en: 'Iterative construction of navigation, physics, and planetary interaction systems.',
        },
      },
    ],
  },
  {
    id: 'nfse-sandbox',
    name: 'NFS-e Sandbox',
    status: { pt: 'Ativo · Open Source', en: 'Active · Open Source' },
    tagline: {
      pt: 'Simulador do ciclo de vida de Nota Fiscal de Serviço Eletrônica (ABRASF 2.04).',
      en: 'Simulator for the Brazilian electronic service invoice (NFS-e) lifecycle.',
    },
    description: {
      pt: 'Projeto em Java e Spring Boot modelando prestador, tomador, cálculo de ISS com BigDecimal, XML ABRASF e transmissão simulada desacoplada.',
      en: 'Java and Spring Boot project modeling service provider, customer, BigDecimal ISS tax math, ABRASF XML, and decoupled mock transmission.',
    },
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'XML / XSD', 'Gradle'],
    repoUrl: 'https://github.com/CarlosDanielSucre/NFS-e-Sandbox',
    components: [
      {
        layer: 'Fiscal Domain',
        detail: {
          pt: 'Regras de RPS, cálculo de ISS e máquina de estados (autorizada / rejeitada).',
          en: 'RPS validation, ISS tax calculation, and authorization/rejection state machine.',
        },
      },
      {
        layer: 'ABRASF & Gateway Mock',
        detail: {
          pt: 'Geração de XML e prefeitura fictícia determinística isolada do núcleo.',
          en: 'XML generation and deterministic mock municipal gateway isolated from domain core.',
        },
      },
    ],
  },
  {
    id: 'gameboy-emulator',
    name: 'Java Game Boy Emulator',
    status: { pt: 'Open Source', en: 'Open Source' },
    tagline: {
      pt: 'Emulador de Game Boy (DMG) construído do zero em Java puro — rodando Tetris a ~60 FPS.',
      en: 'Game Boy (DMG) emulator built from scratch in pure Java — running Tetris at ~60 FPS.',
    },
    description: {
      pt: 'CPU, MMU, PPU, OAM DMA, Timer, Joypad e saída em Swing sem frameworks externos.',
      en: 'CPU, MMU, PPU, OAM DMA, Timer, Joypad, and Swing display with zero external frameworks.',
    },
    stack: ['Pure Java', 'Swing', 'CPU / MMU / PPU', 'Bitwise Ops'],
    repoUrl: 'https://github.com/CarlosDanielSucre/java-gameboy-emulator',
    previewImage:
      'https://raw.githubusercontent.com/CarlosDanielSucre/java-gameboy-emulator/main/docs/images/game.gif',
    components: [
      {
        layer: 'CPU & MMU',
        detail: {
          pt: 'Execução de opcodes validada contra ROMs do Blargg e mapeamento de hardware DMG.',
          en: 'Opcode execution validated against Blargg ROMs and DMG hardware memory mapping.',
        },
      },
      {
        layer: 'PPU & Swing',
        detail: {
          pt: 'Renderização de background e sprites por scanline com controles via teclado.',
          en: 'Scanline background & sprite rendering with keyboard joypad mapping.',
        },
      },
    ],
  },
  {
    id: 'roadmap-tracker',
    name: 'Roadmap Tracker',
    status: { pt: 'Em produção · Live', en: 'Live · Full-Stack' },
    tagline: {
      pt: 'Aplicação em produção para rastrear estudos, metas semanais, hábitos e sessões Pomodoro.',
      en: 'Live web app for tracking study roadmaps, weekly targets, habits, and Pomodoro sessions.',
    },
    description: {
      pt: 'API REST em Java 21 + Spring Boot 3 no Render com PostgreSQL (Neon), Docker Compose e front-end em ES Modules no GitHub Pages.',
      en: 'Java 21 + Spring Boot 3 REST API on Render backed by Neon Postgres, Docker Compose, and ES-module frontend on GitHub Pages.',
    },
    stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Docker', 'Vanilla JS ES6'],
    repoUrl: 'https://github.com/CarlosDanielSucre/roadmap-tracker',
    liveUrl: 'https://carlosdanielsucre.github.io/roadmap-tracker/',
    components: [
      {
        layer: 'Backend & DB',
        detail: {
          pt: 'Spring Boot 3 + JPA/Hibernate conectado ao PostgreSQL gerenciado no Neon.',
          en: 'Spring Boot 3 + JPA/Hibernate backed by managed PostgreSQL on Neon.',
        },
      },
      {
        layer: 'Frontend & Docker',
        detail: {
          pt: 'ES Modules com tema blueprint e containers publicados para execução local.',
          en: 'Blueprint-themed ES Modules frontend and containerized local stack.',
        },
      },
    ],
  },
  {
    id: 'turbo-pong-97',
    name: "Turbo Pong '97",
    status: { pt: 'Open Source', en: 'Open Source' },
    tagline: {
      pt: 'Arcade Pong anos 90 em Java Swing/Java2D com CRT scanlines e áudio 8-bit sintetizado em código.',
      en: '90s arcade Pong in Java Swing/Java2D with CRT scanlines and code-synthesized 8-bit audio.',
    },
    description: {
      pt: 'Física de colisão angular, 3 níveis de CPU, partículas, screen shake e síntese sonora por onda quadrada sem arquivos externos.',
      en: 'Angle-based collision physics, 3 CPU difficulty levels, particles, screen shake, and square-wave sound synthesis with zero external assets.',
    },
    stack: ['Java', 'Swing', 'Java2D', 'javax.sound'],
    repoUrl: 'https://github.com/CarlosDanielSucre/2D-PingPong',
    previewImage:
      'https://raw.githubusercontent.com/CarlosDanielSucre/2D-PingPong/main/docs/play.png',
    components: [
      {
        layer: 'Java2D Engine',
        detail: {
          pt: 'Loop determinístico, partículas, vinheta CRT e física progressiva.',
          en: 'Deterministic loop, particles, CRT vignette, and progressive ball speed.',
        },
      },
      {
        layer: 'Procedural Audio',
        detail: {
          pt: 'Síntese de ondas quadradas gerada em tempo real via Java Sound API.',
          en: 'Real-time square-wave sound synthesis via Java Sound API.',
        },
      },
    ],
  },
];

export const BOOKS: BookItem[] = [
  {
    id: 'ddia',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: { pt: 'Sistemas & Dados', en: 'Systems & Data' },
    status: { pt: 'Referência', en: 'Reference' },
    accent: '#991b1b',
    note: {
      pt: 'Fundamentos de consistência, replicação, particionamento e arquitetura de dados.',
      en: 'Core principles of consistency, replication, partitioning, and data systems.',
    },
  },
  {
    id: 'effective-java',
    title: 'Effective Java',
    author: 'Joshua Bloch',
    category: { pt: 'Java', en: 'Java' },
    status: { pt: 'Referência', en: 'Reference' },
    accent: '#1e3a8a',
    note: {
      pt: 'Boas práticas idiomáticas, imutabilidade, generics e design de APIs em Java.',
      en: 'Idiomatic patterns, immutability, generics, and Java API design.',
    },
  },
  {
    id: 'clean-arch',
    title: 'Clean Architecture',
    author: 'Robert C. Martin',
    category: { pt: 'Arquitetura', en: 'Architecture' },
    status: { pt: 'Estante', en: 'Shelf' },
    accent: '#065f46',
    note: {
      pt: 'Separação de limites entre domínio, regras de aplicação e detalhes de infraestrutura.',
      en: 'Separating boundaries across domain rules, use cases, and infrastructure details.',
    },
  },
  {
    id: 'ddd',
    title: 'Domain-Driven Design',
    author: 'Eric Evans',
    category: { pt: 'Modelagem', en: 'Modeling' },
    status: { pt: 'Estante', en: 'Shelf' },
    accent: '#3730a3',
    note: {
      pt: 'Linguagem ubíqua e modelagem de regras complexas de negócio — essencial no domínio fiscal e ERP.',
      en: 'Ubiquitous language and modeling complex business rules — essential in fiscal & ERP systems.',
    },
  },
  {
    id: 'game-programming-patterns',
    title: 'Game Programming Patterns',
    author: 'Robert Nystrom',
    category: { pt: 'Jogos & Loops', en: 'Games & Loops' },
    status: { pt: 'Estante', en: 'Shelf' },
    accent: '#92400e',
    note: {
      pt: 'Padrões de game loop, estados e arquitetura desacoplada aplicáveis ao Between Planets.',
      en: 'Game loop, state patterns, and decoupled architecture relevant to Between Planets.',
    },
  },
];

export const LOCATION_STOPS: LocationStop[] = [
  {
    code: 'VE',
    flagUrl: 'https://raw.githubusercontent.com/iMuFeng/round-flag-icons/master/flags/ve.svg',
    country: { pt: 'Venezuela', en: 'Venezuela' },
    role: { pt: 'Origem & Raízes', en: 'Origin & Roots' },
    period: 'Origem',
    description: {
      pt: 'Onde nasci e cresci, com espanhol como idioma nativo.',
      en: 'Where I was born and raised, with Spanish as my native language.',
    },
  },
  {
    code: 'BR',
    flagUrl: 'https://raw.githubusercontent.com/iMuFeng/round-flag-icons/master/flags/br.svg',
    country: { pt: 'Brasil', en: 'Brazil' },
    role: { pt: 'Base Atual', en: 'Current Home' },
    period: 'Atual',
    description: {
      pt: 'Onde vivo e atuo profissionalmente como desenvolvedor de software, construindo sistemas corporativos e projetos próprios.',
      en: 'Where I currently live and work as a software developer, building enterprise healthcare systems and personal projects.',
    },
  },
];

export const ABOUT_SKILLS = [
  { label: 'Java', color: '#ea580c' },
  { label: 'Spring', color: '#16a34a' },
  { label: 'Oracle', color: '#dc2626' },
  { label: 'Postgres', color: '#2563eb' },
  { label: 'Angular', color: '#be123c' },
  { label: 'React', color: '#0284c7' },
  { label: 'TS', color: '#1d4ed8' },
  { label: 'Docker', color: '#0369a1' },
];

export const ABOUT_EXPERIENCE = [
  {
    role: { pt: 'Desenvolvedor de Software', en: 'Software Developer' },
    company: 'Philips Clinical Informatics',
    period: { pt: 'Jan 2026 – Atual', en: 'Jan 2026 – Present' },
    description: {
      pt: 'Atuação no sistema de gestão hospitalar Tasy na área fiscal, desenvolvendo e mantendo APIs REST, regras em Java/Spring Boot, procedures PL/SQL no Oracle, telas em Angular e investigação de incidentes em produção.',
      en: 'Working on the Tasy enterprise healthcare platform in the fiscal area, developing and maintaining REST APIs, Java/Spring Boot services, Oracle PL/SQL procedures, Angular views, and production incident debugging.',
    },
  },
  {
    role: { pt: 'Estagiário de Desenvolvimento de Software', en: 'Software Development Intern' },
    company: 'Philips Clinical Informatics',
    period: { pt: 'Abr 2025 – Dez 2025', en: 'Apr 2025 – Dec 2025' },
    description: {
      pt: 'Desenvolvimento e manutenção de funcionalidades no Tasy usando Java, SQL, PL/SQL, Angular e tecnologias legadas, participando de code reviews e rotinas em Git.',
      en: 'Developed and maintained features in Tasy using Java, SQL, PL/SQL, Angular, and legacy technologies while participating in Git workflows and code reviews.',
    },
  },
];

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: '2026-site',
    year: 2026,
    dateLabel: { pt: 'Dez 2026', en: 'Dec 2026' },
    category: 'project',
    title: {
      pt: 'Publicação do site pessoal em CarlosDanielSucre.github.io',
      en: 'Launched personal site at CarlosDanielSucre.github.io',
    },
    detail: {
      pt: 'Site pessoal bilíngue (PT/EN) construído com React, TypeScript, Vite e Tailwind CSS.',
      en: 'Bilingual (PT/EN) personal site built with React, TypeScript, Vite, and Tailwind CSS.',
    },
    url: 'https://github.com/CarlosDanielSucre/CarlosDanielSucre.github.io',
  },
  {
    id: '2026-field-service',
    year: 2026,
    dateLabel: { pt: '2026', en: '2026' },
    category: 'project',
    title: {
      pt: 'Início do projeto pessoal Field Service',
      en: 'Started personal Field Service software project',
    },
    detail: {
      pt: 'Software para gestão de equipes externas, ordens de serviço e operação de ponta a ponta.',
      en: 'End-to-end software for field team management and on-site work orders.',
    },
  },
  {
    id: '2026-between-planets',
    year: 2026,
    dateLabel: { pt: '2026', en: '2026' },
    category: 'project',
    title: {
      pt: 'Desenvolvimento paralelo do jogo Between Planets',
      en: 'Parallel development of Between Planets game',
    },
    detail: {
      pt: 'Construindo meu próprio jogo autoral em paralelo, explorando mecânicas e sistemas.',
      en: 'Building my own indie game in parallel, exploring mechanics and systems.',
    },
  },
  {
    id: '2026-pong',
    year: 2026,
    dateLabel: { pt: 'Nov 2026', en: 'Nov 2026' },
    category: 'opensource',
    title: {
      pt: "Criação do 2D-PingPong (Turbo Pong '97) em Java",
      en: "Built 2D-PingPong (Turbo Pong '97) in plain Java",
    },
    detail: {
      pt: 'Arcade em Swing/Java2D com scanlines CRT e áudio 8-bit sintetizado em código.',
      en: 'Swing/Java2D arcade with CRT scanlines and code-synthesized 8-bit audio.',
    },
    url: 'https://github.com/CarlosDanielSucre/2D-PingPong',
  },
  {
    id: '2026-nfse',
    year: 2026,
    dateLabel: { pt: 'Nov 2026', en: 'Nov 2026' },
    category: 'opensource',
    title: {
      pt: 'Modelagem do NFS-e Sandbox em Java e Spring Boot',
      en: 'Designed NFS-e Sandbox in Java and Spring Boot',
    },
    detail: {
      pt: 'Simulador educacional do ciclo de vida de Nota Fiscal de Serviço Eletrônica (ABRASF).',
      en: 'Educational simulator for the Brazilian electronic service invoice lifecycle.',
    },
    url: 'https://github.com/CarlosDanielSucre/NFS-e-Sandbox',
  },
  {
    id: '2026-gb',
    year: 2026,
    dateLabel: { pt: 'Out 2026', en: 'Oct 2026' },
    category: 'opensource',
    title: {
      pt: 'Java Game Boy Emulator rodando Tetris a ~60 FPS',
      en: 'Java Game Boy Emulator running Tetris at ~60 FPS',
    },
    detail: {
      pt: 'Emulador DMG construído do zero em Java puro (CPU, MMU, PPU, Timer, Joypad).',
      en: 'DMG emulator built from scratch in pure Java (CPU, MMU, PPU, Timer, Joypad).',
    },
    url: 'https://github.com/CarlosDanielSucre/java-gameboy-emulator',
  },
  {
    id: '2026-roadmap',
    year: 2026,
    dateLabel: { pt: 'Ago 2026', en: 'Aug 2026' },
    category: 'opensource',
    title: {
      pt: 'Lançamento do Roadmap Tracker em produção',
      en: 'Shipped Roadmap Tracker live',
    },
    detail: {
      pt: 'Spring Boot 3 + PostgreSQL (Neon) + Render + Docker + GitHub Pages.',
      en: 'Spring Boot 3 + PostgreSQL (Neon) + Render + Docker + GitHub Pages.',
    },
    url: 'https://carlosdanielsucre.github.io/roadmap-tracker/',
  },
  {
    id: '2026-baseball',
    year: 2026,
    dateLabel: { pt: 'Fev 2026', en: 'Feb 2026' },
    category: 'opensource',
    title: {
      pt: 'Publicação do BaseballAsciiJava & github-activity-cli',
      en: 'Published BaseballAsciiJava & github-activity-cli',
    },
    detail: {
      pt: 'Jogo de beisebol ASCII no terminal (5 estrelas no GitHub) e CLI em Java sem dependências.',
      en: 'Terminal ASCII baseball game (5 GitHub stars) and zero-dependency Java CLI.',
    },
    url: 'https://github.com/CarlosDanielSucre/BaseballAsciiJava',
  },
  {
    id: '2026-philips-dev',
    year: 2026,
    dateLabel: { pt: 'Jan 2026', en: 'Jan 2026' },
    category: 'work',
    title: {
      pt: 'Efetivado como Desenvolvedor de Software na Philips Clinical Informatics',
      en: 'Joined as Software Developer at Philips Clinical Informatics',
    },
    detail: {
      pt: 'Atuação no sistema Tasy na área fiscal, back-end Java/Spring Boot, Oracle PL/SQL e Angular.',
      en: 'Working on Tasy in the fiscal area across Java/Spring Boot, Oracle PL/SQL, and Angular.',
    },
  },
  {
    id: '2025-king-arthur',
    year: 2025,
    dateLabel: { pt: 'Dez 2025', en: 'Dec 2025' },
    category: 'study',
    title: {
      pt: 'Explorações web e fundamentos em Sistemas de Informação',
      en: 'Web explorations & Information Systems coursework',
    },
    detail: {
      pt: 'Repositórios king-arthur-frontend, algo-sucre-blog, arquitetura-de-computadores e introducao-a-programacao-i.',
      en: 'Repositories including king-arthur-frontend, algo-sucre-blog, computer architecture, and programming I.',
    },
    url: 'https://github.com/CarlosDanielSucre/introducao-a-programacao-i',
  },
  {
    id: '2025-cli-sql',
    year: 2025,
    dateLabel: { pt: 'Jul 2025', en: 'Jul 2025' },
    category: 'opensource',
    title: {
      pt: 'Criação do oracle-sql-lab e task-tracker-cli',
      en: 'Created oracle-sql-lab and task-tracker-cli',
    },
    detail: {
      pt: 'Estudos avançados de Oracle SQL/PL-SQL e gerenciador de tarefas em linha de comando em Java.',
      en: 'Advanced Oracle SQL/PL-SQL lab and Java command-line task tracker.',
    },
    url: 'https://github.com/CarlosDanielSucre/oracle-sql-lab',
  },
  {
    id: '2025-philips-intern',
    year: 2025,
    dateLabel: { pt: 'Abr 2025', en: 'Apr 2025' },
    category: 'work',
    title: {
      pt: 'Início do estágio em Desenvolvimento de Software na Philips Clinical Informatics',
      en: 'Started Software Development Internship at Philips Clinical Informatics',
    },
    detail: {
      pt: 'Primeira atuação profissional no sistema hospitalar Tasy com Java, Oracle PL/SQL e Angular.',
      en: 'First professional experience on the Tasy healthcare platform using Java, Oracle PL/SQL, and Angular.',
    },
  },
  {
    id: '2024-web',
    year: 2024,
    dateLabel: { pt: 'Dez 2024', en: 'Dec 2024' },
    category: 'study',
    title: {
      pt: 'Primeiros projetos web e interfaces estáticas',
      en: 'Early web & static frontend projects',
    },
    detail: {
      pt: 'Construção de páginas e exercícios práticos em HTML/CSS/JS como marvel-fandom e Emi-Personalizados.',
      en: 'Built HTML/CSS/JS practice projects including marvel-fandom and Emi-Personalizados.',
    },
    url: 'https://github.com/CarlosDanielSucre/marvel-fandom',
  },
  {
    id: '2023-github',
    year: 2023,
    dateLabel: { pt: 'Ago 2023', en: 'Aug 2023' },
    category: 'life',
    title: {
      pt: 'Criação da conta no GitHub e estudos no curso Entra21 (Node.js)',
      en: 'Created GitHub account & joined Entra21 Node.js studies',
    },
    detail: {
      pt: 'Primeiros passos públicos com código, Git e exercícios de Node.js.',
      en: 'First public steps with code, Git, and Node.js exercises.',
    },
    url: 'https://github.com/CarlosDanielSucre/ExerciciosNode-carlos_daniel_sucre',
  },
];

export const ARCHIVE_YEARS = Array.from(
  new Set(ARCHIVE_ENTRIES.map((entry) => entry.year))
).sort((a, b) => a - b);
