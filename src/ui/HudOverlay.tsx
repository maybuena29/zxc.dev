import React, { useEffect } from 'react';
import {
  BookOpen,
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Compass,
  HelpCircle,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Volume2,
  VolumeX,
  Box,
} from 'lucide-react';
import { STATION_ORDER, WORKSPACE_STATIONS } from '../data/portfolioData';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { ambientAudio } from '../audio/ambientAudio';
import { physicsWorld } from '../scene/physics/PhysicsWorld';

export const HudOverlay: React.FC = () => {
  const entered = useWorkspaceStore((s) => s.entered);
  const focusedStation = useWorkspaceStore((s) => s.focusedStation);
  const activeStation = useWorkspaceStore((s) => s.activeStation);
  const hoveredTarget = useWorkspaceStore((s) => s.hoveredTarget);
  const heldPropId = useWorkspaceStore((s) => s.heldPropId);
  const setHeldPropId = useWorkspaceStore((s) => s.setHeldPropId);

  const focusAndOpenStation = useWorkspaceStore((s) => s.focusAndOpenStation);
  const glideToStation = useWorkspaceStore((s) => s.glideToStation);
  const triggerCameraReset = useWorkspaceStore((s) => s.triggerCameraReset);
  const triggerPropsReset = useWorkspaceStore((s) => s.triggerPropsReset);

  const theme = useWorkspaceStore((s) => s.theme);
  const toggleTheme = useWorkspaceStore((s) => s.toggleTheme);
  const weather = useWorkspaceStore((s) => s.weather);
  const randomizeWeather = useWorkspaceStore((s) => s.randomizeWeather);
  const rainEnabled = useWorkspaceStore((s) => s.rainEnabled);
  const audioEnabled = useWorkspaceStore((s) => s.audioEnabled);
  const toggleAudio = useWorkspaceStore((s) => s.toggleAudio);
  const physicsEnabled = useWorkspaceStore((s) => s.physicsEnabled);
  const togglePhysics = useWorkspaceStore((s) => s.togglePhysics);

  const setCommandPaletteOpen = useWorkspaceStore((s) => s.setCommandPaletteOpen);
  const controlsHelpOpen = useWorkspaceStore((s) => s.controlsHelpOpen);
  const setControlsHelpOpen = useWorkspaceStore((s) => s.setControlsHelpOpen);
  const setMode2D = useWorkspaceStore((s) => s.setMode2D);

  useEffect(() => {
    if (audioEnabled) {
      ambientAudio.start(rainEnabled);
    } else {
      ambientAudio.stop();
    }
  }, [audioEnabled, rainEnabled]);

  useEffect(() => {
    ambientAudio.updateRain(rainEnabled);
  }, [rainEnabled]);

  if (!entered) return null;

  const zoneButtons = STATION_ORDER.map((stationId) => {
    const meta = WORKSPACE_STATIONS[stationId];
    const isActive =
      activeStation === stationId ||
      (!activeStation && focusedStation === stationId);

    return (
      <button
        key={stationId}
        type="button"
        onClick={() => {
          if (stationId === 'overview') {
            glideToStation('overview');
          } else {
            focusAndOpenStation(stationId);
          }
        }}
        className={`shrink-0 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:py-2 sm:text-xs ${
          isActive
            ? 'bg-cyan-400 text-slate-950 shadow'
            : 'text-slate-200 hover:bg-slate-800 hover:text-white'
        }`}
      >
        {meta.shortLabel}
      </button>
    );
  });

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between">
      {/* Top Bar + Mobile Top Zone Navigation (keeps bottom-right free for Netlify badge) */}
      <header className="safe-top safe-x flex flex-col gap-2">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          <div className="pointer-events-auto flex shrink-0 items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/95 px-2 py-1 sm:px-2.5 sm:py-1.5">
            <button
              type="button"
              onClick={triggerCameraReset}
              className="font-mono text-[11px] font-bold tracking-wider text-cyan-300 hover:text-cyan-200 sm:text-sm"
              title="Reset view to room center"
            >
              zxc.dev
            </button>
            <span className="hidden h-3.5 w-px bg-slate-700 sm:inline-block" />
            <span className="hidden text-xs text-slate-400 sm:inline">
              {WORKSPACE_STATIONS[focusedStation]?.label}
            </span>
          </div>

          <div className="zxc-no-scrollbar pointer-events-auto flex min-w-0 items-center justify-start gap-1 overflow-x-auto sm:justify-end sm:gap-1.5">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Open quick search (Ctrl+K)"
              className="flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/95 text-xs font-medium text-slate-100 transition hover:border-cyan-400/60 sm:h-9 sm:w-auto sm:px-2.5"
            >
              <Search className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 md:inline">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'night' ? 'daylight' : 'night'} theme`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/95 text-slate-100 transition hover:border-cyan-400/60 sm:h-9 sm:w-9"
              title="Toggle Night / Daylight"
            >
              {theme === 'night' ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-sky-300" />
              )}
            </button>

            <button
              type="button"
              onClick={randomizeWeather}
              aria-label={`Weather: ${weather}. Click to randomize weather`}
              className="flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-cyan-400/50 bg-slate-950/95 text-xs font-medium capitalize text-cyan-200 transition hover:border-cyan-300 sm:h-9 sm:w-auto sm:px-2.5"
              title={`Weather: ${weather} (Click to randomize)`}
            >
              {weather === 'sunny' && <Sun className="h-3.5 w-3.5 text-amber-300" />}
              {weather === 'rain' && <CloudRain className="h-3.5 w-3.5 text-sky-300" />}
              {weather === 'storm' && <CloudLightning className="h-3.5 w-3.5 text-indigo-300" />}
              {weather === 'snow' && <CloudSnow className="h-3.5 w-3.5 text-white" />}
              {weather === 'cloudy' && <Cloud className="h-3.5 w-3.5 text-slate-300" />}
              <span className="hidden sm:inline">{weather}</span>
            </button>

            <button
              type="button"
              onClick={toggleAudio}
              aria-label={audioEnabled ? 'Mute ambient audio' : 'Enable ambient audio'}
              className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition sm:flex ${
                audioEnabled
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-slate-700 bg-slate-950/95 text-slate-300'
              }`}
              title="Toggle Ambient Rain Audio"
            >
              {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={togglePhysics}
              aria-label={physicsEnabled ? 'Disable physics simulation' : 'Enable physics simulation'}
              className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition sm:flex ${
                physicsEnabled
                  ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-300'
                  : 'border-slate-700 bg-slate-950/95 text-slate-300'
              }`}
              title="Toggle Desk Physics"
            >
              <Box className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={triggerCameraReset}
              aria-label="Reset camera to overview"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/95 text-slate-100 transition hover:border-cyan-400/60 sm:h-9 sm:w-9"
              title="Reset View"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMode2D(true)}
              aria-label="Switch to 2D Reader Mode"
              className="flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/95 text-xs font-medium text-slate-100 transition hover:border-cyan-400/60 sm:h-9 sm:w-auto sm:px-2.5"
              title="2D Reader Mode"
            >
              <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden md:inline">2D Mode</span>
            </button>

            <button
              type="button"
              onClick={() => setControlsHelpOpen(!controlsHelpOpen)}
              aria-label="Toggle controls guide"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/95 text-slate-100 transition hover:border-cyan-400/60 sm:h-9 sm:w-9"
              title="Controls Guide"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Zone Navigation Strip (under top header so bottom-right stays 100% clear) */}
        <nav
          aria-label="Workspace zones mobile"
          className="pointer-events-auto flex justify-center sm:hidden"
        >
          <div className="zxc-no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-slate-700 bg-slate-950/95 p-1 shadow-xl">
            {zoneButtons}
          </div>
        </nav>
      </header>

      {/* Center Contextual Hover / Held-Prop Prompt */}
      <div className="flex flex-col items-center justify-center gap-2 px-4">
        {hoveredTarget && !activeStation && (
          <div className="rounded-full border border-cyan-400/40 bg-slate-950/95 px-3.5 py-1.5 text-center shadow-lg">
            <span className="text-xs font-medium text-slate-100">{hoveredTarget.label}</span>
            {hoveredTarget.hint && (
              <>
                <span className="mx-1.5 text-slate-500">·</span>
                <span className="text-[11px] text-cyan-300">{hoveredTarget.hint}</span>
              </>
            )}
          </div>
        )}

        {heldPropId && (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-emerald-400/50 bg-slate-950/95 px-2.5 py-1 text-xs text-emerald-200 shadow-lg"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                physicsWorld.releaseHeldProp([0, 0.25, 0]);
                setHeldPropId(null);
              }}
              className="rounded-full bg-emerald-500/25 px-3 py-1 font-semibold text-emerald-100 hover:bg-emerald-500/40"
            >
              Drop (E)
            </button>
          </div>
        )}
      </div>

      {/* Controls Guide Modal */}
      {controlsHelpOpen && (
        <div className="pointer-events-auto fixed left-1/2 top-28 z-40 w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 rounded-2xl border border-slate-700 bg-slate-950 p-4 text-xs text-slate-200 shadow-2xl sm:top-20">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="flex items-center gap-1.5 font-semibold text-slate-100">
              <Compass className="h-4 w-4 text-cyan-400" />
              Controls
            </h3>
            <button
              type="button"
              onClick={() => setControlsHelpOpen(false)}
              className="rounded px-2 py-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              Close
            </button>
          </div>
          <ul className="mt-3 space-y-2 leading-relaxed">
            <li>
              <strong className="text-slate-100">Move:</strong> WASD / Arrow keys (Shift to sprint) or mobile joystick
            </li>
            <li>
              <strong className="text-slate-100">Look:</strong> Drag anywhere
            </li>
            <li>
              <strong className="text-slate-100">Interact:</strong> Click or tap objects · <kbd className="rounded bg-slate-800 px-1">E</kbd> drop prop · <kbd className="rounded bg-slate-800 px-1">R</kbd> reset props
            </li>
            <li>
              <strong className="text-slate-100">Search:</strong> <kbd className="rounded bg-slate-800 px-1">Ctrl+K</kbd>
            </li>
          </ul>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={triggerPropsReset}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50"
            >
              Reset Desk Items
            </button>
            <button
              type="button"
              onClick={() => {
                setControlsHelpOpen(false);
                setMode2D(true);
              }}
              className="rounded-lg bg-cyan-500/20 px-3 py-1.5 text-xs font-medium text-cyan-200"
            >
              2D View
            </button>
          </div>
        </div>
      )}

      {/* Desktop Bottom Zone Quick-Jump Navigation Dock */}
      <nav
        aria-label="Workspace zones"
        className="safe-bottom safe-x pointer-events-auto hidden justify-center sm:flex"
      >
        <div className="zxc-no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-slate-700 bg-slate-950/95 p-1.5 shadow-2xl">
          {zoneButtons}
        </div>
      </nav>
    </div>
  );
};
