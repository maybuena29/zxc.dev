import React from 'react';
import { futureData } from '../../data/portfolioData';

export const FuturePanel: React.FC = () => {
  return (
    <div className="space-y-3">
      {futureData.goals.map((goal) => (
        <div
          key={goal.title}
          className="rounded-xl border border-slate-800 bg-slate-900/75 p-4 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-100">{goal.title}</h3>
            <div className="flex items-center gap-1.5">
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] uppercase text-pink-300">
                {goal.category}
              </span>
              <span className="rounded bg-pink-500/15 px-2 py-0.5 font-mono text-[11px] text-pink-200">
                {goal.timeframe}
              </span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-300">{goal.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {goal.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 font-mono text-[11px] text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
