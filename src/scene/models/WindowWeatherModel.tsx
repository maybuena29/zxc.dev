import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getBrowserSkyPhase,
  SkyPhase,
  useWorkspaceStore,
} from '../../store/useWorkspaceStore';
import { getDynamicWindowSkyTexture } from '../canvasTextures';

/**
 * Recessed West-Wall Studio Window with:
 * - Hollow 4-bar architectural frame (no opaque box blocking the glass)
 * - Automatic browser-time sky phase (dawn, day, sunset, night)
 * - Randomized/selectable live weather (sunny, rain, storm, snow, cloudy)
 * - Self-contained parallax sky shadowbox tucked cleanly behind the West wall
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

  const particlesRef = useRef<THREE.Points>(null);
  const flashMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const lightningTimer = useRef(0);

  const particleCount =
    qualityTier === 'high' ? 90 : qualityTier === 'medium' ? 50 : 24;

  const particleGeo = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1.42;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1.62;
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
          arr[i * 3 + 1] -= delta * (weather === 'storm' ? 3.8 : 2.5);
          arr[i * 3] += delta * (weather === 'storm' ? 0.55 : 0.12);
        } else {
          arr[i * 3 + 1] -= delta * 0.42;
          arr[i * 3] += Math.sin(t * 1.6 + i) * delta * 0.18;
        }
        if (arr[i * 3 + 1] < -0.82) arr[i * 3 + 1] = 0.82;
        if (arr[i * 3] > 0.71) arr[i * 3] = -0.71;
        if (arr[i * 3] < -0.71) arr[i * 3] = 0.71;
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

  return (
    <group position={[-3.52, 1.85, -1.75]} rotation={[0, Math.PI / 2, 0]}>
      {/* Hollow 4-Bar Architectural Window Frame */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <boxGeometry args={[1.66, 0.08, 0.16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.68, 0.08, 0.22]} />
        <meshStandardMaterial color="#1e293b" roughness={0.48} />
      </mesh>
      {[-0.79, 0.79].map((fx) => (
        <mesh key={fx} position={[fx, 0, 0]} castShadow>
          <boxGeometry args={[0.08, 1.84, 0.16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
      ))}

      {/* Enclosed Exterior Sky Shadowbox Sides (open front, capped back & sides) */}
      <mesh position={[0, 0.9, -0.14]}>
        <boxGeometry args={[1.56, 0.04, 0.2]} />
        <meshStandardMaterial color="#090d16" />
      </mesh>
      <mesh position={[0, -0.9, -0.14]}>
        <boxGeometry args={[1.56, 0.04, 0.2]} />
        <meshStandardMaterial color="#090d16" />
      </mesh>
      {[-0.77, 0.77].map((sx) => (
        <mesh key={sx} position={[sx, 0, -0.14]}>
          <boxGeometry args={[0.04, 1.8, 0.2]} />
          <meshStandardMaterial color="#090d16" />
        </mesh>
      ))}
      {/* Exterior Back Cap (so back of diorama stays clean dark matte) */}
      <mesh position={[0, 0, -0.23]}>
        <boxGeometry args={[1.62, 1.84, 0.03]} />
        <meshStandardMaterial color="#0b0f17" roughness={0.85} />
      </mesh>

      {/* Live Browser-Time Sky & City Skyline Backdrop (facing +Z into the room) */}
      <mesh position={[0, 0, -0.2]}>
        <planeGeometry args={[1.52, 1.74]} />
        <meshBasicMaterial map={skyTex} />
      </mesh>

      {/* Storm Lightning Flash Overlay */}
      <mesh position={[0, 0, -0.17]}>
        <planeGeometry args={[1.52, 1.74]} />
        <meshBasicMaterial
          ref={flashMatRef}
          color="#e0f2fe"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* Weather Particles (Rain / Storm / Snow) */}
      {(isRain || isSnow) && (
        <points ref={particlesRef} geometry={particleGeo}>
          <pointsMaterial
            color={isSnow ? '#ffffff' : '#bae6fd'}
            size={isSnow ? 0.042 : 0.03}
            transparent
            opacity={isSnow ? 0.92 : 0.8}
            depthWrite={false}
          />
        </points>
      )}

      {/* Subtle Transparent Window Glass */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[1.5, 1.72]} />
        <meshPhysicalMaterial
          color={windowGlowColor}
          transparent
          opacity={0.08}
          roughness={0.06}
          metalness={0.08}
          depthWrite={false}
        />
      </mesh>

      {/* Center Horizontal Window Mullion */}
      <mesh position={[0, 0.06, 0.028]}>
        <boxGeometry args={[1.5, 0.028, 0.018]} />
        <meshStandardMaterial color="#111827" roughness={0.4} />
      </mesh>

      {/* Gathered Top Venetian Blinds (4 slats at top so sky/weather stays visible) */}
      {[0.8, 0.74, 0.68, 0.62].map((by) => (
        <mesh key={by} position={[0, by, 0.034]} rotation={[0.28, 0, 0]}>
          <boxGeometry args={[1.46, 0.032, 0.008]} />
          <meshStandardMaterial color="#1e2533" roughness={0.5} />
        </mesh>
      ))}

      {/* Subtle Exterior Sky Bounce Light */}
      <pointLight
        position={[0, 0.1, 0.45]}
        intensity={skyPhase === 'day' ? 1.1 : skyPhase === 'night' ? 0.45 : 0.75}
        distance={3.6}
        decay={2}
        color={windowGlowColor}
      />
    </group>
  );
};
