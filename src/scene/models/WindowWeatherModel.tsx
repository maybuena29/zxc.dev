import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getBrowserSkyPhase,
  SkyPhase,
  useWorkspaceStore,
} from '../../store/useWorkspaceStore';
import {
  getDynamicWindowSkyTexture,
  getWindowRainGlassTexture,
} from '../canvasTextures';

/**
 * Tall 3x2 Modern Architectural Window (matched to reference images):
 * - Slim matte-black structural mullions (3 vertical bays x 2 rows)
 * - Live browser-time sky phase + tall lit cityscape + moody clouds
 * - Vertical condensation rain streaks on glass during rain/storm + falling 3D particles
 */
export const WindowWeatherModel: React.FC = () => {
  const weather = useWorkspaceStore((s) => s.weather);
  const qualityTier = useWorkspaceStore((s) => s.qualityTier);
  const reduceMotion = useWorkspaceStore((s) => s.reduceMotion);

  const [skyPhase, setSkyPhase] = useState<SkyPhase>(() => getBrowserSkyPhase());

  useEffect(() => {
    const id = window.setInterval(() => {
      setSkyPhase(getBrowserSkyPhase());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const skyTex = useMemo(
    () => getDynamicWindowSkyTexture(skyPhase, weather),
    [skyPhase, weather]
  );
  const rainGlassTex = useMemo(() => getWindowRainGlassTexture(), []);

  const particlesRef = useRef<THREE.Points>(null);
  const flashMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const lightningTimer = useRef(0);

  const particleCount =
    qualityTier === 'high' ? 110 : qualityTier === 'medium' ? 60 : 28;

  const particleGeo = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(110 * 3);
    for (let i = 0; i < 110; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1.78;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2.02;
      positions[i * 3 + 2] = -0.04 - Math.random() * 0.1;
    }
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, []);

  const isRain = weather === 'rain' || weather === 'storm';
  const isSnow = weather === 'snow';

  useFrame(({ clock }, delta) => {
    if (reduceMotion) return;

    if (particlesRef.current && (isRain || isSnow)) {
      const attr = particlesRef.current.geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const t = clock.getElapsedTime();

      for (let i = 0; i < particleCount; i++) {
        if (isRain) {
          arr[i * 3 + 1] -= delta * (weather === 'storm' ? 4.2 : 2.8);
          arr[i * 3] += delta * (weather === 'storm' ? 0.55 : 0.1);
        } else {
          arr[i * 3 + 1] -= delta * 0.45;
          arr[i * 3] += Math.sin(t * 1.6 + i) * delta * 0.2;
        }
        if (arr[i * 3 + 1] < -1.0) arr[i * 3 + 1] = 1.0;
        if (arr[i * 3] > 0.89) arr[i * 3] = -0.89;
        if (arr[i * 3] < -0.89) arr[i * 3] = 0.89;
      }
      attr.needsUpdate = true;
    }

    if (flashMatRef.current) {
      if (weather === 'storm') {
        lightningTimer.current -= delta;
        if (lightningTimer.current <= 0) {
          lightningTimer.current = 4.0 + Math.random() * 4.5;
          flashMatRef.current.opacity = 0.52;
        } else {
          flashMatRef.current.opacity = Math.max(
            0,
            flashMatRef.current.opacity - delta * 2.4
          );
        }
      } else {
        flashMatRef.current.opacity = 0;
      }
    }
  });

  const windowGlowColor =
    weather === 'snow'
      ? '#e0f2fe'
      : skyPhase === 'sunset'
        ? '#fdba74'
        : skyPhase === 'dawn'
          ? '#fbcfe8'
          : skyPhase === 'day'
            ? '#bae6fd'
            : '#38bdf8';

  // Window size: 1.92m wide x 2.18m tall centered at Z = -1.74, Y = 1.77
  return (
    <group position={[-3.52, 1.77, -1.74]} rotation={[0, Math.PI / 2, 0]}>
      {/* Hollow 4-Bar Slim Architectural Frame */}
      <mesh position={[0, 1.08, 0]} castShadow>
        <boxGeometry args={[1.98, 0.07, 0.16]} />
        <meshStandardMaterial color="#0b0f17" roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh position={[0, -1.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.07, 0.22]} />
        <meshStandardMaterial color="#18202c" roughness={0.48} metalness={0.25} />
      </mesh>
      {[-0.96, 0.96].map((fx) => (
        <mesh key={fx} position={[fx, 0, 0]} castShadow>
          <boxGeometry args={[0.07, 2.2, 0.16]} />
          <meshStandardMaterial color="#0b0f17" roughness={0.45} metalness={0.35} />
        </mesh>
      ))}

      {/* Enclosed Exterior Sky Shadowbox */}
      <mesh position={[0, 1.07, -0.14]}>
        <boxGeometry args={[1.9, 0.04, 0.2]} />
        <meshStandardMaterial color="#090d16" />
      </mesh>
      <mesh position={[0, -1.07, -0.14]}>
        <boxGeometry args={[1.9, 0.04, 0.2]} />
        <meshStandardMaterial color="#090d16" />
      </mesh>
      {[-0.94, 0.94].map((sx) => (
        <mesh key={sx} position={[sx, 0, -0.14]}>
          <boxGeometry args={[0.04, 2.16, 0.2]} />
          <meshStandardMaterial color="#090d16" />
        </mesh>
      ))}
      <mesh position={[0, 0, -0.23]}>
        <boxGeometry args={[1.96, 2.2, 0.03]} />
        <meshStandardMaterial color="#0b0f17" roughness={0.85} />
      </mesh>

      {/* Live Browser-Time Sky & Detailed Cityscape Backdrop */}
      <mesh position={[0, 0, -0.2]}>
        <planeGeometry args={[1.86, 2.12]} />
        <meshBasicMaterial map={skyTex} />
      </mesh>

      {/* Storm Lightning Flash Overlay */}
      <mesh position={[0, 0, -0.17]}>
        <planeGeometry args={[1.86, 2.12]} />
        <meshBasicMaterial
          ref={flashMatRef}
          color="#e0f2fe"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* Falling Rain / Snow Particles */}
      {(isRain || isSnow) && (
        <points ref={particlesRef} geometry={particleGeo}>
          <pointsMaterial
            color={isSnow ? '#ffffff' : '#bae6fd'}
            size={isSnow ? 0.044 : 0.028}
            transparent
            opacity={isSnow ? 0.92 : 0.78}
            depthWrite={false}
          />
        </points>
      )}

      {/* Rain-Streaked Glass Overlay (when raining/storming) */}
      {isRain && (
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[1.84, 2.08]} />
          <meshBasicMaterial
            map={rainGlassTex}
            transparent
            opacity={0.75}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Architectural Glass Reflection Pane */}
      <mesh position={[0, 0, 0.022]}>
        <planeGeometry args={[1.84, 2.08]} />
        <meshPhysicalMaterial
          color={windowGlowColor}
          transparent
          opacity={weather === 'sunny' && skyPhase === 'day' ? 0.14 : 0.09}
          roughness={0.05}
          metalness={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* 3-Column x 2-Row Slim Dark Architectural Mullions (Reference Images 2 & 3) */}
      {[-0.31, 0.31].map((mx) => (
        <mesh key={mx} position={[mx, 0, 0.03]}>
          <boxGeometry args={[0.036, 2.1, 0.026]} />
          <meshStandardMaterial color="#0f172a" roughness={0.42} metalness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, -0.22, 0.03]}>
        <boxGeometry args={[1.88, 0.036, 0.026]} />
        <meshStandardMaterial color="#0f172a" roughness={0.42} metalness={0.35} />
      </mesh>

      {/* Exterior Window Sky Bounce Light into Room */}
      <pointLight
        position={[0, 0.1, 0.52]}
        intensity={skyPhase === 'day' ? 1.25 : skyPhase === 'night' ? 0.55 : 0.85}
        distance={4.2}
        decay={2}
        color={windowGlowColor}
      />
    </group>
  );
};
