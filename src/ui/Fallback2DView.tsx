import React, { useState } from 'react';
import { Box, Eye } from 'lucide-react';
import { profileData, projectsData, skillsData } from '../data/portfolioData';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { AboutPanel } from './panels/AboutPanel';
import { ProjectsPanel } from './panels/ProjectsPanel';
import { SkillsPanel } from './panels/SkillsPanel';
import { ExperiencePanel } from './panels/ExperiencePanel';
import { CredentialsPanel } from './panels/CredentialsPanel';
import { FuturePanel } from './panels/FuturePanel';
import { ContactPanel } from './panels/ContactPanel';

type SectionKey =
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'credentials'
  | 'future'
  | 'contact';

const SECTIONS: Array<{ key: SectionKey; label: string }> = [
  { key: 'about', label: 'About' },
  { key: 'projects', label: `Projects (${projectsData.length})` },
  { key: 'skills', label: `Skills (${skillsData.skills.length})` },
  { key: 'experience', label: 'Career' },
  { key: 'credentials', label: 'Awards' },
  { key: 'future', label: 'R&D' },
  { key: 'contact', label: 'Contact & CV' },
];

/**
 * Accessible non-WebGL / 2D Reader Mode view.
 * Automatically shown if WebGL fails or toggled by visitors who prefer direct reading.
 */
export const Fallback2DView: React.FC = () => {
  const webglError = useWorkspaceStore((s) => s.webglError);
  const setMode2D = useWorkspaceStore((s) => s.setMode2D);
  const [section, setSection] = useState<SectionKey>('about');

  return (
    <div className="zxc-scroll h-full w-full overflow-y-auto bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-cyan-400">
              zxc.dev
            </p>
            <h1 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">
              {profileData.personal.displayName} — {profileData.personal.title}
            </h1>
          </div>

          {!webglError && (
            <button
              type="button"
              onClick={() => setMode2D(false)}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300"
            >
              <Box className="h-4 w-4" />
              3D Workspace
            </button>
          )}
        </header>

        {webglError && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            <Eye className="h-4 w-4 shrink-0" />
            <span>{webglError}</span>
          </div>
        )}

        <nav
          aria-label="Portfolio sections"
          className="zxc-scroll mt-4 flex gap-1.5 overflow-x-auto pb-2"
        >
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setSection(s.key)}
              className={`shrink-0 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                section === s.key
                  ? 'bg-cyan-400 text-slate-950'
                  : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <main className="mt-4 pb-10">
          {section === 'about' && <AboutPanel />}
          {section === 'projects' && <ProjectsPanel />}
          {section === 'skills' && <SkillsPanel />}
          {section === 'experience' && <ExperiencePanel />}
          {section === 'credentials' && <CredentialsPanel />}
          {section === 'future' && <FuturePanel />}
          {section === 'contact' && <ContactPanel />}
        </main>
      </div>
    </div>
  );
};
