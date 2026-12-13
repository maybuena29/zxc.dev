import React, { useEffect, useState } from 'react';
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

  // Detect Netlify Deploy Preview floating toolbar ("Powered by Netlify") so
  // mobile bottom controls lift cleanly above it instead of overlapping.
  const [netlifyBadgePresent, setNetlifyBadgePresent] = useState(false);

  useEffect(() => {
    const checkNetlify = () => {
      const isDeployPreviewHost =
        typeof window !== 'undefined' &&
        /deploy-preview-|--.*\.netlify\.app/i.test(window.location.hostname);
      const hasInjectedNode = Boolean(
        document.querySelector(
          '[data-netlify-deploy-preview], #netlify-toolbar, netlify-toolbar, netlify-drawer, [id*="netlify" i], [class*="netlify" i], iframe[src*="netlify"], a[href*="netlify.com"], script[src*="netlify-drawer"]'
        )
      );
      setNetlifyBadgePresent(isDeployPreviewHost || hasInjectedNode);
    };

    checkNetlify();
    const observer = new MutationObserver(checkNetlify);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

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

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between">
      {/* Top Bar */}
      <header className="safe-top safe-x flex items-center justify-between gap-2">
        <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/95 px-2.5 py-1.5">
          <button
            type="button"
            onClick={triggerCameraReset}
            className="font-mono text-xs font-bold tracking-wider text-cyan-300 hover:text-cyan-200 sm:text-sm"
            title="Reset view to room center"
          >
            zxc.dev
          </button>
          <span className="hidden h-3.5 w-px bg-slate-700 sm:inline-block" />
          <span className="hidden text-xs text-slate-400 sm:inline">
            {WORKSPACE_STATIONS[focusedStation]?.label}
          </span>
        </div>

        {/* Action Controls (responsive wrapping/compact on 320px) */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            aria-label="Open quick search (Ctrl+K)"
            className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/95 px-2.5 text-xs font-medium text-slate-100 transition hover:border-cyan-400/60"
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
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/95 text-slate-100 transition hover:border-cyan-400/60"
            title="Toggle Night / Daylight"
          >
            {theme === 'night' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-sky-300" />}
          </button>

          <button
            type="button"
            onClick={randomizeWeather}
            aria-label={`Weather: ${weather}. Click to randomize weather`}
            className="flex h-9 items-center gap-1.5 rounded-xl border border-cyan-400/50 bg-slate-950/95 px-2.5 text-xs font-medium capitalize text-cyan-200 transition hover:border-cyan-300"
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
            className={`hidden h-9 w-9 items-center justify-center rounded-xl border backdrop-blur-md transition sm:flex ${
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
            className={`hidden h-9 w-9 items-center justify-center rounded-xl border backdrop-blur-md transition sm:flex ${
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
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/95 text-slate-100 transition hover:border-cyan-400/60"
            title="Reset View"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMode2D(true)}
            aria-label="Switch to 2D Reader Mode"
            className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/95 px-2.5 text-xs font-medium text-slate-100 transition hover:border-cyan-400/60"
            title="2D Reader Mode"
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden md:inline">2D Mode</span>
          </button>

          <button
            type="button"
            onClick={() => setControlsHelpOpen(!controlsHelpOpen)}
            aria-label="Toggle controls guide"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/95 text-slate-100 transition hover:border-cyan-400/60"
            title="Controls Guide"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Center Contextual Hover / Held-Prop Prompt */}
      <div className="flex flex-col items-center justify-center gap-2 px-4">
        {hoveredTarget && !activeStation && (
          <div className="rounded-full border border-cyan-400/35 bg-slate-950/85 px-3.5 py-1.5 text-center shadow-lg backdrop-blur">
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
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-emerald-400/40 bg-slate-950/90 px-2.5 py-1 text-xs text-emerald-200 shadow-lg backdrop-blur"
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
        <div className="pointer-events-auto fixed left-1/2 top-20 z-40 w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 rounded-2xl border border-slate-700 bg-slate-950 p-4 text-xs text-slate-200 shadow-2xl">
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

      {/* Bottom Zone Quick-Jump Navigation Dock */}
      <nav
        aria-label="Workspace zones"
        className={`safe-bottom safe-x pointer-events-auto flex justify-center ${
          netlifyBadgePresent ? 'mb-14 sm:mb-0' : ''
        }`}
      >
        <div className="zxc-no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-slate-700 bg-slate-950/95 p-1.5 shadow-2xl">
          {STATION_ORDER.map((stationId) => {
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
                className={`shrink-0 rounded-xl px-2.5 py-2 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                  isActive
                    ? 'bg-cyan-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                {meta.shortLabel}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
