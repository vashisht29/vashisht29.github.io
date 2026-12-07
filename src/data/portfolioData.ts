export interface ToolRing {
  id: string;
  short: string;
  name: string;
  percent: number;
  note: string;
}

export interface WhyItem {
  title: string;
  description: string;
}

export interface TechDetail {
  name: string;
  role: string;
}

export interface ArchitectureNode {
  layer: string;
  tech: string;
  detail: string;
}

export interface PortfolioProject {
  id: 'caresync' | 'yournav' | 'decision-engine';
  number: string;
  name: string;
  subtitle: string;
  summary: string;
  impact: string;
  architectureFlow: ArchitectureNode[];
  techDetails: TechDetail[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Harsh Vashisht',
  role: 'Full-Stack & AI Systems Engineer',
  rolesCycle: [
    'Full-Stack & AI Systems Engineer',
    'Backend & Real-Time Architect',
    'Applied AI & Optimization Builder',
  ],
  heroTagline:
    'Designing intelligent backends, constraint solvers, and real-time execution systems.',
  email: 'vashishtharsh6@gmail.com',
  phone: '+91 81999-90951',
  githubUrl: 'https://github.com/vashisht29',
  githubLabel: 'github.com/vashisht29',
};

export const ABOUT_COPY = {
  paragraphs: [
    'I am a software engineer pursuing my Master of Computer Applications at Vellore Institute of Technology, focused on building systems where clean backend architecture meets practical AI.',
    'From role-based healthcare platforms and constraint-optimized travel planners to real-time market execution engines on Linux VPS, I enjoy turning complex workflows into fast, reliable products.',
  ],
};

export const CORE_TOOLS: ToolRing[] = [
  { id: 'java', short: 'Jv', name: 'Java & Spring', percent: 90, note: 'Java 21, Spring Boot, REST APIs, JWT' },
  { id: 'python', short: 'Py', name: 'Python & FastAPI', percent: 92, note: 'FastAPI, WebSockets, Pandas, NumPy' },
  { id: 'react', short: 'Rx', name: 'React & Next.js', percent: 88, note: 'TypeScript, React.js, Next.js, Tailwind' },
  { id: 'ai', short: 'Ai', name: 'Gemini & OR-Tools', percent: 86, note: 'Gemini AI, CP-SAT Constraint Solver' },
  { id: 'db', short: 'Db', name: 'PostgreSQL & Docker', percent: 84, note: 'PostgreSQL, MongoDB, Docker, Linux VPS' },
];

export const WHY_ME_ITEMS: WhyItem[] = [
  {
    title: 'Production-Minded Engineering',
    description:
      'I build complete, end-to-end systems—from JWT/OTP security and PostgreSQL schemas to Dockerized deployments and Linux VPS process supervision.',
  },
  {
    title: 'Applied AI & Optimization',
    description:
      'Rather than wrapping prompts, I combine Gemini AI with deterministic engines like Google OR-Tools CP-SAT to deliver structured, constraint-verified results.',
  },
  {
    title: 'Real-Time Systems Thinking',
    description:
      'Experienced with WebSocket streams, rule-based signal pipelines (ATR, ADX, volume detection), and automated risk gates built for reliability.',
  },
  {
    title: 'Clean Architecture & Ownership',
    description:
      'Strong CS foundations in DSA, OOP, DBMS, OS, and Networks—writing modular code that is easy to reason about, scale, and maintain.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'caresync',
    number: '01',
    name: 'CareSync',
    subtitle: 'AI-Assisted Healthcare & Clinical Sync Platform',
    summary:
      'A role-based healthcare platform connecting Patients, Doctors, and Admins. It streamlines appointment booking, specialist availability, and converts dense clinical consultation notes into clear, patient-friendly care plans.',
    impact:
      'Eliminates manual follow-up friction with automated Google Calendar OAuth 2.0 reminders and secures every workflow with JWT + Email OTP.',
    architectureFlow: [
      { layer: 'Client UI', tech: 'React.js + TypeScript', detail: 'Role-gated views for Patient, Doctor & Admin' },
      { layer: 'Core API', tech: 'Java 21 + Spring Boot', detail: 'REST endpoints, RBAC, JWT & Email OTP auth' },
      { layer: 'AI Layer', tech: 'Gemini AI', detail: 'Clinical shorthand → structured care & Rx guide' },
      { layer: 'Data & Sync', tech: 'PostgreSQL + Calendar OAuth', detail: 'Dockerized DB & automated event reminders' },
    ],
    techDetails: [
      {
        name: 'Java 21 & Spring Boot',
        role: 'Powers the core REST APIs, role-based access control (Patient, Doctor, Admin), and appointment scheduling logic.',
      },
      {
        name: 'Gemini AI',
        role: 'Transforms raw doctor consultation notes into structured, easy-to-read care instructions and prescription explanations.',
      },
      {
        name: 'React.js & TypeScript',
        role: 'Delivers type-safe, responsive dashboards tailored to each user role.',
      },
      {
        name: 'PostgreSQL & Docker',
        role: 'Stores relational clinical, user, and appointment records inside a reproducible containerized setup.',
      },
      {
        name: 'Google Calendar OAuth 2.0',
        role: 'Synchronizes booked consultations and triggers automated appointment reminders.',
      },
      {
        name: 'JWT & Email OTP',
        role: 'Secures authentication, session management, and password-reset flows.',
      },
    ],
  },
  {
    id: 'yournav',
    number: '02',
    name: 'YourNav',
    subtitle: 'Constraint-Optimized AI Travel Planner',
    summary:
      'An intelligent travel planning platform that builds personalized, day-by-day itineraries tailored to a traveler’s budget, time window, and personal interests.',
    impact:
      'Combines mathematical optimization with generative AI so every suggested schedule is both budget-feasible and naturally explained.',
    architectureFlow: [
      { layer: 'Frontend', tech: 'Next.js + Tailwind CSS', detail: 'Interactive preference tuning & schedule view' },
      { layer: 'API Gateway', tech: 'FastAPI + Pydantic', detail: 'Typed validation & preference scoring pipeline' },
      { layer: 'Solver', tech: 'Google OR-Tools CP-SAT', detail: 'Optimizes stops under budget & time constraints' },
      { layer: 'Geo & AI', tech: 'OpenStreetMap + Gemini AI', detail: 'POI coordinates & natural itinerary explanations' },
    ],
    techDetails: [
      {
        name: 'Google OR-Tools (CP-SAT)',
        role: 'Solves multi-constraint scheduling—optimizing daily activities, stays, and travel windows within strict budget and time limits.',
      },
      {
        name: 'FastAPI & Pydantic',
        role: 'Provides a high-speed Python API layer with strict request/response validation for the optimization engine.',
      },
      {
        name: 'Gemini AI',
        role: 'Generates structured, natural-language itinerary explanations tailored to the traveler’s selected preferences.',
      },
      {
        name: 'OpenStreetMap API',
        role: 'Supplies real-world attraction coordinates and spatial data for preference-based ranking and routing.',
      },
      {
        name: 'Next.js, TypeScript & Tailwind CSS',
        role: 'Powers an interactive frontend where users tune preferences and inspect their optimized schedule.',
      },
    ],
  },
  {
    id: 'decision-engine',
    number: '03',
    name: 'Real-Time Decision & Execution Engine',
    subtitle: 'Modular WebSocket Ingestion & Risk-Controlled Automation',
    summary:
      'A modular Python engine built to ingest live market streams, evaluate technical signals in real time, and execute rule-based automated actions under strict risk controls.',
    impact:
      'Runs continuously on a Linux VPS with process monitoring, automatic restart recovery, and structured execution logging.',
    architectureFlow: [
      { layer: 'Ingestion', tech: 'REST & WebSocket APIs', detail: 'Low-latency live market tick & orderbook stream' },
      { layer: 'Signal Engine', tech: 'ATR, ADX & Swing/Volume', detail: 'Multi-indicator trend & volatility scoring' },
      { layer: 'Risk Gate', tech: 'Python Rule Controller', detail: 'Validates volatility bounds before execution' },
      { layer: 'Runtime', tech: 'Linux VPS + Bash', detail: 'Process monitoring, auto-restart & structured logs' },
    ],
    techDetails: [
      {
        name: 'Python',
        role: 'Drives the modular decision pipeline, signal evaluation, and automated execution rules.',
      },
      {
        name: 'REST & WebSocket APIs',
        role: 'Streams low-latency real-time market ticks and handles external system communication.',
      },
      {
        name: 'ATR, ADX & Swing/Volume Modules',
        role: 'Analyzes volatility, trend strength, swing structure, and volume spikes before gating any action.',
      },
      {
        name: 'Linux VPS & Bash',
        role: 'Hosts the production runtime with process monitoring, auto-restart mechanisms, and persistent logging.',
      },
    ],
  },
];
