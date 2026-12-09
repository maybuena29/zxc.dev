import React from 'react';
import { useWorkspaceStore } from '../store/useWorkspaceStore';

/**
 * Moody cinematic Night / Daylight lighting rig matched to the reference diorama:
 * - Deep dark studio void with soft diagonal shadow key light
 * - Warm golden pools around the sofa console lamp, bookshelf orb, and desk lamp
 * - Cool cyan/blue bias glow behind the ultrawide monitor and floating shelf
 */
export const LightingRig: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const qualityTier = useWorkspaceStore((s) => s.qualityTier);

  const isNight = theme === 'night';
  const enableShadows = qualityTier !== 'low';
  const shadowSize = qualityTier === 'high' ? 1024 : 512;

  return (
    <>
      <color attach="background" args={[isNight ? '#070a11' : '#cbd5e1']} />
      <fog attach="fog" args={[isNight ? '#070a11' : '#cbd5e1', 15, 34]} />

      <ambientLight
        intensity={isNight ? 0.42 : 0.88}
        color={isNight ? '#cbd5e1' : '#f8fafc'}
      />

      <hemisphereLight
        intensity={isNight ? 0.45 : 0.72}
        color={isNight ? '#93c5fd' : '#ffffff'}
        groundColor={isNight ? '#3b281c' : '#94a3b8'}
      />

      {/* Diagonal soft key light casting realistic chair & furniture shadows across the rug */}
      <directionalLight
        position={[-2.6, 5.4, 2.8]}
        intensity={isNight ? 1.25 : 1.75}
        color={isNight ? '#fff1dc' : '#fffbeb'}
        castShadow={enableShadows}
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
        shadow-camera-left={-5.2}
        shadow-camera-right={5.2}
        shadow-camera-top={5.2}
        shadow-camera-bottom={-5.2}
        shadow-bias={-0.0005}
      />

      {/* Warm Sofa-Back Console Lamp Pool */}
      <pointLight
        position={[-0.35, 1.05, 1.95]}
        intensity={isNight ? 2.1 : 0.5}
        distance={4.5}
        decay={2}
        color="#ffd28a"
      />

      {/* Warm Bookshelf Top Orb Light */}
      <pointLight
        position={[-2.75, 2.05, 1.15]}
        intensity={isNight ? 1.8 : 0.45}
        distance={4.2}
        decay={2}
        color="#fbbf24"
      />

      {/* Subtle Cool Cyan Monitor & Floating Shelf Bias Glow */}
      <pointLight
        position={[0.85, 1.5, -2.5]}
        intensity={isNight ? 1.65 : 0.4}
        distance={4.5}
        decay={2}
        color="#38bdf8"
      />

      {/* Warm Desk Lamp Accent */}
      <pointLight
        position={[-0.08, 1.2, -2.6]}
        intensity={isNight ? 1.4 : 0.4}
        distance={3.2}
        decay={2}
        color="#fde68a"
      />
    </>
  );
};
