import React from 'react';
import { RoundedBox, Text } from '@react-three/drei';

/**
 * Realistic 3D Holy Bible matching reference:
 * - Rounded dark charcoal leather cover
 * - 6 gold spine ribs along the rounded spine
 * - Recessed cream page block
 * - Gold embossed "HOLY BIBLE" title & gold cross on cover
 * - Red satin ribbon bookmark extending from bottom page edge
 */
export const HolyBibleModel: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const coverColor = '#272932';
  const goldColor = '#eab308';

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Cream Page Block */}
      <mesh position={[0.006, 0.028, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.178, 0.044, 0.242]} />
        <meshStandardMaterial color="#e7e0cf" roughness={0.9} />
      </mesh>

      {/* Bottom Leather Cover */}
      <RoundedBox args={[0.19, 0.008, 0.256]} radius={0.003} smoothness={2} position={[0, 0.004, 0]} castShadow>
        <meshStandardMaterial color={coverColor} roughness={0.62} />
      </RoundedBox>

      {/* Top Leather Cover */}
      <RoundedBox args={[0.19, 0.008, 0.256]} radius={0.003} smoothness={2} position={[0, 0.052, 0]} castShadow>
        <meshStandardMaterial color={coverColor} roughness={0.62} />
      </RoundedBox>

      {/* Rounded Left Spine */}
      <mesh position={[-0.092, 0.028, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, 0.256, 14, 1, false, Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color={coverColor} roughness={0.58} />
      </mesh>

      {/* 6 Raised Gold Spine Ribs */}
      {[-0.095, -0.057, -0.019, 0.019, 0.057, 0.095].map((rz, idx) => (
        <mesh key={idx} position={[-0.094, 0.028, rz]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.0305, 0.0305, 0.011, 14, 1, false, Math.PI / 2, Math.PI]} />
          <meshStandardMaterial color={goldColor} metalness={0.85} roughness={0.22} />
        </mesh>
      ))}

      {/* Gold Embossed Title "HOLY BIBLE" on Top Cover */}
      <Text
        position={[0.008, 0.057, -0.068]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.018}
        fontWeight={700}
        color={goldColor}
        anchorX="center"
        anchorY="middle"
      >
        HOLY
      </Text>
      <Text
        position={[0.008, 0.057, -0.044]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.022}
        fontWeight={700}
        color={goldColor}
        anchorX="center"
        anchorY="middle"
      >
        BIBLE
      </Text>

      {/* Raised Gold Cross on Top Cover */}
      <group position={[0.008, 0.057, 0.032]}>
        <mesh>
          <boxGeometry args={[0.014, 0.004, 0.072]} />
          <meshStandardMaterial color={goldColor} metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, -0.012]}>
          <boxGeometry args={[0.048, 0.004, 0.014]} />
          <meshStandardMaterial color={goldColor} metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      {/* Red Satin Ribbon Bookmark peeking from bottom edge */}
      <mesh position={[-0.035, 0.008, 0.132]} rotation={[0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.016, 0.003, 0.032]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.55} />
      </mesh>
    </group>
  );
};
