import React, { Component, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { defaultSettingsData } from '../data/portfolioData';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { physicsWorld } from './physics/PhysicsWorld';
import { LightingRig } from './LightingRig';
import { RoomEnvironment } from './RoomEnvironment';
import { PlayerController } from './controllers/PlayerController';
import { WorkspaceStations } from './stations/WorkspaceStations';
import { InteractiveProps } from './physics/InteractiveProps';

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; onError: (msg: string) => void },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    this.props.onError(error.message || 'WebGL rendering error');
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Steps Rapier physics and monitors rolling FPS to dynamically downgrade
 * quality if a mobile/low-power GPU struggles.
 */
const SceneRuntimeLoop: React.FC = () => {
  const { gl } = useThree();
  const physicsEnabled = useWorkspaceStore((s) => s.physicsEnabled);
  const setPhysicsReady = useWorkspaceStore((s) => s.setPhysicsReady);
  const setSceneReady = useWorkspaceStore((s) => s.setSceneReady);
  const setWebglError = useWorkspaceStore((s) => s.setWebglError);
  const setMode2D = useWorkspaceStore((s) => s.setMode2D);
  const setQualityTier = useWorkspaceStore((s) => s.setQualityTier);
  const setFpsEstimate = useWorkspaceStore((s) => s.setFpsEstimate);

  const frameCount = useRef(0);
  const elapsed = useRef(0);
  const lowFpsStreak = useRef(0);

  useEffect(() => {
    setSceneReady(true);
    let mounted = true;

    physicsWorld.init().then((ok) => {
      if (mounted) setPhysicsReady(ok);
    });

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError('WebGL context was lost. Switched to 2D accessible mode.');
      setMode2D(true);
    };

    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', handleContextLost);
    return () => {
      mounted = false;
      canvas.removeEventListener('webglcontextlost', handleContextLost);
    };
  }, [gl, setMode2D, setPhysicsReady, setSceneReady, setWebglError]);

  useFrame((_, delta) => {
    if (physicsEnabled && physicsWorld.isReady()) {
      physicsWorld.step(delta);
    }

    frameCount.current += 1;
    elapsed.current += delta;
    if (elapsed.current >= 1.5) {
      const fps = Math.round(frameCount.current / elapsed.current);
      setFpsEstimate(fps);
      frameCount.current = 0;
      elapsed.current = 0;

      if (defaultSettingsData.performance.dynamicQuality && fps < 22) {
        lowFpsStreak.current += 1;
        if (lowFpsStreak.current >= 2) {
          const currentTier = useWorkspaceStore.getState().qualityTier;
          if (currentTier === 'high') setQualityTier('medium');
          else if (currentTier === 'medium') setQualityTier('low');
        }
      } else {
        lowFpsStreak.current = 0;
      }
    }
  });

  return null;
};

export const WorkspaceCanvas: React.FC = () => {
  const qualityTier = useWorkspaceStore((s) => s.qualityTier);
  const setWebglError = useWorkspaceStore((s) => s.setWebglError);
  const setMode2D = useWorkspaceStore((s) => s.setMode2D);

  const dpr: [number, number] =
    qualityTier === 'high' ? [1, 2] : qualityTier === 'medium' ? [1, 1.4] : [0.85, 1];

  return (
    <CanvasErrorBoundary
      onError={(msg) => {
        setWebglError(msg);
        setMode2D(true);
      }}
    >
      <Canvas
        shadows={qualityTier !== 'low'}
        dpr={dpr}
        camera={{
          fov: 50,
          near: 0.1,
          far: 45,
          position: [4.65, 3.85, 4.75],
        }}
        gl={{
          antialias: qualityTier !== 'low',
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          if (!gl.getContext()) {
            setWebglError('WebGL is unavailable on this device.');
            setMode2D(true);
          }
        }}
      >
        <SceneRuntimeLoop />
        <LightingRig />
        <RoomEnvironment />
        <PlayerController />
        <WorkspaceStations />
        <InteractiveProps />
      </Canvas>
    </CanvasErrorBoundary>
  );
};
