import React, { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  projectsData,
  skillsData,
  STATION_ORDER,
  WORKSPACE_STATIONS,
} from '../data/portfolioData';
import { useWorkspaceStore } from '../store/useWorkspaceStore';

interface PaletteEntry {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  action: () => void;
}

export const CommandPalette: React.FC = () => {
  const open = useWorkspaceStore((s) => s.commandPaletteOpen);
  const setOpen = useWorkspaceStore((s) => s.setCommandPaletteOpen);
  const focusAndOpenStation = useWorkspaceStore((s) => s.focusAndOpenStation);
  const openProject = useWorkspaceStore((s) => s.openProject);
  const openSkillsCategory = useWorkspaceStore((s) => s.openSkillsCategory);

  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!useWorkspaceStore.getState().commandPaletteOpen);
      } else if (e.key === 'Escape' && useWorkspaceStore.getState().commandPaletteOpen) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setOpen]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const list: PaletteEntry[] = [];

    for (const id of STATION_ORDER) {
      const s = WORKSPACE_STATIONS[id];
      list.push({
        id: `station-${id}`,
        title: s.label,
        subtitle: s.subtitle,
        group: 'Workspace Zones',
        action: () => focusAndOpenStation(id),
      });
    }

    for (const p of projectsData) {
      list.push({
        id: `project-${p.id}`,
        title: p.title,
        subtitle: `${p.category} • ${p.technologies.slice(0, 4).join(', ')}`,
        group: 'Projects',
        action: () => openProject(p.id),
      });
    }

    for (const cat of skillsData.categories) {
      list.push({
        id: `skillcat-${cat.id}`,
        title: cat.title,
        subtitle: cat.description,
        group: 'Skill Categories',
        action: () => openSkillsCategory(cat.id),
      });
    }

    return list;
  }, [focusAndOpenStation, openProject, openSkillsCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 14);
    return entries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [entries, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Quick search command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/75 p-4 pt-16 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-slate-800 px-3.5 py-2.5">
          <Search className="h-4 w-4 text-cyan-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, skill, or workspace zone..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-400 outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close search"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="zxc-scroll max-h-[60dvh] divide-y divide-slate-800/70 overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-xs text-slate-400">
              No matching workspace items for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.action();
                  setOpen(false);
                  setQuery('');
                }}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-slate-800/70"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-100">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-slate-400">{item.subtitle}</p>
                </div>
                <span className="shrink-0 rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
