import React from 'react';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { educationData } from '../../data/portfolioData';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

export const CredentialsPanel: React.FC = () => {
  const openProject = useWorkspaceStore((s) => s.openProject);
  const ordered = [...educationData].reverse();

  return (
    <div className="space-y-4">
      {ordered.map((edu) => (
        <div
          key={edu.id}
          className="rounded-xl border border-slate-800 bg-slate-900/75 p-4 space-y-3"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <div>
                <h3 className="text-base font-bold text-slate-100">{edu.program}</h3>
                <p className="text-xs font-medium text-amber-300">
                  {edu.institution} • {edu.level}
                </p>
                {edu.specialization && (
                  <p className="mt-0.5 text-xs text-slate-400">
                    Specialization: {edu.specialization}
                  </p>
                )}
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-slate-800 px-2.5 py-0.5 font-mono text-xs text-slate-300">
              {edu.startYear}–{edu.endYear}
            </span>
          </div>

          {edu.description && (
            <p className="text-xs leading-relaxed text-slate-300">{edu.description}</p>
          )}

          {edu.honors && edu.honors.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {edu.honors.map((honor) => (
                <span
                  key={honor}
                  className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-200"
                >
                  <Award className="h-3.5 w-3.5" />
                  {honor}
                </span>
              ))}
            </div>
          )}

          {edu.awards.length > 0 && (
            <div className="space-y-1.5">
              {edu.awards.map((award) => (
                <div
                  key={`${award.title}-${award.event}`}
                  className="flex items-center justify-between rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-emerald-200">{award.title}</span>
                  <span className="text-emerald-300/80">{award.event}</span>
                </div>
              ))}
            </div>
          )}

          {edu.thesis && (
            <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
                Capstone Thesis
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {edu.thesis.title}
              </p>
              <button
                type="button"
                onClick={() => openProject(edu.thesis!.projectId)}
                className="mt-2 inline-flex items-center rounded-md bg-cyan-500/20 px-2.5 py-1 text-xs font-medium text-cyan-200 hover:bg-cyan-500/30"
              >
                Inspect Pharma-Mediko Case Study →
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
