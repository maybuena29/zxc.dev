import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { InteractiveStation } from '../InteractiveStation';
import { getProjectMonitorTexture, getSchematicPosterTexture } from '../canvasTextures';
import { featuredProjects, projectsData } from '../../data/portfolioData';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

const ACCENTS = ['#22d3ee', '#38bdf8', '#34d399'];

/**
 * Station 2: Framed Technical Project Showcase Displays on the West Wall
 * with matched aspect ratios so no text or layout appears stretched.
 */
export const ProjectRigStation: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';

  const screenA = useMemo(() => {
    const p = featuredProjects[0];
    return p
      ? getProjectMonitorTexture(p.id, p.title, p.category, ACCENTS[0], p.technologies)
      : null;
  }, []);

  const screenB = useMemo(() => {
    const p = featuredProjects[1];
    return p
      ? getProjectMonitorTexture(p.id, p.title, p.category, ACCENTS[1], p.technologies)
      : null;
  }, []);

  const posterB = useMemo(
    () =>
      getSchematicPosterTexture('systems', 'SYSTEMS', [
        `${projectsData.length} Shipped Projects`,
        'Laravel • React • TS',
        'Three.js • MySQL',
      ]),
    []
  );

  return (
    <group position={[-3.48, 0, 0.05]} rotation={[0, Math.PI / 2, 0]}>
      <InteractiveStation
        stationId="projects"
        label="Projects"
        accentColor="#38bdf8"
        indicatorPosition={[0, 0.04, 0.28]}
      >
        {/* Dual Landscape Project Showcase Frame between Window & Bookshelf */}
        <group position={[0.12, 1.72, 0.02]}>
          <RoundedBox args={[0.88, 1.18, 0.04]} radius={0.01} smoothness={2} castShadow>
            <meshStandardMaterial color="#0b0f17" roughness={0.45} metalness={0.35} />
          </RoundedBox>
          {screenA && (
            <mesh position={[0, 0.27, 0.023]}>
              <planeGeometry args={[0.76, 0.475]} />
              <meshStandardMaterial
                map={screenA}
                emissive="#ffffff"
                emissiveMap={screenA}
                emissiveIntensity={isNight ? 0.65 : 0.35}
              />
            </mesh>
          )}
          {screenB && (
            <mesh position={[0, -0.27, 0.023]}>
              <planeGeometry args={[0.76, 0.475]} />
              <meshStandardMaterial
                map={screenB}
                emissive="#ffffff"
                emissiveMap={screenB}
                emissiveIntensity={isNight ? 0.65 : 0.35}
              />
            </mesh>
          )}
        </group>

        {/* Portrait Framed Schematic Poster above South-West Side Console */}
        <group position={[-2.28, 1.65, 0.02]}>
          <RoundedBox args={[0.78, 1.05, 0.04]} radius={0.01} smoothness={2} castShadow>
            <meshStandardMaterial color="#0b0f17" roughness={0.45} metalness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[0.68, 0.94]} />
            <meshStandardMaterial
              map={posterB}
              emissive="#ffffff"
              emissiveMap={posterB}
              emissiveIntensity={isNight ? 0.42 : 0.18}
            />
          </mesh>
        </group>
      </InteractiveStation>
    </group>
  );
};
