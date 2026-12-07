import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Sparkles } from 'lucide-react';
import { EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/resumeData';

interface LogEntry {
  id: number;
  command?: string;
  lines: { text: string; tone?: 'muted' | 'emerald' | 'cyan' | 'amber' | 'default' }[];
}

const INITIAL_LOGS: LogEntry[] = [
  {
    id: 1,
    lines: [
      { text: 'harsh@vit-systems:~$ ./boot_portfolio.sh --interactive', tone: 'muted' },
      { text: '[OK] Loaded 3 production architectures (CareSync, YourNav, DecisionEngine)', tone: 'emerald' },
      { text: '[OK] VIT MCA CGPA: 8.8 | Status: Open to SWE / AI / Backend roles', tone: 'cyan' },
      { text: 'Type "help" or click a quick command below to inspect.', tone: 'muted' },
    ],
  },
];

const QUICK_COMMANDS = ['whoami', 'projects', 'skills', 'education', 'contact', 'clear'];

interface HeroTerminalProps {
  onJumpToProject: (id: 'caresync' | 'yournav' | 'decision-engine') => void;
}

export function HeroTerminal({ onJumpToProject }: HeroTerminalProps) {
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLogs([]);
      return;
    }

    let responseLines: LogEntry['lines'] = [];

    switch (cmd) {
      case 'help':
        responseLines = [
          { text: 'Available commands:', tone: 'cyan' },
          { text: '  whoami     -> Profile summary & current focus', tone: 'default' },
          { text: '  projects   -> List flagship builds (CareSync, YourNav, DecisionEngine)', tone: 'default' },
          { text: '  skills     -> Core languages, frameworks & AI stack', tone: 'default' },
          { text: '  education  -> VIT (MCA) & MDU (BCA) records', tone: 'default' },
          { text: '  contact    -> Email, phone & GitHub handle', tone: 'default' },
          { text: '  ping       -> Check system readiness', tone: 'default' },
          { text: '  clear      -> Reset terminal output', tone: 'default' },
        ];
        break;
      case 'whoami':
        responseLines = [
          { text: `${PROFILE.name} — ${PROFILE.role}`, tone: 'emerald' },
          { text: PROFILE.headline, tone: 'default' },
        ];
        break;
      case 'projects':
        responseLines = PROJECTS.map((p, idx) => ({
          text: `0${idx + 1}. ${p.name} [${p.stack.slice(0, 4).join(', ')}]`,
          tone: idx === 0 ? 'emerald' : idx === 1 ? 'cyan' : 'amber',
        }));
        responseLines.push({
          text: 'Tip: Scroll down or click a project card to launch its live interactive sandbox.',
          tone: 'muted',
        });
        break;
      case 'skills': {
        const langs = SKILLS.filter((s) => s.category === 'Languages').map((s) => s.name).join(', ');
        const web = SKILLS.filter((s) => s.category === 'Web & APIs').map((s) => s.name).join(', ');
        const ai = SKILLS.filter((s) => s.category === 'AI & Data').map((s) => s.name).join(', ');
        responseLines = [
          { text: `Languages : ${langs}`, tone: 'emerald' },
          { text: `Web/APIs  : ${web}`, tone: 'cyan' },
          { text: `AI & Data : ${ai}`, tone: 'amber' },
        ];
        break;
      }
      case 'education':
        responseLines = EDUCATION.map((e) => ({
          text: `• ${e.institution} — ${e.degree} (${e.period}) | ${e.metric}`,
          tone: 'default',
        }));
        break;
      case 'contact':
        responseLines = [
          { text: `Email  : ${PROFILE.email}`, tone: 'emerald' },
          { text: `Phone  : ${PROFILE.phone}`, tone: 'cyan' },
          { text: `GitHub : ${PROFILE.githubHandle}`, tone: 'default' },
        ];
        break;
      case 'ping':
        responseLines = [
          { text: 'PONG! Latency: 12ms | Coffee Level: Optimal | Ready to ship.', tone: 'emerald' },
        ];
        break;
      case 'caresync':
      case 'yournav':
      case 'decision-engine':
        onJumpToProject(cmd);
        responseLines = [{ text: `Opening ${cmd} interactive sandbox...`, tone: 'emerald' }];
        break;
      default:
        responseLines = [
          { text: `Command not found: "${cmd}". Type "help" for available commands.`, tone: 'amber' },
        ];
    }

    setLogs((prev) => [...prev, { id: Date.now(), command: cmd, lines: responseLines }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const toneClass = (tone?: string) => {
    switch (tone) {
      case 'emerald':
        return 'text-emerald-400';
      case 'cyan':
        return 'text-cyan-400';
      case 'amber':
        return 'text-amber-300';
      case 'muted':
        return 'text-slate-400';
      default:
        return 'text-slate-200';
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0b0f17]/95 shadow-2xl shadow-emerald-950/20 backdrop-blur">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0e131d] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" />
            harsh-cli — interactive
          </span>
        </div>
        <span className="flex items-center gap-1 font-mono text-[11px] text-emerald-400">
          <Sparkles className="h-3 w-3" />
          LIVE SHELL
        </span>
      </div>

      {/* Output area */}
      <div
        ref={scrollRef}
        className="h-60 overflow-y-auto p-4 font-mono text-xs leading-relaxed space-y-2.5"
      >
        {logs.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.command && (
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-emerald-400">❯</span>
                <span className="text-slate-100">{entry.command}</span>
              </div>
            )}
            {entry.lines.map((line, i) => (
              <div key={i} className={`${toneClass(line.tone)} pl-0.5 break-words`}>
                {line.text}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Quick chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/70 bg-[#090d14] px-4 py-2">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
          Run:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="rounded-md border border-slate-800 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-300 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Input prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800/80 bg-[#070a10] px-4 py-2.5 font-mono text-xs"
      >
        <span className="text-emerald-400 font-semibold">❯</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Type a command (e.g. "projects", "skills", "ping")...'
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
        />
      </form>
    </div>
  );
}
