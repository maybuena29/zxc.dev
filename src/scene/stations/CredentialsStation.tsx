import React, { useMemo } from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { InteractiveStation } from '../InteractiveStation';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

/**
 * Station 5: Floating Walnut Shelf above Monitor holding Framed Honors, Codefest Trophy & Plants.
 */
export const CredentialsStation: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';
  const woodColor = isNight ? '#754e32' : '#9c6e49';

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
        indicatorPosition={[0, 0.03, 0.18]}
      >
        {/* Floating Walnut Shelf */}
        <RoundedBox args={[1.82, 0.04, 0.26]} radius={0.008} smoothness={2} castShadow receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.55} />
        </RoundedBox>
        {/* Subtle Cyan Underglow Bar */}
        <mesh position={[0, -0.022, -0.08]}>
          <boxGeometry args={[1.68, 0.006, 0.016]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>

        {/* Framed BSIT Magna Cum Laude Print */}
        <group position={[0.18, 0.26, -0.04]} rotation={[-0.1, 0.05, 0]}>
          <RoundedBox args={[0.42, 0.48, 0.026]} radius={0.006} smoothness={2} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.45} />
          </RoundedBox>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.35, 0.41]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.8} />
          </mesh>
          <Text position={[0, 0.06, 0.018]} fontSize={0.036} color="#0f172a" anchorX="center">
            MAGNA CUM LAUDE
          </Text>
          <Text position={[0, -0.02, 0.018]} fontSize={0.026} color="#475569" anchorX="center">
            Batch Valedictorian
          </Text>
        </group>

        {/* Golden Codefest 2019 Trophy */}
        <group position={[-0.28, 0.02, 0.02]}>
          <RoundedBox args={[0.1, 0.045, 0.1]} radius={0.006} smoothness={2} position={[0, 0.022, 0]} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.4} />
          </RoundedBox>
          <mesh geometry={trophyCupGeo} position={[0, 0.045, 0]} castShadow>
            <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.18} />
          </mesh>
        </group>

        {/* Small Potted Shelf Plants flanking the shelf */}
        {[-0.68, 0.64].map((px, idx) => (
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
