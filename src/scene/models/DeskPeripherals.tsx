import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

/**
 * Desk peripherals positioned on the North-Wall oak desk (center X=0.85, Z=-2.62, top Y=0.765).
 */
export const DeskPeripherals: React.FC = () => {
  const isNight = useWorkspaceStore((s) => s.theme === 'night');

  const coiledCableGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    pts.push(new THREE.Vector3(0.7, 0.778, -2.47));
    pts.push(new THREE.Vector3(0.7, 0.778, -2.54));
    const coils = 9;
    const steps = 56;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * coils * Math.PI * 2;
      const x = 0.7 + t * 0.18;
      const y = 0.778 + Math.sin(angle) * 0.007;
      const z = -2.56 + Math.cos(angle) * 0.007;
      pts.push(new THREE.Vector3(x, y, z));
    }
    pts.push(new THREE.Vector3(0.9, 0.775, -2.62));
    pts.push(new THREE.Vector3(0.9, 0.775, -2.82));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.0035, 6, false);
  }, []);

  return (
    <group>
      {/* Mechanical Keyboard */}
      <group position={[0.78, 0.774, -2.4]} rotation={[0.05, 0, 0]}>
        <RoundedBox args={[0.4, 0.022, 0.14]} radius={0.006} smoothness={3} castShadow>
          <meshStandardMaterial color="#181f2e" metalness={0.45} roughness={0.38} />
        </RoundedBox>
        {[-0.044, -0.022, 0.0, 0.022, 0.044].map((kz, rowIdx) => (
          <mesh key={rowIdx} position={[0, 0.013, kz]} castShadow>
            <boxGeometry args={[rowIdx === 4 ? 0.34 : 0.37, 0.01, 0.016]} />
            <meshStandardMaterial color={rowIdx === 0 ? '#475569' : '#0f172a'} roughness={0.55} />
          </mesh>
        ))}
      </group>

      {/* Coiled Cable */}
      <mesh geometry={coiledCableGeo}>
        <meshStandardMaterial color="#94a3b8" roughness={0.45} metalness={0.3} />
      </mesh>

      {/* Ergonomic Mouse */}
      <group position={[1.14, 0.775, -2.39]} rotation={[0, -0.08, 0]}>
        <RoundedBox args={[0.062, 0.026, 0.1]} radius={0.012} smoothness={4} castShadow>
          <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.2} />
        </RoundedBox>
      </group>

      {/* Dual Clean White/Silver Studio Speakers flanking Monitor */}
      {[0.14, 1.56].map((sx, idx) => (
        <group
          key={sx}
          position={[sx, 0.885, -2.82]}
          rotation={[0, idx === 0 ? 0.24 : -0.24, 0]}
        >
          <RoundedBox args={[0.14, 0.22, 0.15]} radius={0.012} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.15} />
          </RoundedBox>
          <mesh position={[0, 0.055, 0.077]}>
            <cylinderGeometry args={[0.02, 0.02, 0.006, 14]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.032, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.015, 0.01, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Warm Desk Lamp & Mini Potted Plant (left side of desk) */}
      <group position={[-0.08, 0.765, -2.68]} rotation={[0, 0.45, 0]}>
        <mesh position={[0, 0.01, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.07, 0.02, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.19, -0.03]} rotation={[-0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.014, 0.36, 0.014]} />
          <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.36, 0.08]} rotation={[1.2, 0, 0]} castShadow>
          <boxGeometry args={[0.012, 0.24, 0.012]} />
          <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.35, 0.19]} rotation={[0.45, 0, 0]} castShadow>
          <coneGeometry args={[0.06, 0.09, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.32, 0.21]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshBasicMaterial color={isNight ? '#fde68a' : '#fef3c7'} />
        </mesh>
      </group>

      {/* Small Potted Desk Plant */}
      <group position={[-0.18, 0.765, -2.86]}>
        <mesh position={[0, 0.045, 0]} castShadow>
          <cylinderGeometry args={[0.052, 0.042, 0.09, 14]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i * Math.PI * 2) / 6;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.026, 0.125, Math.sin(a) * 0.026]}
              rotation={[Math.sin(a) * 0.5, -a, -Math.cos(a) * 0.5]}
              castShadow
            >
              <coneGeometry args={[0.018, 0.075, 6]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#15803d' : '#16a34a'} roughness={0.55} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};
