import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { WORKSPACE_STATIONS } from '../../data/portfolioData';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { AboutPanel } from './AboutPanel';
import { ProjectsPanel } from './ProjectsPanel';
import { SkillsPanel } from './SkillsPanel';
import { ExperiencePanel } from './ExperiencePanel';
import { CredentialsPanel } from './CredentialsPanel';
import { FuturePanel } from './FuturePanel';
import { ContactPanel } from './ContactPanel';

export const PanelContainer: React.FC = () => {
  const activeStation = useWorkspaceStore((s) => s.activeStation);
  const closePanel = useWorkspaceStore((s) => s.closePanel);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeStation) {
        closePanel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStation, closePanel]);

  if (!activeStation || activeStation === 'overview') return null;

  const meta = WORKSPACE_STATIONS[activeStation];

  return (
    <aside
      aria-label={meta.label}
      className="pointer-events-auto fixed inset-x-2 bottom-16 z-30 flex max-h-[68dvh] flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/92 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:bottom-20 sm:right-4 sm:top-16 sm:max-h-none sm:w-[440px]"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-slate-800 px-4 py-3">
        <div className="min-w-0">
          <p
            className="font-mono text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: meta.accentColor }}
          >
            {meta.shortLabel}
          </p>
          <h2 className="truncate text-base font-bold text-slate-100">{meta.label}</h2>
          <p className="truncate text-xs text-slate-400">{meta.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={closePanel}
          aria-label="Close panel"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-cyan-400/60 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="zxc-scroll flex-1 overflow-y-auto p-4">
        {activeStation === 'about' && <AboutPanel />}
        {activeStation === 'projects' && <ProjectsPanel />}
        {activeStation === 'skills' && <SkillsPanel />}
        {activeStation === 'experience' && <ExperiencePanel />}
        {activeStation === 'credentials' && <CredentialsPanel />}
        {activeStation === 'future' && <FuturePanel />}
        {activeStation === 'contact' && <ContactPanel />}
      </div>
    </aside>
  );
};
