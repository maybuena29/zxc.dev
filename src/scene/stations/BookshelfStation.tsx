import React from 'react';
import { RoundedBox } from '@react-three/drei';
import { InteractiveStation } from '../InteractiveStation';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { BookSpec, RealisticBook } from '../models/BookModels';

const BOOKSHELF_BOOKS: BookSpec[] = [
  // Top open shelf (Y = 1.48)
  { width: 0.044, height: 0.25, depth: 0.21, color: '#1e3a5f', bandColor: '#fbbf24', position: [-0.42, 1.605, 0.01] },
  { width: 0.036, height: 0.23, depth: 0.2, color: '#27272a', bandColor: '#38bdf8', position: [-0.378, 1.595, 0.01] },
  { width: 0.048, height: 0.26, depth: 0.21, color: '#7f1d1d', bandColor: '#fde68a', position: [-0.334, 1.61, 0.01] },
  { width: 0.034, height: 0.22, depth: 0.19, color: '#0f766e', bandColor: '#e2e8f0', position: [-0.29, 1.59, 0.01] },
  { width: 0.038, height: 0.24, depth: 0.2, color: '#78350f', bandColor: '#fef3c7', position: [-0.215, 1.592, 0.01], rotation: [0, 0, -0.22] },

  // Middle open shelf (Y = 1.04)
  { width: 0.046, height: 0.26, depth: 0.21, color: '#18181b', bandColor: '#22d3ee', position: [0.16, 1.17, 0.01] },
  { width: 0.038, height: 0.24, depth: 0.2, color: '#9a3412', bandColor: '#fed7aa', position: [0.204, 1.16, 0.01] },
  { width: 0.044, height: 0.25, depth: 0.21, color: '#14532d', bandColor: '#fde68a', position: [0.248, 1.165, 0.01] },
  { width: 0.04, height: 0.24, depth: 0.2, color: '#334155', bandColor: '#cbd5e1', position: [0.292, 1.16, 0.01] },
  { width: 0.036, height: 0.23, depth: 0.2, color: '#312e81', bandColor: '#e2e8f0', position: [0.36, 1.15, 0.01], rotation: [0, 0, -0.2] },

  // Lower open shelf (Y = 0.60)
  { width: 0.044, height: 0.27, depth: 0.22, color: '#1f2937', bandColor: '#f59e0b', position: [-0.26, 0.625, 0.01], rotation: [0, 0.04, Math.PI / 2] },
  { width: 0.04, height: 0.25, depth: 0.21, color: '#78350f', bandColor: '#fde68a', position: [-0.26, 0.668, 0.01], rotation: [0, -0.05, Math.PI / 2] },
  { width: 0.038, height: 0.24, depth: 0.2, color: '#1e3a5f', bandColor: '#bae6fd', position: [0.28, 0.72, 0.01] },
  { width: 0.042, height: 0.25, depth: 0.21, color: '#831843', bandColor: '#fbcfe8', position: [0.324, 0.725, 0.01] },
];

/**
 * Station 3: Industrial Wood & Black-Steel Bookshelf (West Wall, Z = 1.15).
 * Lower 2-door cabinet + 3 open shelves with glowing underlights, books & warm orb lamp.
 */
export const BookshelfStation: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';
  const woodColor = isNight ? '#754e32' : '#9c6e49';

  return (
    <group position={[-3.22, 0, 1.15]} rotation={[0, Math.PI / 2, 0]}>
      <InteractiveStation
        stationId="skills"
        label="Tech Stack"
        accentColor="#34d399"
        indicatorPosition={[0, 0.04, 0.36]}
      >
        {/* Black Steel Frame Posts */}
        {[
          [-0.56, 0.96, -0.19],
          [0.56, 0.96, -0.19],
          [-0.56, 0.96, 0.19],
          [0.56, 0.96, 0.19],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} castShadow>
            <boxGeometry args={[0.032, 1.92, 0.032]} />
            <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.35} />
          </mesh>
        ))}

        {/* Lower 2-Door Wooden Cabinet Base */}
        <RoundedBox args={[1.1, 0.54, 0.38]} radius={0.008} smoothness={2} position={[0, 0.31, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.62} />
        </RoundedBox>
        {[-0.26, 0.26].map((dx, i) => (
          <group key={i} position={[dx, 0.31, 0.192]}>
            <mesh>
              <boxGeometry args={[0.5, 0.48, 0.012]} />
              <meshStandardMaterial color={isNight ? '#634128' : '#8a5f3d'} roughness={0.6} />
            </mesh>
            <mesh position={[i === 0 ? 0.2 : -0.2, 0, 0.012]}>
              <boxGeometry args={[0.016, 0.07, 0.014]} />
              <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
            </mesh>
          </group>
        ))}

        {/* 4 Wood Shelves (Y = 0.59, 1.03, 1.47, 1.91) with subtle under-shelf LED strips */}
        {[0.59, 1.03, 1.47, 1.91].map((y, idx) => (
          <group key={y} position={[0, y, 0]}>
            <RoundedBox args={[1.12, 0.028, 0.39]} radius={0.006} smoothness={2} castShadow receiveShadow>
              <meshStandardMaterial color={woodColor} roughness={0.58} />
            </RoundedBox>
            {idx < 3 && (
              <mesh position={[0, -0.016, -0.14]}>
                <boxGeometry args={[1.0, 0.005, 0.018]} />
                <meshBasicMaterial color={idx === 1 ? '#38bdf8' : '#fde68a'} />
              </mesh>
            )}
          </group>
        ))}

        {/* Realistic Multi-Part Books */}
        {BOOKSHELF_BOOKS.map((book, idx) => (
          <RealisticBook key={idx} {...book} />
        ))}

        {/* Shelf Ceramic Vase & Mini Decor Cubes */}
        <mesh position={[-0.3, 1.14, 0.02]} castShadow>
          <cylinderGeometry args={[0.055, 0.07, 0.18, 16]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.42} />
        </mesh>
        <RoundedBox args={[0.14, 0.14, 0.14]} radius={0.012} smoothness={2} position={[0.25, 1.56, 0.02]} castShadow>
          <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.35} />
        </RoundedBox>

        {/* Top Shelf Warm Glowing Glass Orb Lamp & Small Plant */}
        <group position={[0.32, 1.93, 0.02]}>
          <mesh position={[0, 0.015, 0]}>
            <cylinderGeometry args={[0.05, 0.055, 0.03, 14]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.095, 0]}>
            <sphereGeometry args={[0.068, 18, 18]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={isNight ? 1.2 : 0.35}
            />
          </mesh>
        </group>
        <group position={[-0.36, 1.93, 0.02]}>
          <mesh position={[0, 0.04, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.04, 0.08, 12]} />
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.11, 0]} castShadow>
            <dodecahedronGeometry args={[0.065, 0]} />
            <meshStandardMaterial color="#15803d" roughness={0.65} />
          </mesh>
        </group>
      </InteractiveStation>
    </group>
  );
};
