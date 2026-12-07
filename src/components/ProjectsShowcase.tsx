import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, ChevronUp, Code2, Sparkles } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ProjectCardData {
  id: 'caresync' | 'yournav' | 'decision-engine';
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  interactiveNote: string;
}

const PROJECTS_LIST: ProjectCardData[] = [
  {
    id: 'caresync',
    number: '01',
    title: 'CareSync · AI Healthcare Platform',
    subtitle: 'Role-Based Clinical Sync & Gemini AI Care Plans',
    description:
      'A role-based healthcare platform for Patients, Doctors, and Admins with appointment booking, specialist availability, and automated clinical note simplification.',
    highlights: [
      'Role-based dashboards for Patients, Doctors, and Admins',
      'Gemini AI converts clinical consultation notes into patient-friendly care & prescription guides',
      'Google Calendar OAuth 2.0 synchronization with automated appointment reminders',
      'JWT-based authentication and email OTP verification for secure login & password reset',
    ],
    techStack: [
      'Java 21',
      'Spring Boot',
      'React.js',
      'TypeScript',
      'PostgreSQL',
      'Docker',
      'Gemini AI',
      'Google Calendar OAuth 2.0',
    ],
    interactiveNote:
      'CareSync pipeline: Doctor submits shorthand notes → Spring Boot REST API authenticates via JWT → Gemini AI structures care instructions → PostgreSQL + Google Calendar OAuth syncs reminders.',
  },
  {
    id: 'yournav',
    number: '02',
    title: 'YourNav · AI Travel & Route Optimizer',
    subtitle: 'Constraint-Satisfied Itineraries via Google OR-Tools CP-SAT',
    description:
      'An AI-powered travel planning platform that scores attractions by user preference and solves multi-constraint daily itineraries within budget and time limits.',
    highlights: [
      'Preference-based attraction scoring system to rank and filter destinations',
      'Google OR-Tools CP-SAT Solver optimizes daily activities, stays, and travel schedules',
      'Gemini AI generates structured bilingual (Hindi / English) itinerary explanations',
      'Real-world POI coordinates and spatial routing powered by OpenStreetMap API',
    ],
    techStack: [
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
    interactiveNote:
      'YourNav solver flow: User budget + time constraints → FastAPI + Pydantic validation → Google OR-Tools CP-SAT computes optimal schedule → Gemini AI writes structured explanations.',
  },
  {
    id: 'decision-engine',
    number: '03',
    title: 'Real-Time Decision & Execution Engine',
    subtitle: 'Modular WebSocket Ingestion & Risk-Controlled Automation',
    description:
      'A modular Python-based decision engine that ingests real-time market streams, evaluates technical signals, and executes rule-based automated actions on a Linux VPS.',
    highlights: [
      'REST and WebSocket API integration for low-latency market data ingestion',
      'Signal analysis and risk-control modules using ATR, ADX, swing analysis, and volume detection',
      'Rule-based automated execution pipeline with strict volatility gating',
      'Deployed on Linux VPS with process monitoring, automatic restart mechanisms, and logging',
    ],
    techStack: ['Python', 'Linux / VPS', 'REST APIs', 'WebSockets', 'Bash', 'Git'],
    interactiveNote:
      'Engine loop: WebSocket tick stream → ATR/ADX/Swing/Volume signal evaluator → Risk-control gate → Automated rule execution & systemd auto-restart logging.',
  },
];

export function ProjectsShowcase() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="projects" className="scroll-mt-24 space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-3 max-w-2xl mx-auto"
      >
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Featured Projects
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 font-light">
          Production-minded systems demonstrating backend depth, applied AI, and real-time engineering.
        </p>
      </motion.div>

      <div className="space-y-8">
        {PROJECTS_LIST.map((project, idx) => {
          const isExpanded = expandedId === project.id;
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="apple-glass rounded-2xl p-6 sm:p-8 transition-all"
            >
              {/* Card Top Row */}
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-xs font-semibold text-zinc-400">
                  {project.number}
                </span>
                <div className="h-px flex-1 bg-white/[0.08]" />
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-pill inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-zinc-200 transition hover:border-white/35 hover:text-white"
                >
                  <Code2 className="h-3.5 w-3.5 text-zinc-300" />
                  <span>Source Code</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    {/* Project Name highlighted in dark orange */}
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-orange-400">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-zinc-400">{project.subtitle}</p>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                    {project.description}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed"
                      >
                        <Check className="h-4 w-4 text-zinc-300 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Apple Liquid-Glass TECH STACK Box (Technologies highlighted in dark orange) */}
                <div className="lg:col-span-5 apple-glass rounded-xl p-5 space-y-3">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-orange-500/30 bg-orange-500/[0.08] px-2.5 py-1 text-xs text-orange-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    className="apple-pill mt-2 inline-flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-zinc-200 transition hover:border-white/30 hover:text-white"
                  >
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-zinc-300" />
                      How it works under the hood
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5 text-white" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="rounded-lg border border-white/15 bg-black/50 p-3 font-mono text-[11px] text-zinc-300 leading-relaxed">
                          {project.interactiveNote}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
