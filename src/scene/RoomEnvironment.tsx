import React, { useMemo } from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import {
  getPlasterWallTexture,
  getWoodFloorTexture,
  getWovenRugTexture,
} from './canvasTextures';
import { LoungeAndDecorModels } from './models/LoungeAndDecorModels';
import { WindowWeatherModel } from './models/WindowWeatherModel';
import { CollectorWallModels } from './models/CollectorWallModels';

/**
 * Two-wall L-corner cutaway studio diorama:
 * - Warm oak hardwood floor on a beveled architectural plinth
 * - Textured area rug under the desk & chair
 * - Charcoal matte drywall (West + North walls) with baseboard & wall-cap trim
 * - Auto-time & randomized-weather West Window
 * - North-West Console & Collector Shelves (Consoles, LEGO, Anime Figures, Manga)
 * - Lounge sofa & plants
 */
export const RoomEnvironment: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';

  const floorTex = useMemo(() => getWoodFloorTexture(isNight), [isNight]);
  const rugTex = useMemo(() => getWovenRugTexture(isNight), [isNight]);
  const wallTex = useMemo(() => getPlasterWallTexture(isNight), [isNight]);

  const trimColor = isNight ? '#94a3b8' : '#cbd5e1';
  const plinthColor = isNight ? '#111622' : '#475569';

  return (
    <group>
      {/* Diorama Base Plinth Slab */}
      <mesh position={[0, -0.11, 0]} receiveShadow>
        <boxGeometry args={[7.36, 0.22, 6.76]} />
        <meshStandardMaterial color={plinthColor} roughness={0.75} metalness={0.12} />
      </mesh>

      {/* Warm Hardwood Plank Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
        <planeGeometry args={[7.0, 6.4]} />
        <meshStandardMaterial map={floorTex} roughness={0.55} metalness={0.08} />
      </mesh>

      {/* Textured Area Rug under Desk & Chair */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.45, 0.008, -0.82]} receiveShadow>
        <planeGeometry args={[3.35, 2.7]} />
        <meshStandardMaterial map={rugTex} roughness={0.94} metalness={0.02} />
      </mesh>

      {/* North Cutaway Wall (Z = -3.28, behind Main Desk & Collector Wall) */}
      <mesh position={[0, 1.65, -3.28]} castShadow receiveShadow>
        <boxGeometry args={[7.36, 3.3, 0.16]} />
        <meshStandardMaterial map={wallTex} roughness={0.88} />
      </mesh>

      {/* West Cutaway Wall (X = -3.58, split around 1.92m x 2.18m Window opening Z in [-2.70, -0.78], Y in [0.68, 2.86]) */}
      {/* Lower wall below window */}
      <mesh position={[-3.58, 0.34, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.68, 6.72]} />
        <meshStandardMaterial map={wallTex} roughness={0.88} />
      </mesh>
      {/* Upper header above window */}
      <mesh position={[-3.58, 3.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.44, 6.72]} />
        <meshStandardMaterial map={wallTex} roughness={0.88} />
      </mesh>
      {/* Back-corner pillar (Z in [-3.36, -2.70]) */}
      <mesh position={[-3.58, 1.77, -3.03]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 2.18, 0.66]} />
        <meshStandardMaterial map={wallTex} roughness={0.88} />
      </mesh>
      {/* Front-west wall span (Z in [-0.78, +3.36]) */}
      <mesh position={[-3.58, 1.77, 1.29]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 2.18, 4.14]} />
        <meshStandardMaterial map={wallTex} roughness={0.88} />
      </mesh>

      {/* Architectural Top Wall Cap Molding */}
      <mesh position={[0, 3.32, -3.28]}>
        <boxGeometry args={[7.4, 0.06, 0.2]} />
        <meshStandardMaterial color={trimColor} roughness={0.55} />
      </mesh>
      <mesh position={[-3.58, 3.32, 0]}>
        <boxGeometry args={[0.2, 0.06, 6.76]} />
        <meshStandardMaterial color={trimColor} roughness={0.55} />
      </mesh>

      {/* Crisp Baseboard Molding */}
      <mesh position={[0, 0.055, -3.19]}>
        <boxGeometry args={[7.0, 0.11, 0.025]} />
        <meshStandardMaterial color={trimColor} roughness={0.6} />
      </mesh>
      <mesh position={[-3.49, 0.055, 0]}>
        <boxGeometry args={[0.025, 0.11, 6.4]} />
        <meshStandardMaterial color={trimColor} roughness={0.6} />
      </mesh>

      {/* Auto-Time & Weather-Randomized Window */}
      <WindowWeatherModel />

      {/* North-West Console, Gaming Consoles, LEGO & Anime Collectibles */}
      <CollectorWallModels />

      {/* Subtle Brushed-Metal zxc.dev Plaque centered above Collector Shelves */}
      <group position={[-2.28, 2.68, -3.19]}>
        <RoundedBox args={[0.92, 0.24, 0.024]} radius={0.008} smoothness={2}>
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.32} />
        </RoundedBox>
        <Text
          position={[0, 0, 0.015]}
          fontSize={0.115}
          letterSpacing={0.06}
          color="#38bdf8"
          anchorX="center"
          anchorY="middle"
        >
          zxc.dev
        </Text>
      </group>

      {/* Lounge Sofa & Plants */}
      <LoungeAndDecorModels />
    </group>
  );
};
