import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { useWorkspaceStore } from '../store/useWorkspaceStore';

export const LoadingScreen: React.FC = () => {
  const entered = useWorkspaceStore((s) => s.entered);
  const setEntered = useWorkspaceStore((s) => s.setEntered);
  const sceneReady = useWorkspaceStore((s) => s.sceneReady);
  const setMode2D = useWorkspaceStore((s) => s.setMode2D);

  if (entered) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/86 p-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-2xl border border-slate-700/70 bg-slate-900/95 p-6 shadow-2xl sm:p-7">
        <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400">
          zxc.dev
        </span>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {profileData.personal.displayName}
        </h1>
        <p className="mt-1 text-sm font-medium text-slate-300">
          {profileData.personal.title} • {profileData.professionalProfile.currentCompany}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
          {profileData.personal.headline}
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => setEntered(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 active:scale-[0.99]"
          >
            {sceneReady ? 'Enter Workspace' : 'Loading Workspace...'}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setMode2D(true);
              setEntered(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-slate-500"
          >
            <BookOpen className="h-4 w-4" />
            2D View
          </button>
        </div>
      </div>
    </div>
  );
};
