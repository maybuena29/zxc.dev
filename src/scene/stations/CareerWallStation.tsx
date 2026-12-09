import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { InteractiveStation } from '../InteractiveStation';
import { getCareerWallTexture } from '../canvasTextures';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

/**
 * Station 4: Framed Career Timeline Display on the North Wall right of the desk.
 */
export const CareerWallStation: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';
  const careerTex = useMemo(() => getCareerWallTexture(), []);

  return (
    <group position={[2.68, 1.65, -3.18]}>
      <InteractiveStation
        stationId="experience"
        label="Career Timeline"
        accentColor="#a78bfa"
        indicatorPosition={[0, -0.88, 0.48]}
      >
        <RoundedBox args={[0.88, 1.12, 0.036]} radius={0.01} smoothness={2} castShadow>
          <meshStandardMaterial color="#0b0f17" metalness={0.45} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0, 0.021]}>
          <planeGeometry args={[0.78, 1.02]} />
          <meshStandardMaterial
            map={careerTex}
            emissive="#ffffff"
            emissiveMap={careerTex}
            emissiveIntensity={isNight ? 0.58 : 0.3}
          />
        </mesh>
      </InteractiveStation>
    </group>
  );
};
