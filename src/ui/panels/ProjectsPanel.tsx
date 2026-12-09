import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, FolderGit2, Shield } from 'lucide-react';
import { formatPeriod, projectsData } from '../../data/portfolioData';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

export const ProjectsPanel: React.FC = () => {
  const selectedProjectId = useWorkspaceStore((s) => s.selectedProjectId);
  const openProject = useWorkspaceStore((s) => s.openProject);
  const [filterMode, setFilterMode] = useState<'all' | 'featured'>('all');

  const visibleProjects = useMemo(() => {
    if (filterMode === 'featured') {
      return projectsData.filter((p) => p.featured);
    }
    return projectsData;
  }, [filterMode]);

  const activeIndex = Math.max(
    0,
    visibleProjects.findIndex((p) => p.id === selectedProjectId)
  );
  const project = visibleProjects[activeIndex] ?? visibleProjects[0];

  const handleStep = (dir: -1 | 1) => {
    if (!visibleProjects.length) return;
    const nextIdx = (activeIndex + dir + visibleProjects.length) % visibleProjects.length;
    openProject(visibleProjects[nextIdx].id);
  };

  if (!project) return null;

  return (
    <div className="space-y-4">
      {/* Filter & Counter Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-slate-700 bg-slate-900/70 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              filterMode === 'all'
                ? 'bg-cyan-500/20 text-cyan-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({projectsData.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('featured')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              filterMode === 'featured'
                ? 'bg-cyan-500/20 text-cyan-200'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Featured ({projectsData.filter((p) => p.featured).length})
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous project"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[3.2rem] text-center font-mono text-xs text-slate-400">
            {activeIndex + 1} / {visibleProjects.length}
          </span>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next project"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Project Selector Strip */}
      <div className="zxc-scroll flex gap-1.5 overflow-x-auto pb-1">
        {visibleProjects.map((item) => {
          const isCurrent = item.id === project.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openProject(item.id)}
              className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${
                isCurrent
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-100'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:text-slate-200'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Selected Project Case Study Card */}
      <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/75 p-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
              {project.category}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                project.status === 'Active'
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'bg-slate-700/70 text-slate-300'
              }`}
            >
              {project.status}
            </span>
            {project.featured && (
              <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                Featured
              </span>
            )}
          </div>

          <h3 className="text-lg font-bold text-slate-100">{project.title}</h3>
          <p className="text-xs text-slate-400">
            {project.role} • {project.company} •{' '}
            {formatPeriod(project.period.start, project.period.end)}
          </p>

          {project.client === 'Confidential' && (
            <p className="inline-flex items-center gap-1 text-[11px] text-amber-300/90">
              <Shield className="h-3 w-3" /> Client: Confidential (Enterprise Project)
            </p>
          )}
        </div>

        <p className="text-sm leading-relaxed text-slate-200">{project.summary}</p>

        {project.description && (
          <p className="text-xs leading-relaxed text-slate-400">{project.description}</p>
        )}

        {/* Highlights */}
        {project.highlights.length > 0 && (
          <div>
            <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Key Highlights
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-1 text-xs text-emerald-200"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Responsibilities */}
        {project.responsibilities && project.responsibilities.length > 0 && (
          <div>
            <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Role & Contributions
            </h4>
            <ul className="space-y-1 text-xs text-slate-300">
              {project.responsibilities.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Technologies */}
        <div>
          <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Technologies
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-700 bg-slate-800/90 px-2 py-0.5 font-mono text-[11px] text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        {(project.repoUrl || project.liveUrl) && (
          <div className="flex flex-wrap gap-2 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/20 px-3 py-2 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 hover:bg-cyan-500/30"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
