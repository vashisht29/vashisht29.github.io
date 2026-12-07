import { Download, Printer, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111113] p-6 sm:p-8 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-xs text-[#e07a22]">RESUME // HARSH VASHISHT</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#e07a22] px-3 py-1.5 text-xs font-medium text-black transition hover:bg-[#f08b33]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white"
              aria-label="Close resume"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div id="printable-resume" className="space-y-6 text-sm text-zinc-300">
          <div className="border-b border-white/10 pb-4">
            <h2 className="font-display text-2xl font-bold text-white">{PORTFOLIO_PROFILE.name}</h2>
            <p className="mt-1 font-mono text-xs text-zinc-400">
              {PORTFOLIO_PROFILE.phone} · {PORTFOLIO_PROFILE.email} · {PORTFOLIO_PROFILE.githubLabel}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#e07a22] mb-2">Education</h3>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between">
                <div>
                  <strong className="text-white">Vellore Institute of Technology</strong> — Master of Computer Applications
                </div>
                <span className="text-zinc-400">Pursuing</span>
              </div>
              <div className="flex justify-between">
                <div>
                  <strong className="text-white">Maharshi Dayanand University</strong> — Bachelor of Computer Applications
                </div>
                <span className="text-zinc-400">2024 – 2026</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#e07a22] mb-2">Projects</h3>
            <div className="space-y-3 text-xs leading-relaxed">
              <div>
                <strong className="text-white">CareSync</strong>{' '}
                <span className="text-zinc-400">
                  | Java 21, Spring Boot, React.js, TypeScript, PostgreSQL, Docker, Gemini AI, Google Calendar OAuth 2.0
                </span>
                <ul className="mt-1 list-disc pl-5 text-zinc-300 space-y-0.5">
                  <li>Role-based healthcare platform for Patients, Doctors, and Admins with appointment booking and dashboards.</li>
                  <li>Gemini AI integration to convert clinical notes into structured care instructions and prescription explanations.</li>
                  <li>Google Calendar synchronization, automated reminders, JWT auth, and email OTP verification.</li>
                </ul>
              </div>

              <div>
                <strong className="text-white">YourNav</strong>{' '}
                <span className="text-zinc-400">
                  | Next.js, TypeScript, FastAPI, Python, Google OR-Tools, Gemini AI, OpenStreetMap API, Pydantic, Tailwind CSS
                </span>
                <ul className="mt-1 list-disc pl-5 text-zinc-300 space-y-0.5">
                  <li>AI-powered travel planning platform with preference-based attraction scoring and personalized itineraries.</li>
                  <li>Google OR-Tools CP-SAT Solver to optimize daily activities, stays, and schedules under budget/time limits.</li>
                </ul>
              </div>

              <div>
                <strong className="text-white">Real-Time Decision & Execution Engine</strong>{' '}
                <span className="text-zinc-400">| Python, Linux/VPS, REST & WebSocket APIs, Bash, Git</span>
                <ul className="mt-1 list-disc pl-5 text-zinc-300 space-y-0.5">
                  <li>Modular Python decision engine ingesting real-time market data via REST & WebSocket APIs.</li>
                  <li>Signal analysis & risk-control modules using ATR, ADX, swing analysis, and volume detection on Linux VPS.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#e07a22] mb-2">Technical Skills</h3>
            <div className="space-y-1 text-xs text-zinc-300">
              <p><strong className="text-white">Languages:</strong> Java, Python, SQL</p>
              <p><strong className="text-white">Web:</strong> HTML, CSS, JavaScript, React.js, Node.js, Spring Boot, REST APIs</p>
              <p><strong className="text-white">Databases & AI:</strong> PostgreSQL, MongoDB, Gemini AI, Pandas, NumPy, Power BI</p>
              <p><strong className="text-white">Tools & Core CS:</strong> Git, GitHub, Docker, FastAPI, DSA, OOP, DBMS, OS, Computer Networks</p>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-white/10 text-[11px] text-zinc-500">
            <span>Use &quot;Print / Save PDF&quot; above to download a clean PDF copy.</span>
            <span className="inline-flex items-center gap-1 text-[#e07a22]">
              <Download className="h-3 w-3" /> Ready
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
