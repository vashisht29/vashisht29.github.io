import { useEffect, useState } from 'react';
import {
  Command,
  Copy,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenSandbox: (projectId: 'caresync' | 'yournav' | 'decision-engine') => void;
  onCopy: (label: string, value: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenSandbox,
  onCopy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const actions = [
    {
      id: 'nav-hero',
      group: 'Navigate',
      label: 'Go to System Overview (Hero)',
      icon: Terminal,
      run: () => onNavigate('hero'),
    },
    {
      id: 'nav-projects',
      group: 'Navigate',
      label: 'Go to Featured Systems & Sandboxes',
      icon: FolderGit2,
      run: () => onNavigate('projects'),
    },
    {
      id: 'nav-skills',
      group: 'Navigate',
      label: 'Go to Technical Skills Matrix',
      icon: Layers,
      run: () => onNavigate('skills'),
    },
    {
      id: 'nav-education',
      group: 'Navigate',
      label: 'Go to Education & Contact',
      icon: GraduationCap,
      run: () => onNavigate('education'),
    },
    {
      id: 'sb-caresync',
      group: 'Interactive Sandboxes',
      label: 'Launch CareSync — Clinical AI Simulator',
      icon: Command,
      run: () => onOpenSandbox('caresync'),
    },
    {
      id: 'sb-yournav',
      group: 'Interactive Sandboxes',
      label: 'Launch YourNav — CP-SAT & Bilingual Optimizer',
      icon: Command,
      run: () => onOpenSandbox('yournav'),
    },
    {
      id: 'sb-engine',
      group: 'Interactive Sandboxes',
      label: 'Launch Decision Engine — Live WebSocket Telemetry',
      icon: Command,
      run: () => onOpenSandbox('decision-engine'),
    },
    {
      id: 'copy-email',
      group: 'Quick Actions',
      label: `Copy Email (${PROFILE.email})`,
      icon: Copy,
      run: () => onCopy('Email', PROFILE.email),
    },
    {
      id: 'copy-phone',
      group: 'Quick Actions',
      label: `Copy Phone (${PROFILE.phone})`,
      icon: Mail,
      run: () => onCopy('Phone', PROFILE.phone),
    },
    {
      id: 'open-github',
      group: 'Quick Actions',
      label: `Open GitHub (${PROFILE.githubHandle})`,
      icon: ExternalLink,
      run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 pt-24 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1117] shadow-2xl shadow-emerald-950/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-emerald-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project sandbox, or section..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">No matching commands.</p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-emerald-500/10 hover:text-emerald-300"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-slate-400" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{item.group}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#090c11] px-4 py-2 text-[11px] font-mono text-slate-500">
          <span>Click an action to execute</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
