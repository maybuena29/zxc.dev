import React from 'react';
import { RoundedBox } from '@react-three/drei';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { FloorMonsteraPlant } from './PlantModels';

/**
 * Plush 2-Seater Charcoal Sofa with throw pillows facing the desk (center-south, Z=1.35)
 * plus a lush corner potted plant beside the sofa-back console.
 */
export const LoungeAndDecorModels: React.FC = () => {
  const isNight = useWorkspaceStore((s) => s.theme === 'night');
  const fabric = isNight ? '#333945' : '#64748b';
  const cushion = isNight ? '#3c4352' : '#738196';
  const pillow = isNight ? '#9a8e7c' : '#cbd5e1';

  return (
    <group>
      {/* 2-Seater Cozy Charcoal Sofa facing the Desk (-Z) */}
      <group position={[0.2, 0, 1.35]}>
        {/* Sofa Base Frame */}
        <RoundedBox args={[2.04, 0.24, 0.88]} radius={0.03} smoothness={3} position={[0, 0.16, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={fabric} roughness={0.88} />
        </RoundedBox>

        {/* Left & Right Seat Cushions */}
        {[-0.45, 0.45].map((cx) => (
          <RoundedBox
            key={cx}
            args={[0.88, 0.14, 0.78]}
            radius={0.04}
            smoothness={4}
            position={[cx, 0.34, -0.02]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={cushion} roughness={0.86} />
          </RoundedBox>
        ))}

        {/* Wide Side Armrests */}
        {[-0.95, 0.95].map((ax) => (
          <RoundedBox
            key={ax}
            args={[0.18, 0.46, 0.88]}
            radius={0.04}
            smoothness={4}
            position={[ax, 0.38, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={fabric} roughness={0.88} />
          </RoundedBox>
        ))}

        {/* Backrest Frame & Dual Plush Back Cushions */}
        <RoundedBox args={[1.9, 0.56, 0.18]} radius={0.04} smoothness={4} position={[0, 0.48, 0.35]} castShadow receiveShadow>
          <meshStandardMaterial color={fabric} roughness={0.88} />
        </RoundedBox>
        {[-0.44, 0.44].map((bx) => (
          <RoundedBox
            key={bx}
            args={[0.84, 0.38, 0.16]}
            radius={0.045}
            smoothness={4}
            position={[bx, 0.55, 0.22]}
            rotation={[-0.14, 0, 0]}
            castShadow
          >
            <meshStandardMaterial color={cushion} roughness={0.88} />
          </RoundedBox>
        ))}

        {/* Two Soft Throw Pillows */}
        <RoundedBox
          args={[0.28, 0.24, 0.09]}
          radius={0.03}
          smoothness={3}
          position={[-0.64, 0.48, 0.08]}
          rotation={[-0.25, 0.35, 0.12]}
          castShadow
        >
          <meshStandardMaterial color={pillow} roughness={0.9} />
        </RoundedBox>
        <RoundedBox
          args={[0.28, 0.24, 0.09]}
          radius={0.03}
          smoothness={3}
          position={[0.64, 0.48, 0.08]}
          rotation={[-0.25, -0.35, -0.12]}
          castShadow
        >
          <meshStandardMaterial color={pillow} roughness={0.9} />
        </RoundedBox>
      </group>

      {/* Lush Monstera Plant beside the Sofa-Back Console */}
      <FloorMonsteraPlant position={[1.42, 0, 2.02]} />
    </group>
  );
};
