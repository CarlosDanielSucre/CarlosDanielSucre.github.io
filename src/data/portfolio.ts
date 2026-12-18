export type Language = 'pt' | 'en';

export type ProjectCategory = 'all' | 'backend' | 'systems' | 'fullstack' | 'cli';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface LifecycleStage {
  id: string;
  step: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  tools: string[];
  proofProject: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  product: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  summary: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
}

export interface ArchitectureComponent {
  layer: string;
  responsibility: LocalizedText;
}

export interface FeaturedProject {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  badge: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  previewImage?: string;
  stars?: number;
  architectureNote: LocalizedText;
  components: ArchitectureComponent[];
}

export interface CompactRepo {
  name: string;
  language: string;
  stars?: number;
  description: LocalizedText;
  repoUrl: string;
  tags: string[];
}

export interface StackCategory {
  id: string;
  title: LocalizedText;
  items: { name: string; note?: LocalizedText }[];
}

export const PROFILE = {
  name: 'Carlos Daniel Sucre Cordova',
  shortName: 'Carlos Sucre',
  monogram: 'CS',
  handle: '@CarlosDanielSucre',
  avatarUrl: 'https://avatars.githubusercontent.com/u/143762705?v=4',
  githubUrl: 'https://github.com/CarlosDanielSucre',
  linkedinUrl: 'https://www.linkedin.com/in/carlos-daniel-sucre-cordova-509769193/',
  email: 'carlosdanielsucre568@gmail.com',
  location: {
    pt: 'Brasil',
    en: 'Brazil',
  },
  origin: {
    pt: 'Desenvolvedor venezuelano vivendo no Brasil',
    en: 'Venezuelan developer living in Brazil',
  },
  spokenLanguages: [
    { name: { pt: 'Espanhol', en: 'Spanish' }, level: { pt: 'Nativo', en: 'Native' } },
    { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Fluente', en: 'Fluent' } },
    { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'Intermediário (prática diária)', en: 'Intermediate (daily practice)' } },
  ],
};

export const UI_COPY = {
  nav: {
    approach: { pt: 'Engenharia', en: 'Approach' },
    experience: { pt: 'Experiência', en: 'Experience' },
    projects: { pt: 'Projetos', en: 'Projects' },
    stack: { pt: 'Stack', en: 'Stack' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  hero: {
    greeting: {
      pt: 'Olá, eu sou Carlos',
      en: "Hey, I'm Carlos",
    },
    headline: {
      pt: 'Desenvolvedor construindo software de ponta a ponta.',
      en: 'Developer building end-to-end software.',
    },
    summary: {
      pt: 'Sou desenvolvedor venezuelano vivendo no Brasil. Gosto de entender como as coisas funcionam por completo — da modelagem de dados e regras de negócio às APIs e à interface.',
      en: "I'm a Venezuelan developer living in Brazil. I like understanding how systems work from start to finish — from data modeling and business rules to APIs and user interfaces.",
    },
    ctaProjects: { pt: 'Ver projetos', en: 'Explore projects' },
    copiedEmail: { pt: 'E-mail copiado!', en: 'Email copied!' },
    nowTitle: { pt: 'O que estou construindo atualmente', en: 'What I am currently working on' },
    nowItems: [
      {
        tag: { pt: 'Trabalho', en: 'Work' },
        title: { pt: 'Tasy · Área Fiscal', en: 'Tasy · Fiscal Area' },
        description: {
          pt: 'Atualmente trabalhando com o software Tasy na área fiscal.',
          en: 'Currently working on the Tasy enterprise platform in the fiscal area.',
        },
      },
      {
        tag: { pt: 'Projeto Pessoal', en: 'Personal Project' },
        title: { pt: 'Field Service', en: 'Field Service' },
        description: {
          pt: 'Construindo um software próprio de Field Service para gestão de equipes externas.',
          en: 'Building a personal Field Service software project for field team management.',
        },
      },
      {
        tag: { pt: 'Em paralelo', en: 'Side Project' },
        title: { pt: 'Between Planets', en: 'Between Planets' },
        description: {
          pt: 'Desenvolvendo meu próprio jogo em paralelo, construindo sistemas e mecânicas do zero.',
          en: 'Building my own game in parallel, crafting systems and mechanics from scratch.',
        },
      },
    ],
  },
  lifecycle: {
    eyebrow: { pt: '01 // Mentalidade End-to-End', en: '01 // End-to-End Mindset' },
    title: {
      pt: 'Do problema de negócio ao código em produção',
      en: 'From business rules to production systems',
    },
    subtitle: {
      pt: 'Selecione uma etapa para ver como conecto modelagem de domínio, back-end, interface e operação em projetos reais.',
      en: 'Select a stage to inspect how I connect domain modeling, backend, interface, and operations in real projects.',
    },
    deliverablesLabel: { pt: 'O que entrego nesta etapa', en: 'What I build in this stage' },
    proofLabel: { pt: 'Aplicado em', en: 'Applied in' },
  },
  experience: {
    eyebrow: { pt: '02 // Experiência Profissional', en: '02 // Work Experience' },
    title: {
      pt: 'Sistemas críticos de saúde em escala corporativa',
      en: 'Mission-critical healthcare systems at enterprise scale',
    },
    subtitle: {
      pt: 'Atuação contínua em todas as camadas do ecossistema Tasy — investigando incidentes reais, mantendo regras de negócio complexas e evoluindo APIs e interfaces.',
      en: 'Hands-on across every layer of the Tasy ecosystem — investigating production incidents, maintaining complex business rules, and evolving APIs and UIs.',
    },
    presentBadge: { pt: 'Atual', en: 'Current' },
  },
  projects: {
    eyebrow: { pt: '03 // Projetos em Destaque', en: '03 // Featured Work' },
    title: {
      pt: 'Construindo para dominar os fundamentos e a entrega completa',
      en: 'Building to master fundamentals and full-cycle delivery',
    },
    subtitle: {
      pt: 'De APIs fiscais com Spring Boot e PostgreSQL a um emulador de Game Boy em Java puro rodando Tetris a 60 FPS.',
      en: 'From Brazilian tax-invoice APIs with Spring Boot and PostgreSQL to a pure Java Game Boy emulator running Tetris at 60 FPS.',
    },
    filters: {
      all: { pt: 'Todos', en: 'All' },
      backend: { pt: 'Back-end & APIs', en: 'Backend & APIs' },
      systems: { pt: 'Sistemas & Baixo Nível', en: 'Systems & Low-Level' },
      fullstack: { pt: 'Full-Stack & Web', en: 'Full-Stack & Web' },
      cli: { pt: 'CLI & Labs', en: 'CLI & Labs' },
    },
    inspectArch: { pt: 'Ver Arquitetura', en: 'Inspect Architecture' },
    sourceCode: { pt: 'Código-fonte', en: 'Source' },
    liveDemo: { pt: 'Demo ao vivo', en: 'Live Demo' },
    moreReposTitle: {
      pt: 'Outros repositórios & laboratórios técnicos',
      en: 'More repositories & engineering labs',
    },
    viewAllGithub: {
      pt: 'Ver todos os 23 repositórios no GitHub',
      en: 'View all 23 repositories on GitHub',
    },
    modalTitle: { pt: 'Blueprint de Arquitetura', en: 'Architecture Blueprint' },
    modalComponents: { pt: 'Módulos e Responsabilidades', en: 'Modules & Responsibilities' },
    modalHighlights: { pt: 'Decisões e Destaques', en: 'Key Engineering Decisions' },
    modalPreview: { pt: 'Captura de Execução', en: 'Runtime Preview' },
    closeModal: { pt: 'Fechar', en: 'Close' },
  },
  stack: {
    eyebrow: { pt: '04 // Stack & Fundamentos', en: '04 // Tech Stack' },
    title: {
      pt: 'Ferramentas organizadas por camada de arquitetura',
      en: 'Tools organized by architectural layer',
    },
    subtitle: {
      pt: 'Base sólida em Java e bancos relacionais, combinada com front-end moderno e infraestrutura conteinerizada.',
      en: 'Strong foundation in Java and relational databases, paired with modern frontend and containerized infrastructure.',
    },
    languagesCardTitle: { pt: 'Comunicação & Idiomas', en: 'Communication & Languages' },
  },
  contact: {
    eyebrow: { pt: '05 // Contato', en: '05 // Contact' },
    title: {
      pt: 'Quer trocar uma ideia sobre software, projetos ou tecnologia?',
      en: 'Want to chat about software, projects, or tech?',
    },
    subtitle: {
      pt: 'Fique à vontade para mandar um e-mail ou acompanhar o que venho construindo no GitHub e no LinkedIn.',
      en: 'Feel free to send an email or follow what I have been building on GitHub and LinkedIn.',
    },
    copyEmailBtn: { pt: 'Copiar endereço de e-mail', en: 'Copy email address' },
    sendEmailBtn: { pt: 'Enviar E-mail', en: 'Send Email' },
    footerNote: {
      pt: 'Construído com React, TypeScript e Tailwind CSS · github.com/CarlosDanielSucre',
      en: 'Built with React, TypeScript & Tailwind CSS · github.com/CarlosDanielSucre',
    },
  },
};

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'domain',
    step: '01',
    title: { pt: 'Domínio & Dados', en: 'Domain & Data' },
    subtitle: { pt: 'Modelagem antes do código', en: 'Modeling before boilerplate' },
    description: {
      pt: 'Começo entendendo as regras de negócio, estados possíveis e integridade dos dados. No dia a dia com Oracle e PostgreSQL, desenho tabelas, constraints, queries analíticas e cálculos financeiros precisos.',
      en: 'I start by mapping business rules, valid state transitions, and data integrity. Working daily with Oracle and PostgreSQL, I design schemas, analytic queries, and exact financial calculations.',
    },
    deliverables: [
      { pt: 'Entidades de domínio e máquinas de estado explícitas', en: 'Explicit domain entities and state transitions' },
      { pt: 'Cálculos fiscais e monetários com BigDecimal', en: 'Financial & tax calculations with BigDecimal' },
      { pt: 'Procedures PL/SQL, migrations Flyway e tuning SQL', en: 'PL/SQL procedures, Flyway migrations & SQL tuning' },
    ],
    tools: ['Oracle SQL', 'PL/SQL', 'PostgreSQL', 'Flyway', 'Domain Modeling'],
    proofProject: 'NFS-e Sandbox & Oracle SQL Lab',
  },
  {
    id: 'core',
    step: '02',
    title: { pt: 'Core & APIs', en: 'Core & APIs' },
    subtitle: { pt: 'Serviços resilientes e contratos claros', en: 'Resilient services & clear contracts' },
    description: {
      pt: 'Estruturo APIs REST e serviços em Java e Spring Boot com separação clara entre controllers, serviços, persistência e integrações externas — além de dominar Java puro sem depender de frameworks.',
      en: 'I structure Java & Spring Boot REST APIs with clean boundaries across controllers, services, persistence, and external integrations — while mastering pure Java without framework crutches.',
    },
    deliverables: [
      { pt: 'APIs REST com Spring Web e Bean Validation', en: 'REST APIs with Spring Web & Bean Validation' },
      { pt: 'Geração e validação estrutural de XML contra XSD', en: 'XML serialization and XSD schema validation' },
      { pt: 'Arquitetura modular desacoplada (mocks e gateways)', en: 'Decoupled modular architecture (mocks & gateways)' },
    ],
    tools: ['Java 21', 'Spring Boot 3', 'REST APIs', 'JPA / Hibernate', 'XML / XSD'],
    proofProject: 'RoadmapTracker & Java Game Boy Emulator',
  },
  {
    id: 'interface',
    step: '03',
    title: { pt: 'Interface & Produto', en: 'Interface & Product' },
    subtitle: { pt: 'Front-end direto, rápido e legível', en: 'Clean, fast, purposeful UI' },
    description: {
      pt: 'Construo a camada visual para fechar o ciclo do produto: de aplicações corporativas em Angular a interfaces com React, TypeScript ou JavaScript modular puro com foco em usabilidade.',
      en: 'I build the frontend layer to close the product loop: from enterprise Angular modules to React, TypeScript, and modular Vanilla JS apps focused on clarity and usability.',
    },
    deliverables: [
      { pt: 'Consumo de APIs com gerenciamento previsível de estado', en: 'API integration with predictable state management' },
      { pt: 'Timers, dashboards de métricas e feedback instantâneo', en: 'Timers, metric dashboards & instant UI feedback' },
      { pt: 'Interfaces responsivas em Angular, React e Tailwind', en: 'Responsive UIs in Angular, React & Tailwind' },
    ],
    tools: ['Angular', 'React', 'TypeScript', 'JavaScript ES6+', 'Tailwind CSS'],
    proofProject: 'RoadmapTracker Web & Tasy UI',
  },
  {
    id: 'production',
    step: '04',
    title: { pt: 'Entrega & Produção', en: 'Delivery & Production' },
    subtitle: { pt: 'Deploy, diagnóstico e sustentação', en: 'Deploy, debugging & reliability' },
    description: {
      pt: 'Engenharia não termina no commit. Conteinerizo serviços com Docker, automatizo fluxos em Git/CI-CD e investigo bugs ponta a ponta entre cliente, servidor de aplicação e banco de dados.',
      en: 'Engineering does not stop at commit. I containerize services with Docker, work with Git/CI-CD pipelines, and debug incidents end-to-end across client, app server, and database.',
    },
    deliverables: [
      { pt: 'Docker & Docker Compose para ambientes reproduzíveis', en: 'Docker & Docker Compose for reproducible setups' },
      { pt: 'Depuração de incidentes em produção (full-stack trace)', en: 'Production incident root-cause debugging' },
      { pt: 'Deploy integrado (Render, Neon Postgres, GitHub Pages)', en: 'End-to-end deployment (Render, Neon, GitHub Pages)' },
    ],
    tools: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'Git / CI-CD'],
    proofProject: 'Philips Tasy & RoadmapTracker Live',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'philips-dev',
    role: { pt: 'Desenvolvedor de Software', en: 'Software Developer' },
    company: 'Philips Clinical Informatics',
    product: { pt: 'Sistema de Gestão Hospitalar Tasy', en: 'Tasy Enterprise Healthcare Platform' },
    period: { pt: 'Jan 2026 – Atual', en: 'Jan 2026 – Present' },
    current: true,
    summary: {
      pt: 'Desenvolvimento e sustentação de software corporativo crítico para a área da saúde, atuando de forma integrada entre back-end Java/Spring Boot, banco Oracle PL/SQL e front-end Angular.',
      en: 'Developing and maintaining mission-critical enterprise healthcare software, working end-to-end across Java/Spring Boot backends, Oracle PL/SQL databases, and Angular frontends.',
    },
    highlights: [
      {
        pt: 'Investigação e resolução de incidentes em produção envolvendo back-end, banco de dados e integrações.',
        en: 'Investigate and resolve production incidents across backend services, databases, and integrations.',
      },
      {
        pt: 'Desenvolvimento e manutenção de APIs REST, serviços corporativos e queries/packages complexas em Oracle PL/SQL.',
        en: 'Develop and maintain REST APIs, backend services, and complex Oracle SQL queries and PL/SQL packages.',
      },
      {
        pt: 'Depuração ponta a ponta em componentes modernos e legados, incluindo servidor de aplicação.',
        en: 'Debug issues across modern and legacy components spanning frontend, backend, DB, and app server.',
      },
      {
        pt: 'Colaboração com times multidisciplinares e suporte usando Git, pull requests, code reviews e CI/CD.',
        en: 'Collaborate with developers and support teams through Git workflows, code reviews, and CI/CD.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'Oracle SQL', 'PL/SQL', 'Angular', 'REST APIs', 'CI/CD', 'Git'],
  },
  {
    id: 'philips-intern',
    role: { pt: 'Estagiário de Desenvolvimento de Software', en: 'Software Development Intern' },
    company: 'Philips Clinical Informatics',
    product: { pt: 'Sistema de Gestão Hospitalar Tasy', en: 'Tasy Enterprise Healthcare Platform' },
    period: { pt: 'Abr 2025 – Dez 2025', en: 'Apr 2025 – Dec 2025' },
    summary: {
      pt: 'Base prática em sistemas corporativos de grande porte, implementando funcionalidades e correções em múltiplas camadas da plataforma hospitalar.',
      en: 'Built hands-on foundation in large-scale enterprise systems, implementing features and bug fixes across multiple layers of the healthcare platform.',
    },
    highlights: [
      {
        pt: 'Implementação e manutenção de funcionalidades usando Java, SQL, PL/SQL, Angular e tecnologias legadas.',
        en: 'Developed and maintained features using Java, SQL, PL/SQL, Angular, and legacy technologies.',
      },
      {
        pt: 'Análise de causa raiz em queries, procedures e integrações de banco de dados.',
        en: 'Investigated bugs and delivered fixes across database queries, procedures, and integrations.',
      },
      {
        pt: 'Participação ativa em code reviews, testes e rotina de manutenção de software.',
        en: 'Participated in Git workflows, code reviews, testing, and enterprise software maintenance.',
      },
    ],
    stack: ['Java', 'SQL', 'PL/SQL', 'Angular', 'Git', 'Enterprise Debugging'],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'nfse-sandbox',
    name: 'NFS-e Sandbox',
    category: 'backend',
    badge: { pt: 'Domínio Fiscal & API', en: 'Fiscal Domain & API' },
    tagline: {
      pt: 'Simulador completo do ciclo de vida de uma Nota Fiscal de Serviço Eletrônica (ABRASF 2.04).',
      en: 'End-to-end simulator for the Brazilian electronic service invoice (NFS-e) lifecycle.',
    },
    description: {
      pt: 'Projeto educacional em Java e Spring Boot criado para dominar modelagem de domínio fiscal, cálculo de ISS com BigDecimal, transições de estado de RPS e isolamento de integrações externas com prefeitura simulada.',
      en: 'Educational Java & Spring Boot project built to master fiscal domain modeling, BigDecimal ISS tax calculation, RPS state transitions, and decoupled external municipal transmission.',
    },
    highlights: [
      {
        pt: 'Modelagem explícita de Prestador, Tomador, Serviço, cálculo de ISS e proteção contra duplicidade.',
        en: 'Explicit modeling of Service Provider, Customer, Service, ISS tax calculation & idempotency checks.',
      },
      {
        pt: 'Arquitetura preparada para geração XML padrão ABRASF 2.04, validação XSD, PostgreSQL e Flyway.',
        en: 'Architecture designed around ABRASF 2.04 XML generation, XSD validation, PostgreSQL & Flyway.',
      },
      {
        pt: 'Transmissor simulado determinístico desacoplado das regras de negócio centrais.',
        en: 'Deterministic mock municipal transmitter decoupled from core domain rules.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Bean Validation', 'XML / XSD', 'Gradle'],
    repoUrl: 'https://github.com/CarlosDanielSucre/NFS-e-Sandbox',
    architectureNote: {
      pt: 'Monólito modular separando núcleo de domínio fiscal, API REST JSON, serializador XML ABRASF 2.04 e transmissor simulado determinístico.',
      en: 'Modular monolith separating fiscal domain core, JSON REST API, ABRASF 2.04 XML serializer, and deterministic mock transmitter.',
    },
    components: [
      {
        layer: 'Domain Core',
        responsibility: {
          pt: 'Regras de RPS, cálculo de ISS com BigDecimal e máquina de estados (autorização / rejeição).',
          en: 'RPS business rules, BigDecimal ISS calculation, and authorization/rejection state machine.',
        },
      },
      {
        layer: 'REST API + Validation',
        responsibility: {
          pt: 'Contrato JSON próprio com Spring Web e Bean Validation para criação e consulta de RPS.',
          en: 'Custom JSON API contract using Spring Web and Bean Validation for RPS submission & queries.',
        },
      },
      {
        layer: 'XML / XSD Engine',
        responsibility: {
          pt: 'Conversão do domínio para XML ABRASF 2.04 e validação estrutural contra schemas XSD.',
          en: 'Domain-to-XML serialization (ABRASF 2.04) and structural validation against XSD schemas.',
        },
      },
      {
        layer: 'Persistence & Mock Gateway',
        responsibility: {
          pt: 'Spring Data JPA + PostgreSQL + Flyway com prefeitura fictícia determinística para testes ponta a ponta.',
          en: 'Spring Data JPA + PostgreSQL + Flyway paired with a deterministic mock municipal gateway.',
        },
      },
    ],
  },
  {
    id: 'gameboy-emulator',
    name: 'Java Game Boy Emulator',
    category: 'systems',
    badge: { pt: 'Sistemas & Baixo Nível', en: 'Systems & Low-Level' },
    tagline: {
      pt: 'Emulador de Game Boy (DMG) construído do zero em Java puro — rodando Tetris a ~60 FPS.',
      en: 'Game Boy (DMG) emulator built from scratch in pure Java — running original Tetris at ~60 FPS.',
    },
    description: {
      pt: 'Projeto sem frameworks externos para entender arquitetura de computadores na prática: decodificação de opcodes da CPU, mapeamento de memória, DMA, interrupções, renderização de tiles/sprites na PPU e timing.',
      en: 'Zero-framework project built to master computer architecture from first principles: CPU instruction execution, memory mapping, OAM DMA, interrupts, PPU tile/sprite rendering, and timing.',
    },
    highlights: [
      {
        pt: 'Execução real de Tetris jogável a ~60 FPS com suporte a controles via teclado.',
        en: 'Runs playable original Tetris at ~60 FPS with full keyboard joypad emulation.',
      },
      {
        pt: 'Núcleo da CPU validado contra suíte de ROMs de teste do Blargg.',
        en: 'CPU core validated against Blargg test ROM suite for instruction accuracy.',
      },
      {
        pt: 'Separação limpa de hardware virtual: CPU, MMU, PPU, Cartridge, Timer, Joypad e Screen.',
        en: 'Clean hardware component isolation: CPU, MMU, PPU, Cartridge, Timer, Joypad, and Screen.',
      },
    ],
    stack: ['Pure Java', 'Swing', 'CPU / MMU / PPU', 'Bitwise Ops', 'Computer Architecture'],
    repoUrl: 'https://github.com/CarlosDanielSucre/java-gameboy-emulator',
    previewImage:
      'https://raw.githubusercontent.com/CarlosDanielSucre/java-gameboy-emulator/main/docs/images/game.gif',
    architectureNote: {
      pt: 'Cada subsistema do hardware DMG foi modelado como um componente independente sincronizado por ciclos de clock.',
      en: 'Each DMG hardware subsystem is modeled as an independent component synchronized by clock cycles.',
    },
    components: [
      {
        layer: 'CPU & Registers',
        responsibility: {
          pt: 'Ciclo fetch-decode-execute, flags e conjunto de instruções validado com Blargg ROMs.',
          en: 'Fetch-decode-execute loop, registers/flags, and opcodes validated with Blargg test ROMs.',
        },
      },
      {
        layer: 'MMU & Cartridge',
        responsibility: {
          pt: 'Mapeamento de endereços, registradores de hardware, transferência OAM DMA e leitura de ROM.',
          en: 'Address bus mapping, hardware I/O registers, OAM DMA transfers, and ROM loading.',
        },
      },
      {
        layer: 'PPU & Swing Screen',
        responsibility: {
          pt: 'Renderização de background e sprites por scanline com saída em Java Swing a ~60 FPS.',
          en: 'Background & sprite scanline rendering output to a Java Swing display at ~60 FPS.',
        },
      },
      {
        layer: 'Timer & Joypad',
        responsibility: {
          pt: 'Interrupções de VBlank/Timer e mapeamento de entrada do teclado para registradores DMG.',
          en: 'VBlank/Timer interrupt handling and keyboard-to-DMG joypad matrix mapping.',
        },
      },
    ],
  },
  {
    id: 'roadmap-tracker',
    name: 'Roadmap Tracker',
    category: 'fullstack',
    badge: { pt: 'Full-Stack em Produção', en: 'Full-Stack Live' },
    tagline: {
      pt: 'Aplicação completa em produção para rastrear estudos, metas semanais, hábitos e sessões Pomodoro.',
      en: 'Live full-stack web app for tracking study roadmaps, weekly targets, daily habits, and Pomodoro sessions.',
    },
    description: {
      pt: 'Solução ponta a ponta real: API REST em Java 21 + Spring Boot 3 conectada a PostgreSQL (Neon), empacotada em containers Docker, hospedada no Render e consumida por front-end modular em ES Modules no GitHub Pages.',
      en: 'True end-to-end product: Java 21 + Spring Boot 3 REST API backed by PostgreSQL (Neon), containerized with Docker, deployed on Render, and consumed by an ES-module blueprint frontend on GitHub Pages.',
    },
    highlights: [
      {
        pt: 'Timer Pomodoro (25/5) e cronômetro check-in/check-out com registro automático na API.',
        en: 'Pomodoro (25/5) & check-in/check-out stopwatch with automatic API session logging.',
      },
      {
        pt: 'Metas semanais por categoria, streaks de hábitos diários e marcos trimestrais persistidos.',
        en: 'Weekly hour targets by category, daily habit streak tracking, and persisted milestones.',
      },
      {
        pt: 'Infraestrutura completa com Docker Compose local e deploy em Render + Neon + GitHub Pages.',
        en: 'Full infrastructure with local Docker Compose and cloud deploy on Render + Neon + GitHub Pages.',
      },
    ],
    stack: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Docker', 'Vanilla JS ES6', 'Render / Neon'],
    repoUrl: 'https://github.com/CarlosDanielSucre/roadmap-tracker',
    liveUrl: 'https://carlosdanielsucre.github.io/roadmap-tracker/',
    architectureNote: {
      pt: 'Separação clara entre SPA modular sem build step e API Spring Boot containerizada com banco Postgres gerenciado.',
      en: 'Clean split between zero-build ES-module frontend and containerized Spring Boot API on managed Postgres.',
    },
    components: [
      {
        layer: 'Frontend (GitHub Pages)',
        responsibility: {
          pt: 'ES modules dedicados (state.js, api.js, render.js, timer.js, app.js) com tema blueprint.',
          en: 'Single-responsibility ES modules (state.js, api.js, render.js, timer.js, app.js) with blueprint UI.',
        },
      },
      {
        layer: 'REST API (Render)',
        responsibility: {
          pt: 'Java 21, Spring Boot 3, Spring Data JPA + Hibernate e CORS configurado para produção.',
          en: 'Java 21, Spring Boot 3, Spring Data JPA + Hibernate with production CORS configuration.',
        },
      },
      {
        layer: 'Database (Neon Postgres)',
        responsibility: {
          pt: 'Persistência de sessões de estudo, metas semanais, streaks diários e milestones.',
          en: 'Persistence for study sessions, weekly targets, daily habit streaks, and milestones.',
        },
      },
      {
        layer: 'Containers (Docker)',
        responsibility: {
          pt: 'Docker Compose orquestrando Postgres, backend e frontend e imagens publicadas no Docker Hub.',
          en: 'Docker Compose orchestrating Postgres, backend & frontend, with images published to Docker Hub.',
        },
      },
    ],
  },
  {
    id: 'turbo-pong-97',
    name: "Turbo Pong '97",
    category: 'systems',
    badge: { pt: 'Game Loop & Áudio Procedural', en: 'Game Loop & Synth Audio' },
    tagline: {
      pt: 'Arcade Pong anos 90 em Java puro (Swing / Java2D) com efeitos CRT e áudio 8-bit sintetizado em código.',
      en: '90s arcade Pong written in plain Java (Swing / Java2D) with CRT scanlines and code-synthesized 8-bit audio.',
    },
    description: {
      pt: 'Construído sem bibliotecas externas para exercitar game loop determinístico, física de colisão angular, oponente CPU com 3 níveis de dificuldade, partículas, screen shake e síntese sonora por onda quadrada.',
      en: 'Built with zero external libraries to practice deterministic game loops, angle-based collision physics, 3-tier CPU AI, particle systems, screen shake, and square-wave audio synthesis.',
    },
    highlights: [
      {
        pt: 'Efeitos sonoros retrô gerados matematicamente em runtime (sem arquivos de áudio).',
        en: 'Retro square-wave sound effects synthesized purely in Java code (no audio files).',
      },
      {
        pt: 'Visual CRT com scanlines, vinheta, rastro da bola, partículas e aceleração progressiva.',
        en: 'CRT scanlines, vignette, ball trail, hit particles, and progressive ball speed.',
      },
      {
        pt: 'Três níveis de dificuldade de CPU e física baseada no ponto de impacto na raquete.',
        en: 'Three CPU AI difficulties and angle-based bounce physics on paddle impact.',
      },
    ],
    stack: ['Java', 'Swing', 'Java2D', 'javax.sound', 'Game Physics'],
    repoUrl: 'https://github.com/CarlosDanielSucre/2D-PingPong',
    previewImage:
      'https://raw.githubusercontent.com/CarlosDanielSucre/2D-PingPong/main/docs/play.png',
    architectureNote: {
      pt: 'Motor 2D autocontido unindo loop de atualização/renderização em Java2D e sintetizador PCM em memória.',
      en: 'Self-contained 2D engine pairing a Java2D render/update loop with an in-memory PCM audio synthesizer.',
    },
    components: [
      {
        layer: 'Game Loop & Physics',
        responsibility: {
          pt: 'Detecção de colisão angular, aceleração progressiva e estados de saque/pausa/placar.',
          en: 'Angle-based collision math, speed ramp-up, and serve/pause/scoreboard state flow.',
        },
      },
      {
        layer: 'CPU Opponent AI',
        responsibility: {
          pt: 'Comportamento adaptativo em 3 níveis (Easy, Normal, Hard) com reação configurável.',
          en: 'Adaptive 3-tier CPU opponent logic (Easy, Normal, Hard) with tuned reaction speed.',
        },
      },
      {
        layer: 'Java2D CRT Renderer',
        responsibility: {
          pt: 'Renderização de partículas, rastro, scanlines CRT e tremor de câmera em impactos e gols.',
          en: 'Particles, motion trails, CRT scanlines, and screen shake on hits and goals.',
        },
      },
      {
        layer: 'Procedural Audio Synth',
        responsibility: {
          pt: 'Geração de ondas quadradas 8-bit diretamente via Java Sound API sem assets externos.',
          en: '8-bit square-wave synthesis directly via Java Sound API with zero external assets.',
        },
      },
    ],
  },
];

export const MORE_REPOS: CompactRepo[] = [
  {
    name: 'BaseballAsciiJava',
    language: 'Java',
    stars: 5,
    description: {
      pt: 'Jogo de beisebol retrô em ASCII para terminal com innings, arremessos e rebatidas vs IA.',
      en: 'Retro terminal ASCII baseball game with innings, pitch/swing mechanics, and AI.',
    },
    repoUrl: 'https://github.com/CarlosDanielSucre/BaseballAsciiJava',
    tags: ['Java', 'CLI Game', 'ASCII'],
  },
  {
    name: 'oracle-sql-lab',
    language: 'Oracle SQL',
    description: {
      pt: 'Laboratório prático de Oracle SQL e PL/SQL: analytic functions, JSON_TABLE, cursors e procedures.',
      en: 'Hands-on Oracle SQL & PL/SQL lab: analytic functions, JSON_TABLE, cursors, and procedures.',
    },
    repoUrl: 'https://github.com/CarlosDanielSucre/oracle-sql-lab',
    tags: ['Oracle', 'PL/SQL', 'Analytic SQL'],
  },
  {
    name: 'task-tracker-cli',
    language: 'Java',
    stars: 2,
    description: {
      pt: 'Gerenciador de tarefas em linha de comando construído em Java focado em CLI limpa e persistência.',
      en: 'Command-line task tracker built in Java focused on clean CLI UX and persistence.',
    },
    repoUrl: 'https://github.com/CarlosDanielSucre/task-tracker-cli',
    tags: ['Java', 'CLI', 'File I/O'],
  },
  {
    name: 'github-activity-cli',
    language: 'Java',
    description: {
      pt: 'Ferramenta CLI em Java que consome a GitHub REST API e interpreta JSON sem bibliotecas externas.',
      en: 'Java CLI consuming the GitHub REST API and parsing JSON with zero external libraries.',
    },
    repoUrl: 'https://github.com/CarlosDanielSucre/github-activity-cli',
    tags: ['Java', 'HTTP Client', 'Zero Deps'],
  },
  {
    name: 'api-rest-node-e-typescript',
    language: 'TypeScript',
    stars: 1,
    description: {
      pt: 'Exploração de API REST tipada com Node.js e TypeScript aplicando boas práticas de rotas e serviços.',
      en: 'Typed REST API built with Node.js and TypeScript applying clean routing and service layers.',
    },
    repoUrl: 'https://github.com/CarlosDanielSucre/api-rest-node-e-typescript',
    tags: ['Node.js', 'TypeScript', 'REST'],
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'backend',
    title: { pt: 'Back-end & Core', en: 'Backend & Core' },
    items: [
      { name: 'Java (8–21)' },
      { name: 'Spring Boot 3' },
      { name: 'REST APIs' },
      { name: 'JPA / Hibernate' },
      { name: 'Bean Validation' },
      { name: 'JUnit & Mockito', note: { pt: 'em prática contínua', en: 'active practice' } },
      { name: 'Node.js' },
    ],
  },
  {
    id: 'databases',
    title: { pt: 'Bancos de Dados', en: 'Databases' },
    items: [
      { name: 'Oracle Database' },
      { name: 'Oracle SQL & PL/SQL' },
      { name: 'PostgreSQL' },
      { name: 'Flyway' },
      { name: 'MySQL' },
    ],
  },
  {
    id: 'frontend',
    title: { pt: 'Front-end & UI', en: 'Frontend & UI' },
    items: [
      { name: 'Angular' },
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'JavaScript (ES6+)' },
      { name: 'HTML5 & CSS3' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'devops',
    title: { pt: 'Infra, Cloud & DevOps', en: 'Infra, Cloud & DevOps' },
    items: [
      { name: 'Docker & Compose' },
      { name: 'Kubernetes' },
      { name: 'AWS' },
      { name: 'Linux' },
      { name: 'Git & CI/CD' },
    ],
  },
  {
    id: 'tools',
    title: { pt: 'Build, Servidores & IDEs', en: 'Build, Servers & IDEs' },
    items: [
      { name: 'Gradle & Maven' },
      { name: 'Apache Tomcat' },
      { name: 'IntelliJ IDEA' },
      { name: 'VS Code & NetBeans' },
      { name: 'Production Debugging' },
    ],
  },
];
