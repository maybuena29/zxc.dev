import React from 'react';
import { RoundedBox } from '@react-three/drei';

export interface BookSpec {
  width: number;  // spine thickness (X when upright)
  height: number; // tallness (Y when upright)
  depth: number;  // Z
  color: string;
  bandColor?: string;
  position: [number, number, number];
  rotation?: [number, number, number];
}

/**
 * Multi-part realistic book:
 * - Outer front/back covers & rounded spine
 * - Recessed cream paper page block visible at top/fore-edge
 * - Contrast spine label band
 */
export const RealisticBook: React.FC<BookSpec> = ({
  width,
  height,
  depth,
  color,
  bandColor = '#e2e8f0',
  position,
  rotation = [0, 0, 0],
}) => {
  const coverThickness = 0.004;
  const pageWidth = Math.max(0.012, width - coverThickness * 2);
  const pageHeight = height - 0.008;
  const pageDepth = depth - 0.006;

  return (
    <group position={position} rotation={rotation}>
      {/* Cream Paper Page Block */}
      <mesh position={[0, 0, -0.002]} castShadow receiveShadow>
        <boxGeometry args={[pageWidth, pageHeight, pageDepth]} />
        <meshStandardMaterial color="#e8e1cf" roughness={0.92} />
      </mesh>

      {/* Left Cover Board */}
      <mesh position={[-(width - coverThickness) / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[coverThickness, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.62} metalness={0.05} />
      </mesh>

      {/* Right Cover Board */}
      <mesh position={[(width - coverThickness) / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[coverThickness, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.62} metalness={0.05} />
      </mesh>

      {/* Rounded Front Spine (+Z faces viewer) */}
      <RoundedBox
        args={[width, height, 0.012]}
        radius={0.004}
        smoothness={2}
        position={[0, 0, depth / 2 - 0.004]}
        castShadow
      >
        <meshStandardMaterial color={color} roughness={0.58} metalness={0.06} />
      </RoundedBox>

      {/* Subtle Spine Title Label Band */}
      <mesh position={[0, height * 0.18, depth / 2 + 0.0025]}>
        <boxGeometry args={[width * 0.72, height * 0.16, 0.002]} />
        <meshStandardMaterial color={bandColor} roughness={0.5} metalness={0.15} />
      </mesh>
    </group>
  );
};
