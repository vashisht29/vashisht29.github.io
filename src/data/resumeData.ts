export interface ProjectItem {
  id: 'caresync' | 'yournav' | 'decision-engine';
  name: string;
  tagline: string;
  category: string;
  accent: 'emerald' | 'cyan' | 'amber';
  stack: string[];
  bullets: string[];
  architectureSummary: string;
  sandboxLabel: string;
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Web & APIs' | 'Databases' | 'AI & Data' | 'DevTools' | 'Coursework';
  projects: ('caresync' | 'yournav' | 'decision-engine')[];
}

export const PROFILE = {
  name: 'Harsh Vashisht',
  role: 'Full-Stack Systems & AI Engineer',
  headline:
    'I engineer production-grade platforms where AI reasoning, constraint optimization, and real-time execution converge.',
  subheadline:
    'MCA candidate at VIT (CGPA 8.8) building role-based healthcare systems, CP-SAT travel optimizers, and low-latency Python decision engines.',
  phone: '+91 81999-90951',
  email: 'vashishtharsh6@gmail.com',
  githubUrl: 'https://github.com/vashisht29',
  githubHandle: 'github.com/vashisht29',
  location: 'India',
};

export const EDUCATION = [
  {
    institution: 'Vellore Institute of Technology',
    degree: 'Master of Computer Applications (MCA)',
    period: 'Pursuing',
    metric: 'Current CGPA: 8.8',
    highlight: 'Focused on distributed systems, applied AI, and scalable software architecture.',
  },
  {
    institution: 'Maharshi Dayanand University',
    degree: 'Bachelor of Computer Applications (BCA)',
    period: '2024 – 2026',
    metric: 'Undergraduate Foundation',
    highlight: 'Core computer science fundamentals in data structures, databases, and programming.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'caresync',
    name: 'CareSync',
    tagline: 'AI-Assisted Role-Based Healthcare & Clinical Sync Platform',
    category: 'Healthcare · Full-Stack + GenAI',
    accent: 'emerald',
    stack: [
      'Java 21',
      'Spring Boot',
      'React.js',
      'TypeScript',
      'PostgreSQL',
      'Docker',
      'Gemini AI',
      'Google Calendar OAuth 2.0',
    ],
    bullets: [
      'Developed a role-based healthcare platform for Patients, Doctors, and Admins with appointment booking, specialist availability, and administrative dashboards.',
      'Integrated Gemini AI to convert clinical consultation notes into structured, patient-friendly care instructions and prescription explanations.',
      'Implemented Google Calendar synchronization and automated appointment reminders.',
      'Built JWT-based authentication and email OTP verification for secure login and password-reset workflows.',
    ],
    architectureSummary:
      'Spring Boot 3 + Java 21 REST core secured with JWT & Email OTP, persisting to PostgreSQL in Docker, with Gemini AI note summarization and Google Calendar OAuth 2.0 event sync.',
    sandboxLabel: 'Clinical AI & Role Simulator',
  },
  {
    id: 'yournav',
    name: 'YourNav',
    tagline: 'CP-SAT Constrained Travel Optimizer with Bilingual Gemini AI',
    category: 'Optimization · Next.js + FastAPI',
    accent: 'cyan',
    stack: [
      'Next.js',
      'TypeScript',
      'FastAPI',
      'Python',
      'Google OR-Tools',
      'Gemini AI',
      'OpenStreetMap API',
      'Pydantic',
      'Tailwind CSS',
    ],
    bullets: [
      'Developed an AI-powered travel planning platform that generates personalized itineraries based on user preferences.',
      'Integrated Gemini AI to generate structured bilingual (Hindi/English) itinerary explanations.',
      'Implemented a preference-based scoring system to rank and filter attractions.',
      'Used Google OR-Tools CP-SAT Solver to optimize daily activities, stays, and travel schedules based on budget and time constraints.',
    ],
    architectureSummary:
      'FastAPI + Pydantic backend scoring OpenStreetMap POIs, solving multi-constraint schedules via Google OR-Tools CP-SAT, and rendering bilingual (HI/EN) explanations in Next.js.',
    sandboxLabel: 'CP-SAT & Bilingual Optimizer',
  },
  {
    id: 'decision-engine',
    name: 'Real-Time Decision & Execution Engine',
    tagline: 'Modular WebSocket Market Ingestion & Risk-Controlled Automation',
    category: 'Real-Time Systems · Python + Linux VPS',
    accent: 'amber',
    stack: ['Python', 'Linux/VPS', 'REST & WebSocket APIs', 'Bash', 'Git'],
    bullets: [
      'Developed a modular Python-based decision engine to process real-time market data and execute rule-based automated actions.',
      'Integrated REST and WebSocket APIs for market data ingestion and system communication.',
      'Implemented signal analysis and risk-control modules using ATR, ADX, swing analysis, and volume-based detection.',
      'Deployed the system on a Linux VPS with process monitoring, automatic restart mechanisms, and logging.',
    ],
    architectureSummary:
      'Asynchronous Python WebSocket + REST ingestion pipeline feeding ATR/ADX/Swing/Volume signal evaluators and risk gates, supervised on Linux VPS with auto-restart and structured logging.',
    sandboxLabel: 'Live Telemetry & Risk Simulator',
  },
];

export const SKILLS: SkillItem[] = [
  // Programming Languages
  { name: 'Java', category: 'Languages', projects: ['caresync'] },
  { name: 'Python', category: 'Languages', projects: ['yournav', 'decision-engine'] },
  { name: 'SQL', category: 'Languages', projects: ['caresync', 'yournav'] },
  // Web Technologies
  { name: 'TypeScript', category: 'Web & APIs', projects: ['caresync', 'yournav'] },
  { name: 'JavaScript', category: 'Web & APIs', projects: ['caresync', 'yournav'] },
  { name: 'React.js', category: 'Web & APIs', projects: ['caresync', 'yournav'] },
  { name: 'Next.js', category: 'Web & APIs', projects: ['yournav'] },
  { name: 'Spring Boot', category: 'Web & APIs', projects: ['caresync'] },
  { name: 'Node.js', category: 'Web & APIs', projects: [] },
  { name: 'REST APIs', category: 'Web & APIs', projects: ['caresync', 'yournav', 'decision-engine'] },
  { name: 'HTML & CSS', category: 'Web & APIs', projects: ['caresync', 'yournav'] },
  // Databases
  { name: 'PostgreSQL', category: 'Databases', projects: ['caresync'] },
  { name: 'MongoDB', category: 'Databases', projects: [] },
  // AI & Data
  { name: 'Gemini AI', category: 'AI & Data', projects: ['caresync', 'yournav'] },
  { name: 'Google OR-Tools', category: 'AI & Data', projects: ['yournav'] },
  { name: 'Pandas', category: 'AI & Data', projects: ['decision-engine'] },
  { name: 'NumPy', category: 'AI & Data', projects: ['decision-engine'] },
  { name: 'Power BI', category: 'AI & Data', projects: [] },
  // Developer Tools
  { name: 'FastAPI', category: 'DevTools', projects: ['yournav'] },
  { name: 'Docker', category: 'DevTools', projects: ['caresync'] },
  { name: 'Git & GitHub', category: 'DevTools', projects: ['caresync', 'yournav', 'decision-engine'] },
  { name: 'Linux / Bash', category: 'DevTools', projects: ['decision-engine'] },
  // Coursework
  { name: 'DSA', category: 'Coursework', projects: ['yournav', 'decision-engine'] },
  { name: 'OOP', category: 'Coursework', projects: ['caresync', 'decision-engine'] },
  { name: 'DBMS', category: 'Coursework', projects: ['caresync'] },
  { name: 'Operating Systems', category: 'Coursework', projects: ['decision-engine'] },
  { name: 'Computer Networks', category: 'Coursework', projects: ['decision-engine'] },
];

export const SOFT_SKILLS = [
  'Communication',
  'Problem Solving',
  'Teamwork',
  'Leadership',
  'Creativity',
  'Conflict Resolution',
];
