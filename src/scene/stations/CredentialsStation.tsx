import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { InteractiveStation } from '../InteractiveStation';
import { getStiValedictorianCertTexture } from '../canvasTextures';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

/**
 * Station 5: Floating Walnut Shelf above Monitor holding the realistic
 * STI College Muñoz-EDSA Batch Valedictorian Certificate, Codefest Trophy & Plants.
 */
export const CredentialsStation: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';
  const woodColor = isNight ? '#754e32' : '#9c6e49';
  const certTex = useMemo(() => getStiValedictorianCertTexture(), []);

  const trophyCupGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.038, 0.0),
      new THREE.Vector2(0.014, 0.03),
      new THREE.Vector2(0.014, 0.08),
      new THREE.Vector2(0.06, 0.17),
      new THREE.Vector2(0.068, 0.21),
      new THREE.Vector2(0.058, 0.21),
      new THREE.Vector2(0.048, 0.14),
      new THREE.Vector2(0.0, 0.11),
    ];
    return new THREE.LatheGeometry(pts, 18);
  }, []);

  return (
    <group position={[0.85, 1.88, -3.05]}>
      <InteractiveStation
        stationId="credentials"
        label="Credentials"
        accentColor="#fbbf24"
      >
        {/* Floating Walnut Shelf */}
        <RoundedBox args={[1.86, 0.04, 0.26]} radius={0.008} smoothness={2} castShadow receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.55} />
        </RoundedBox>
        {/* Subtle Cyan Underglow Bar */}
        <mesh position={[0, -0.022, -0.08]}>
          <boxGeometry args={[1.72, 0.006, 0.016]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>

        {/* Framed STI College Muñoz-EDSA Batch Valedictorian Certificate (1024x740 landscape) */}
        <group position={[0.14, 0.25, -0.04]} rotation={[-0.08, 0.04, 0]}>
          {/* Dark Wood & Gold Outer Frame */}
          <RoundedBox args={[0.62, 0.46, 0.028]} radius={0.008} smoothness={2} castShadow>
            <meshStandardMaterial color="#1f1610" roughness={0.48} />
          </RoundedBox>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.57, 0.415]} />
            <meshStandardMaterial color="#d4af37" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0, 0.017]}>
            <planeGeometry args={[0.54, 0.39]} />
            <meshStandardMaterial
              map={certTex}
              roughness={0.42}
              emissive="#ffffff"
              emissiveMap={certTex}
              emissiveIntensity={isNight ? 0.22 : 0.06}
            />
          </mesh>
        </group>

        {/* Golden Codefest 2019 Trophy (cleanly spaced left of certificate) */}
        <group position={[-0.44, 0.02, 0.02]}>
          <RoundedBox args={[0.1, 0.045, 0.1]} radius={0.006} smoothness={2} position={[0, 0.022, 0]} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.4} />
          </RoundedBox>
          <mesh geometry={trophyCupGeo} position={[0, 0.045, 0]} castShadow>
            <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.18} />
          </mesh>
        </group>

        {/* Small Potted Shelf Plants cleanly spaced on far left & right */}
        {[-0.74, 0.68].map((px, idx) => (
          <group key={px} position={[px, 0.02, 0.02]}>
            <mesh position={[0, 0.045, 0]} castShadow>
              <cylinderGeometry args={[0.048, 0.04, 0.09, 12]} />
              <meshStandardMaterial color={idx === 0 ? '#cbd5e1' : '#334155'} roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.11, 0]} castShadow>
              <dodecahedronGeometry args={[0.06, 0]} />
              <meshStandardMaterial color="#15803d" roughness={0.65} />
            </mesh>
          </group>
        ))}
      </InteractiveStation>
    </group>
  );
};
