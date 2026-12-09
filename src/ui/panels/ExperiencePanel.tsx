import React, { useState } from 'react';
import { experienceData, formatPeriod, getProjectById, timelineData } from '../../data/portfolioData';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

export const ExperiencePanel: React.FC = () => {
  const [tab, setTab] = useState<'experience' | 'timeline'>('experience');
  const openProject = useWorkspaceStore((s) => s.openProject);

  const orderedExp = [...experienceData].reverse();

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-lg border border-slate-700 bg-slate-900/70 p-0.5 text-xs">
        <button
          type="button"
          onClick={() => setTab('experience')}
          className={`rounded-md px-3 py-1.5 font-medium transition ${
            tab === 'experience'
              ? 'bg-violet-500/20 text-violet-200'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Work Experience ({experienceData.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('timeline')}
          className={`rounded-md px-3 py-1.5 font-medium transition ${
            tab === 'timeline'
              ? 'bg-violet-500/20 text-violet-200'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Full Timeline ({timelineData.length})
        </button>
      </div>

      {tab === 'experience' ? (
        <div className="space-y-3">
          {orderedExp.map((exp) => (
            <div
              key={exp.id}
              className="rounded-xl border border-slate-800 bg-slate-900/75 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-100">{exp.position}</h3>
                  <p className="text-xs font-medium text-violet-300">
                    {exp.company} • {exp.employmentType}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                    exp.current
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {formatPeriod(exp.start, exp.end)}
                </span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{exp.summary}</p>

              <div className="mt-3">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Responsibilities
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.responsibilities.map((r) => (
                    <span
                      key={r}
                      className="rounded border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-300"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Stack
                </p>
                <div className="flex flex-wrap gap-1">
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-violet-500/10 px-2 py-0.5 font-mono text-[11px] text-violet-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {exp.projects.length > 0 && (
                <div className="mt-3">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Key Systems Built
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.projects.map((pid) => {
                      const proj = getProjectById(pid);
                      if (!proj) return null;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => openProject(pid)}
                          className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 text-[11px] font-medium text-cyan-200 hover:bg-cyan-500/20"
                        >
                          {proj.title} →
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="relative space-y-3 border-l border-violet-500/30 pl-4">
          {timelineData.map((item) => (
            <div
              key={item.id}
              className="relative rounded-xl border border-slate-800 bg-slate-900/70 p-3"
            >
              <span className="absolute -left-[21px] top-4 h-2.5 w-2.5 rounded-full bg-violet-400 ring-4 ring-slate-950" />
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-violet-300">
                  {item.year}
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wider text-slate-400">
                  {item.type}
                </span>
              </div>
              <h4 className="mt-1 text-sm font-semibold text-slate-100">{item.title}</h4>
              {item.organization && (
                <p className="text-xs text-slate-400">{item.organization}</p>
              )}
              <p className="mt-1 text-xs text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
