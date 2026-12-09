import React, { useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import type { StationId } from '../types/portfolio';

interface InteractiveStationProps {
  stationId: StationId;
  label: string;
  hint?: string;
  accentColor?: string;
  indicatorPosition?: [number, number, number];
  children: React.ReactNode;
}

/**
 * Shared interaction wrapper for all 7 portfolio stations.
 * Prevents accidental clicks while dragging the camera, shows unified hover
 * feedback & floating label, and glides + opens the matching HTML panel.
 */
export const InteractiveStation: React.FC<InteractiveStationProps> = ({
  stationId,
  label,
  hint = '',
  accentColor = '#22d3ee',
  indicatorPosition,
  children,
}) => {
  const [hovered, setHovered] = useState(false);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const activeStation = useWorkspaceStore((s) => s.activeStation);
  const focusedStation = useWorkspaceStore((s) => s.focusedStation);
  const focusAndOpenStation = useWorkspaceStore((s) => s.focusAndOpenStation);
  const setHoveredTarget = useWorkspaceStore((s) => s.setHoveredTarget);
  const reduceMotion = useWorkspaceStore((s) => s.reduceMotion);

  const isSelected = activeStation === stationId || focusedStation === stationId;

  useFrame(({ clock }) => {
    if (!ringRef.current || reduceMotion) return;
    const t = clock.getElapsedTime();
    const scale = hovered || isSelected ? 1.12 + Math.sin(t * 4) * 0.06 : 1 + Math.sin(t * 2) * 0.04;
    ringRef.current.scale.setScalar(scale);
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    setHoveredTarget({ id: stationId, label, hint });
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
    const current = useWorkspaceStore.getState().hoveredTarget;
    if (current?.id === stationId) {
      setHoveredTarget(null);
    }
    document.body.style.cursor = 'auto';
  };

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (useWorkspaceStore.getState().heldPropId) {
      return;
    }
    if (pointerDownPos.current) {
      const dx = e.clientX - pointerDownPos.current.x;
      const dy = e.clientY - pointerDownPos.current.y;
      if (dx * dx + dy * dy > 64) {
        // Dragged camera rather than intentional click/tap
        return;
      }
    }
    focusAndOpenStation(stationId);
  };

  return (
    <group
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    >
      {children}

      {indicatorPosition && (
        <group position={indicatorPosition}>
          <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.07, 0.105, 24]} />
            <meshBasicMaterial
              color={accentColor}
              transparent
              opacity={hovered || isSelected ? 0.95 : 0.45}
              side={THREE.DoubleSide}
            />
          </mesh>
          {hovered && !activeStation && (
            <Html
              center
              zIndexRange={[10, 0]}
              position={[0, 0.22, 0]}
              style={{ pointerEvents: 'none' }}
            >
              <div className="max-w-[180px] truncate whitespace-nowrap rounded-full border border-cyan-400/40 bg-slate-950/90 px-2.5 py-1 text-[11px] font-medium text-slate-100 shadow-lg backdrop-blur">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />
                {label}
              </div>
            </Html>
          )}
        </group>
      )}
    </group>
  );
};
