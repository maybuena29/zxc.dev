import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { getGamingChairBackTexture } from '../canvasTextures';

/**
 * Realistic Black & Gold Racing Gaming Chair (Reference Image 5):
 * - 5-star black wheelbase with silver-ringed twin caster wheels
 * - Retractable black footrest tucked under seat
 * - Bucket seat with gold side bolster accents
 * - Tall racing backrest with gold flame wings & 6 gold magatama emblems
 * - Velvet lumbar pillow & contoured headrest pillow with gold stripes
 * - 4D adjustable black armrests with silver collars
 */
export const ChairModel: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position = [0, 0, -1.62], rotation = [0, 0, 0] }) => {
  const chairBackTex = useMemo(() => getGamingChairBackTexture(), []);
  const legAngles = [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5);

  const blackLeather = '#14151a';
  const velvet = '#0f1014';
  const gold = '#eab308';

  return (
    <group position={position} rotation={rotation}>
      {/* 5-Spoke Wheelbase + Silver-Rimmed Casters */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.048, 0.058, 0.06, 16]} />
        <meshStandardMaterial color="#18181b" metalness={0.65} roughness={0.3} />
      </mesh>
      {legAngles.map((ang, i) => {
        const lx = Math.sin(ang) * 0.16;
        const lz = Math.cos(ang) * 0.16;
        const wx = Math.sin(ang) * 0.31;
        const wz = Math.cos(ang) * 0.31;
        return (
          <group key={i}>
            <mesh
              position={[lx, 0.074, lz]}
              rotation={[0.14 * Math.cos(ang), ang, -0.14 * Math.sin(ang)]}
              castShadow
            >
              <boxGeometry args={[0.034, 0.028, 0.32]} />
              <meshStandardMaterial color="#18181b" metalness={0.6} roughness={0.32} />
            </mesh>
            {/* Caster Wheel + Silver Rim */}
            <group position={[wx, 0.028, wz]} rotation={[0, ang, Math.PI / 2]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.028, 0.028, 0.024, 14]} />
                <meshStandardMaterial color="#090d16" roughness={0.75} />
              </mesh>
              <mesh position={[0, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.013, 0.02, 14]} />
                <meshBasicMaterial color="#cbd5e1" />
              </mesh>
              <mesh position={[0, -0.013, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.013, 0.02, 14]} />
                <meshBasicMaterial color="#cbd5e1" />
              </mesh>
            </group>
          </group>
        );
      })}

      {/* Gas Lift Piston & Mechanism */}
      <mesh position={[0, 0.27, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.034, 0.32, 14]} />
        <meshStandardMaterial color="#111827" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.42, 0.02]} castShadow>
        <boxGeometry args={[0.24, 0.05, 0.26]} />
        <meshStandardMaterial color="#090d16" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Retractable Under-Seat Footrest (tucked forward under seat) */}
      <group position={[0, 0.385, -0.16]}>
        <RoundedBox args={[0.32, 0.045, 0.18]} radius={0.015} smoothness={2} castShadow>
          <meshStandardMaterial color={velvet} roughness={0.85} />
        </RoundedBox>
        {[-0.1, 0.1].map((rx) => (
          <mesh key={rx} position={[rx, 0.028, 0.1]}>
            <cylinderGeometry args={[0.008, 0.008, 0.18, 8]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* Contoured Bucket Seat Cushion */}
      <RoundedBox
        args={[0.52, 0.095, 0.5]}
        radius={0.035}
        smoothness={4}
        position={[0, 0.48, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={blackLeather} roughness={0.55} />
      </RoundedBox>
      {/* Gold-Accented Seat Side Bolsters */}
      {[-0.23, 0.23].map((bx) => (
        <RoundedBox
          key={bx}
          args={[0.085, 0.105, 0.48]}
          radius={0.028}
          smoothness={3}
          position={[bx, 0.505, 0.01]}
          rotation={[0, 0, bx > 0 ? -0.18 : 0.18]}
          castShadow
        >
          <meshStandardMaterial color={gold} roughness={0.45} />
        </RoundedBox>
      ))}

      {/* Tall Racing Backrest Shell (back faces +Z into room, front graphic faces -Z toward desk) */}
      <group position={[0, 0.92, 0.21]} rotation={[0.08, 0, 0]}>
        {/* Main Backrest Cushion */}
        <RoundedBox args={[0.48, 0.8, 0.09]} radius={0.035} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial color={blackLeather} roughness={0.55} />
        </RoundedBox>

        {/* Front Graphic Face (facing -Z toward monitor, visible when orbited/angled) */}
        <mesh position={[0, 0.02, -0.047]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.44, 0.72]} />
          <meshStandardMaterial map={chairBackTex} roughness={0.58} />
        </mesh>

        {/* Rear Gold Center Stripe & Trim (visible from Overview camera behind chair!) */}
        <mesh position={[0, 0.04, 0.047]}>
          <boxGeometry args={[0.018, 0.62, 0.004]} />
          <meshStandardMaterial color={gold} roughness={0.35} metalness={0.3} />
        </mesh>

        {/* Angled Gold & Black Racing Side Wings */}
        {[-0.245, 0.245].map((wx) => (
          <RoundedBox
            key={wx}
            args={[0.07, 0.66, 0.12]}
            radius={0.022}
            smoothness={3}
            position={[wx, -0.02, -0.025]}
            rotation={[0, wx > 0 ? 0.38 : -0.38, 0]}
            castShadow
          >
            <meshStandardMaterial color={gold} roughness={0.42} />
          </RoundedBox>
        ))}

        {/* Velvet Lumbar Cushion with Gold Flame Accents */}
        <group position={[0, -0.18, -0.07]}>
          <RoundedBox args={[0.34, 0.2, 0.075]} radius={0.032} smoothness={3} castShadow>
            <meshStandardMaterial color={velvet} roughness={0.88} />
          </RoundedBox>
          {[-0.12, 0.12].map((fx) => (
            <mesh key={fx} position={[fx, -0.03, -0.039]}>
              <boxGeometry args={[0.03, 0.09, 0.004]} />
              <meshStandardMaterial color={gold} roughness={0.4} />
            </mesh>
          ))}
        </group>

        {/* Contoured Headrest Pillow with Gold Stripes & Strap */}
        <group position={[0, 0.34, -0.055]}>
          <RoundedBox args={[0.28, 0.15, 0.075]} radius={0.032} smoothness={3} castShadow>
            <meshStandardMaterial color={velvet} roughness={0.88} />
          </RoundedBox>
          {/* Gold Headrest Side Stripes */}
          {[-0.1, 0.1].map((sx) => (
            <mesh key={sx} position={[sx, 0, -0.039]}>
              <boxGeometry args={[0.035, 0.05, 0.004]} />
              <meshStandardMaterial color={gold} roughness={0.4} />
            </mesh>
          ))}
          {/* Elastic Strap around Top of Chair Backrest (visible from behind!) */}
          <mesh position={[0, 0, 0.06]}>
            <boxGeometry args={[0.3, 0.032, 0.09]} />
            <meshStandardMaterial color="#090d16" roughness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Dual 4D Armrests with Silver Collar Rings */}
      {[-0.295, 0.295].map((x) => (
        <group key={x} position={[x, 0.56, 0.02]}>
          <mesh position={[0, -0.03, 0]} castShadow>
            <boxGeometry args={[0.034, 0.21, 0.044]} />
            <meshStandardMaterial color="#18181b" metalness={0.55} roughness={0.35} />
          </mesh>
          {/* Silver Adjustment Collar */}
          <mesh position={[0, 0.052, 0]}>
            <boxGeometry args={[0.04, 0.012, 0.05]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
          </mesh>
          <RoundedBox
            args={[0.082, 0.034, 0.26]}
            radius={0.014}
            smoothness={3}
            position={[0, 0.085, -0.02]}
            castShadow
          >
            <meshStandardMaterial color={velvet} roughness={0.78} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
};
