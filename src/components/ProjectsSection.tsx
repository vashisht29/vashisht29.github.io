import { ChevronDown, ChevronUp, Cpu, Layers, PlayCircle } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/resumeData';
import { CareSyncSandbox } from './sandboxes/CareSyncSandbox';
import { YourNavSandbox } from './sandboxes/YourNavSandbox';
import { DecisionEngineSandbox } from './sandboxes/DecisionEngineSandbox';

interface ProjectsSectionProps {
  activeSandbox: ProjectItem['id'] | null;
  onToggleSandbox: (id: ProjectItem['id']) => void;
  highlightedProject: ProjectItem['id'] | null;
}

export function ProjectsSection({
  activeSandbox,
  onToggleSandbox,
  highlightedProject,
}: ProjectsSectionProps) {
  const accentClasses = (accent: ProjectItem['accent'], isHighlighted: boolean) => {
    const ring = isHighlighted ? 'ring-2 ring-offset-2 ring-offset-[#07090d]' : '';
    switch (accent) {
      case 'emerald':
        return {
          border: `border-emerald-500/30 hover:border-emerald-400/50 ${ring} ${isHighlighted ? 'ring-emerald-400' : ''}`,
          badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
          btn: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25',
          dot: 'bg-emerald-400',
        };
      case 'cyan':
        return {
          border: `border-cyan-500/30 hover:border-cyan-400/50 ${ring} ${isHighlighted ? 'ring-cyan-400' : ''}`,
          badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
          btn: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/25',
          dot: 'bg-cyan-400',
        };
      case 'amber':
        return {
          border: `border-amber-500/30 hover:border-amber-400/50 ${ring} ${isHighlighted ? 'ring-amber-400' : ''}`,
          badge: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
          btn: 'bg-amber-500/15 text-amber-300 border-amber-500/40 hover:bg-amber-500/25',
          dot: 'bg-amber-400',
        };
    }
  };

  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400">
            <Cpu className="h-3.5 w-3.5" />
            01 // Interactive Systems
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured Architectures
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          Every project below includes a live interactive sandbox so you can test its core workflow directly in the browser.
        </p>
      </div>

      <div className="space-y-6">
        {PROJECTS.map((project, idx) => {
          const isOpen = activeSandbox === project.id;
          const isHighlighted = highlightedProject === project.id;
          const styles = accentClasses(project.accent, isHighlighted);

          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className={`scroll-mt-28 rounded-2xl border bg-[#0c111a]/90 p-5 sm:p-7 transition-all duration-300 ${styles.border}`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-slate-500">0{idx + 1}</span>
                    <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${styles.badge}`}>
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300">{project.tagline}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSandbox(project.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${styles.btn}`}
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>{isOpen ? 'Hide Interactive Sandbox' : `Launch ${project.sandboxLabel}`}</span>
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
              </div>

              {/* Architecture Summary Strip */}
              <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#080c13] px-4 py-3 flex items-start gap-2.5">
                <Layers className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                <p className="font-mono text-xs text-slate-300 leading-relaxed">
                  {project.architectureSummary}
                </p>
              </div>

              {/* Bullet Points */}
              <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {project.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                    <span className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${styles.dot}`} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Expandable Interactive Sandbox */}
              {isOpen && (
                <div className="mt-6 pt-5 border-t border-slate-800/80">
                  {project.id === 'caresync' && <CareSyncSandbox />}
                  {project.id === 'yournav' && <YourNavSandbox />}
                  {project.id === 'decision-engine' && <DecisionEngineSandbox />}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
