import { create } from 'zustand';
import { defaultSettingsData, projectsData } from '../data/portfolioData';
import type { StationId } from '../types/portfolio';

export type ThemeMode = 'night' | 'day';
export type QualityTier = 'high' | 'medium' | 'low';
export type WeatherType = 'sunny' | 'rain' | 'storm' | 'snow' | 'cloudy';
export type SkyPhase = 'dawn' | 'day' | 'sunset' | 'night';

export const WEATHER_OPTIONS: WeatherType[] = [
  'sunny',
  'rain',
  'storm',
  'snow',
  'cloudy',
];

export function getBrowserSkyPhase(date = new Date()): SkyPhase {
  const hour = date.getHours();
  if (hour >= 5 && hour < 8) return 'dawn';
  if (hour >= 8 && hour < 17) return 'day';
  if (hour >= 17 && hour < 19) return 'sunset';
  return 'night';
}

function pickRandomWeather(exclude?: WeatherType): WeatherType {
  const pool = exclude
    ? WEATHER_OPTIONS.filter((w) => w !== exclude)
    : WEATHER_OPTIONS;
  return pool[Math.floor(Math.random() * pool.length)] ?? 'rain';
}

interface HoverPrompt {
  id: string;
  label: string;
  hint: string;
}

interface WorkspaceState {
  entered: boolean;
  setEntered: (entered: boolean) => void;

  /** Active station panel open in the HTML overlay (null = exploring room) */
  activeStation: StationId | null;
  /** Camera focus target (can be 'overview' or a specific station) */
  focusedStation: StationId;
  /** Selected project inside the Projects panel */
  selectedProjectId: string;
  /** Selected skill category inside the Skills panel */
  selectedSkillCategory: string;

  /** Navigation / modal actions */
  focusAndOpenStation: (station: StationId) => void;
  glideToStation: (station: StationId) => void;
  closePanel: () => void;
  openProject: (projectId: string) => void;
  openSkillsCategory: (categoryId: string) => void;

  /** Hover / prompt state for 3D raycasting */
  hoveredTarget: HoverPrompt | null;
  setHoveredTarget: (target: HoverPrompt | null) => void;

  /** Held physics prop ID (when user picks up a desk prop) */
  heldPropId: string | null;
  setHeldPropId: (id: string | null) => void;

  /** Camera reset signal counter */
  resetCounter: number;
  triggerCameraReset: () => void;

  /** Prop reset signal counter */
  propResetCounter: number;
  triggerPropsReset: () => void;

  /** Environment & rendering preferences */
  theme: ThemeMode;
  toggleTheme: () => void;
  weather: WeatherType;
  randomizeWeather: () => void;
  rainEnabled: boolean;
  toggleRain: () => void;
  audioEnabled: boolean;
  toggleAudio: () => void;
  physicsEnabled: boolean;
  togglePhysics: () => void;
  reduceMotion: boolean;
  toggleReduceMotion: () => void;
  qualityTier: QualityTier;
  setQualityTier: (tier: QualityTier) => void;

  /** 2D accessible fallback / reader mode */
  mode2D: boolean;
  setMode2D: (enabled: boolean) => void;
  webglError: string | null;
  setWebglError: (err: string | null) => void;

  /** Modals */
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  controlsHelpOpen: boolean;
  setControlsHelpOpen: (open: boolean) => void;

  /** Live asset/WASM readiness */
  physicsReady: boolean;
  setPhysicsReady: (ready: boolean) => void;
  sceneReady: boolean;
  setSceneReady: (ready: boolean) => void;
  fpsEstimate: number;
  setFpsEstimate: (fps: number) => void;
}

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const isLikelyMobile =
  typeof window !== 'undefined' &&
  (window.innerWidth < 768 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent));

const initialWeather: WeatherType = pickRandomWeather();

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  entered: false,
  setEntered: (entered) => set({ entered }),

  activeStation: null,
  focusedStation: 'overview',
  selectedProjectId: projectsData[0]?.id ?? 'mystery-exchange',
  selectedSkillCategory: 'all',

  focusAndOpenStation: (station) =>
    set({
      focusedStation: station,
      activeStation: station === 'overview' ? null : station,
    }),

  glideToStation: (station) =>
    set({
      focusedStation: station,
      activeStation: null,
    }),

  closePanel: () =>
    set({
      activeStation: null,
    }),

  openProject: (projectId) =>
    set({
      selectedProjectId: projectId,
      focusedStation: 'projects',
      activeStation: 'projects',
    }),

  openSkillsCategory: (categoryId) =>
    set({
      selectedSkillCategory: categoryId,
      focusedStation: 'skills',
      activeStation: 'skills',
    }),

  hoveredTarget: null,
  setHoveredTarget: (hoveredTarget) => set({ hoveredTarget }),

  heldPropId: null,
  setHeldPropId: (heldPropId) => set({ heldPropId }),

  resetCounter: 0,
  triggerCameraReset: () =>
    set((s) => ({
      focusedStation: 'overview',
      activeStation: null,
      resetCounter: s.resetCounter + 1,
    })),

  propResetCounter: 0,
  triggerPropsReset: () =>
    set((s) => ({
      heldPropId: null,
      propResetCounter: s.propResetCounter + 1,
    })),

  theme: defaultSettingsData.theme.default === 'day' ? 'day' : 'night',
  toggleTheme: () =>
    set((s) => {
      const next: ThemeMode = s.theme === 'night' ? 'day' : 'night';
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next === 'night');
      }
      return { theme: next };
    }),

  weather: initialWeather,
  randomizeWeather: () =>
    set((s) => {
      const next = pickRandomWeather(s.weather);
      return {
        weather: next,
        rainEnabled: next === 'rain' || next === 'storm',
      };
    }),

  rainEnabled: initialWeather === 'rain' || initialWeather === 'storm',
  toggleRain: () =>
    set((s) => ({
      rainEnabled: !s.rainEnabled,
      weather: !s.rainEnabled ? 'rain' : 'sunny',
    })),

  audioEnabled: false, // Browsers require explicit user gesture; toggled on via HUD
  toggleAudio: () => set((s) => ({ audioEnabled: !s.audioEnabled })),

  physicsEnabled: true,
  togglePhysics: () => set((s) => ({ physicsEnabled: !s.physicsEnabled })),

  reduceMotion: Boolean(defaultSettingsData.accessibility.reduceMotion || prefersReducedMotion),
  toggleReduceMotion: () => set((s) => ({ reduceMotion: !s.reduceMotion })),

  qualityTier: isLikelyMobile ? 'medium' : 'high',
  setQualityTier: (qualityTier) => set({ qualityTier }),

  mode2D: false,
  setMode2D: (mode2D) => set({ mode2D }),
  webglError: null,
  setWebglError: (webglError) => set({ webglError }),

  commandPaletteOpen: false,
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
  controlsHelpOpen: false,
  setControlsHelpOpen: (controlsHelpOpen) => set({ controlsHelpOpen }),

  physicsReady: false,
  setPhysicsReady: (physicsReady) => set({ physicsReady }),
  sceneReady: false,
  setSceneReady: (sceneReady) => set({ sceneReady }),
  fpsEstimate: 60,
  setFpsEstimate: (fpsEstimate) => set({ fpsEstimate }),
}));
