import React, { useMemo } from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import { InteractiveStation } from '../InteractiveStation';
import { getCommsTexture } from '../canvasTextures';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

/**
 * Station 7: Low Open Side Stand beside Bookshelf (South-West Wall, Z = 2.35).
 * Holds comms tablet, glowing cubby light, small plant, and maybuena-cv.pdf folio.
 */
export const CommsDockStation: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';
  const commsTex = useMemo(() => getCommsTexture(), []);
  const woodColor = isNight ? '#754e32' : '#9c6e49';

  return (
    <group position={[-3.22, 0, 2.35]} rotation={[0, Math.PI / 2, 0]}>
      <InteractiveStation
        stationId="contact"
        label="Contact & CV"
        accentColor="#2dd4bf"
        indicatorPosition={[0, 0.64, 0.25]}
      >
        {/* Black Steel Frame + Two Wood Shelves */}
        {[
          [-0.36, 0.31, -0.18],
          [0.36, 0.31, -0.18],
          [-0.36, 0.31, 0.18],
          [0.36, 0.31, 0.18],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} castShadow>
            <boxGeometry args={[0.028, 0.62, 0.028]} />
            <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.35} />
          </mesh>
        ))}

        {[0.08, 0.34, 0.61].map((y, idx) => (
          <group key={y} position={[0, y, 0]}>
            <RoundedBox args={[0.74, 0.026, 0.38]} radius={0.006} smoothness={2} castShadow receiveShadow>
              <meshStandardMaterial color={woodColor} roughness={0.58} />
            </RoundedBox>
            {idx === 1 && (
              <mesh position={[0, -0.015, -0.12]}>
                <boxGeometry args={[0.64, 0.005, 0.015]} />
                <meshBasicMaterial color="#38bdf8" />
              </mesh>
            )}
          </group>
        ))}

        {/* Angled Comms Tablet */}
        <group position={[-0.14, 0.72, -0.02]} rotation={[-0.28, 0.18, 0]}>
          <RoundedBox args={[0.3, 0.2, 0.018]} radius={0.008} smoothness={2} castShadow>
            <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0, 0.011]}>
            <planeGeometry args={[0.27, 0.17]} />
            <meshStandardMaterial
              map={commsTex}
              emissive="#ffffff"
              emissiveMap={commsTex}
              emissiveIntensity={isNight ? 0.65 : 0.35}
            />
          </mesh>
        </group>

        {/* Physical CV Folio */}
        <group position={[0.18, 0.635, 0.04]} rotation={[0, -0.22, 0]}>
          <RoundedBox args={[0.19, 0.02, 0.25]} radius={0.004} smoothness={2} castShadow>
            <meshStandardMaterial color="#0d9488" roughness={0.48} />
          </RoundedBox>
          <mesh position={[0, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.16, 0.21]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.8} />
          </mesh>
          <Text
            position={[0, 0.013, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.028}
            color="#0f172a"
            anchorX="center"
            anchorY="middle"
          >
            CV
          </Text>
        </group>
      </InteractiveStation>
    </group>
  );
};
