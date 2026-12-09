import React from 'react';
import { getProjectById, skillsData } from '../../data/portfolioData';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

const LEVEL_BADGE: Record<string, string> = {
  Expert: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
  Advanced: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30',
  Intermediate: 'bg-amber-500/15 text-amber-200 border-amber-400/30',
  Beginner: 'bg-slate-700/70 text-slate-300 border-slate-600',
};

export const SkillsPanel: React.FC = () => {
  const selectedCategory = useWorkspaceStore((s) => s.selectedSkillCategory);
  const openSkillsCategory = useWorkspaceStore((s) => s.openSkillsCategory);
  const openProject = useWorkspaceStore((s) => s.openProject);

  const sortedCategories = [...skillsData.categories].sort(
    (a, b) => a.priority - b.priority
  );

  const filteredSkills =
    selectedCategory === 'all'
      ? skillsData.skills
      : skillsData.skills.filter((s) => s.category === selectedCategory);

  const activeCategoryMeta = sortedCategories.find((c) => c.id === selectedCategory);

  return (
    <div className="space-y-4">
      <div className="zxc-scroll flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => openSkillsCategory('all')}
          className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
            selectedCategory === 'all'
              ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200'
              : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200'
          }`}
        >
          All ({skillsData.skills.length})
        </button>
        {sortedCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => openSkillsCategory(cat.id)}
            className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              selectedCategory === cat.id
                ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200'
                : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {activeCategoryMeta && (
        <p className="rounded-lg border border-slate-800 bg-slate-900/50 p-3 text-xs text-slate-300">
          {activeCategoryMeta.description}
        </p>
      )}

      <div className="grid grid-cols-1 gap-2.5">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-100">{skill.name}</span>
                {skill.featured && (
                  <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                    CORE
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                {skill.years && (
                  <span className="font-mono text-[11px] text-slate-400">
                    {skill.years}y
                  </span>
                )}
                <span
                  className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                    LEVEL_BADGE[skill.experienceLevel] ?? LEVEL_BADGE.Beginner
                  }`}
                >
                  {skill.experienceLevel}
                </span>
              </div>
            </div>

            {skill.description && (
              <p className="mt-1.5 text-xs text-slate-400">{skill.description}</p>
            )}

            {skill.relatedProjects && skill.relatedProjects.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {skill.relatedProjects.map((pid) => {
                  const proj = getProjectById(pid);
                  if (!proj) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => openProject(pid)}
                      className="rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[11px] text-sky-300 hover:border-sky-400/50"
                    >
                      {proj.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
