import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { PROJECTS, SKILLS, type ProjectItem, type SkillItem } from '../data/resumeData';

type FilterCategory = 'All' | SkillItem['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Languages',
  'Web & APIs',
  'Databases',
  'AI & Data',
  'DevTools',
  'Coursework',
];

interface SkillsMatrixProps {
  onSelectProject: (id: ProjectItem['id']) => void;
}

export function SkillsMatrix({ onSelectProject }: SkillsMatrixProps) {
  const [category, setCategory] = useState<FilterCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const visibleSkills =
    category === 'All' ? SKILLS : SKILLS.filter((s) => s.category === category);

  const activeSkillObj = SKILLS.find((s) => s.name === selectedSkill);

  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-cyan-400">
            <Code2 className="h-3.5 w-3.5" />
            02 // Technical Stack
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Skills & CS Foundations
          </h2>
        </div>
        <p className="text-sm text-slate-400 max-w-md">
          Filter by domain or click any skill to inspect which production systems use it.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              category === cat
                ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300'
                : 'border-slate-800 bg-[#0c111a] text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {visibleSkills.map((skill) => {
          const isSelected = selectedSkill === skill.name;
          return (
            <button
              key={skill.name}
              type="button"
              onClick={() => setSelectedSkill(isSelected ? null : skill.name)}
              className={`group rounded-xl border p-3.5 text-left transition ${
                isSelected
                  ? 'border-cyan-400/60 bg-cyan-500/10 shadow-lg shadow-cyan-950/30'
                  : 'border-slate-800/90 bg-[#0c111a]/80 hover:border-slate-700 hover:bg-[#101724]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-sm text-slate-100 group-hover:text-white">
                  {skill.name}
                </span>
                {skill.projects.length > 0 && (
                  <span className="font-mono text-[10px] rounded bg-slate-800/90 px-1.5 py-0.5 text-cyan-300">
                    {skill.projects.length}p
                  </span>
                )}
              </div>
              <span className="mt-1 block font-mono text-[11px] text-slate-500">
                {skill.category}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Skill Inspector Bar */}
      {activeSkillObj && (
        <div className="rounded-xl border border-cyan-500/30 bg-[#0a1019] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-slate-200">
            <span className="font-mono text-cyan-300 font-semibold">{activeSkillObj.name}</span>{' '}
            {activeSkillObj.projects.length > 0
              ? 'is actively applied in:'
              : 'is part of core engineering toolkit & coursework.'}
          </div>
          {activeSkillObj.projects.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activeSkillObj.projects.map((pid) => {
                const proj = PROJECTS.find((p) => p.id === pid);
                if (!proj) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => onSelectProject(pid)}
                    className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300 hover:bg-cyan-500/20"
                  >
                    Inspect {proj.name} →
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
