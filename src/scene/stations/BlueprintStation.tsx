import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { InteractiveStation } from '../InteractiveStation';
import { getBlueprintTexture } from '../canvasTextures';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { HolyBibleModel } from '../models/HolyBibleModel';

/**
 * Station 6: Low Wooden Sofa-Back Console with Storage Cubbies,
 * Bright Glowing Arch Table Lamp, Holy Bible & R&D Blueprint Sketchbook.
 */
export const BlueprintStation: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';
  const blueprintTex = useMemo(() => getBlueprintTexture(), []);
  const woodColor = isNight ? '#754e32' : '#9c6e49';

  return (
    <group position={[0.2, 0, 2.02]}>
      <InteractiveStation
        stationId="future"
        label="R&D Roadmap"
        accentColor="#f472b6"
        indicatorPosition={[0.52, 0.62, 0.12]}
      >
        {/* Console Top & Frame */}
        <RoundedBox args={[2.05, 0.04, 0.42]} radius={0.01} smoothness={2} position={[0, 0.58, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.55} />
        </RoundedBox>
        <RoundedBox args={[2.0, 0.56, 0.38]} radius={0.008} smoothness={2} position={[0, 0.28, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={isNight ? '#5c3b24' : '#855c3c'} roughness={0.65} />
        </RoundedBox>

        {/* 3 Woven Storage Cubbies facing outward (+Z) */}
        {[-0.64, 0, 0.64].map((cx) => (
          <RoundedBox
            key={cx}
            args={[0.52, 0.34, 0.34]}
            radius={0.01}
            smoothness={2}
            position={[cx, 0.28, 0.04]}
            castShadow
          >
            <meshStandardMaterial color={isNight ? '#3d3932' : '#9ca3af'} roughness={0.88} />
          </RoundedBox>
        ))}

        {/* Warm Glowing Arch / Halo Lamp on Console */}
        <group position={[-0.66, 0.6, 0]}>
          <RoundedBox args={[0.16, 0.028, 0.09]} radius={0.006} smoothness={2} position={[0, 0.014, 0]}>
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0.12, 0]}>
            <torusGeometry args={[0.1, 0.022, 12, 24, Math.PI]} />
            <meshStandardMaterial
              color="#fff7ed"
              emissive="#ffd28a"
              emissiveIntensity={isNight ? 1.4 : 0.4}
            />
          </mesh>
        </group>

        {/* Realistic Holy Bible resting neatly under warm lamp light */}
        <HolyBibleModel position={[-0.14, 0.6, 0.01]} rotation={[0, 0.24, 0]} scale={1.15} />

        {/* Interactive R&D Blueprint Sketchbook */}
        <group position={[0.46, 0.612, 0]} rotation={[0, -0.15, 0]}>
          <RoundedBox args={[0.42, 0.022, 0.3]} radius={0.004} smoothness={2} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.5} />
          </RoundedBox>
          <mesh position={[0, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.38, 0.26]} />
            <meshStandardMaterial
              map={blueprintTex}
              emissive="#ffffff"
              emissiveMap={blueprintTex}
              emissiveIntensity={isNight ? 0.45 : 0.2}
            />
          </mesh>
        </group>
      </InteractiveStation>
    </group>
  );
};
