import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

/**
 * Tilted White Studio Monitor Speaker on Black C-Stand (Reference Image 4).
 */
const StudioSpeaker: React.FC<{
  position: [number, number, number];
  rotationY: number;
  hasSidePanel?: boolean;
}> = ({ position, rotationY, hasSidePanel = false }) => {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Matte-Black Metal C-Shaped Desk Isolation Stand */}
      <group>
        {/* Bottom Base Foot */}
        <mesh position={[0, 0.005, 0.01]} castShadow receiveShadow>
          <boxGeometry args={[0.13, 0.008, 0.16]} />
          <meshStandardMaterial color="#111827" roughness={0.55} metalness={0.45} />
        </mesh>
        {/* Rear Vertical Support Arm */}
        <mesh position={[0, 0.024, -0.058]} castShadow>
          <boxGeometry args={[0.11, 0.036, 0.012]} />
          <meshStandardMaterial color="#111827" roughness={0.55} metalness={0.45} />
        </mesh>
        {/* Angled Top Cradle Plate */}
        <mesh position={[0, 0.04, 0.004]} rotation={[-0.17, 0, 0]} castShadow>
          <boxGeometry args={[0.128, 0.008, 0.145]} />
          <meshStandardMaterial color="#111827" roughness={0.55} metalness={0.45} />
        </mesh>
      </group>

      {/* Tilted White Speaker Cabinet */}
      <group position={[0, 0.152, 0.005]} rotation={[-0.17, 0, 0]}>
        <RoundedBox args={[0.146, 0.224, 0.158]} radius={0.012} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color="#f1f5f9" roughness={0.38} metalness={0.08} />
        </RoundedBox>

        {/* Top Recessed Black Tweeter */}
        <group position={[0, 0.062, 0.08]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.02, 0.004, 8, 18]} />
            <meshStandardMaterial color="#0f172a" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, -0.002]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.006, 16]} />
            <meshStandardMaterial color="#18181b" roughness={0.35} metalness={0.25} />
          </mesh>
        </group>

        {/* Lower Large Black Woofer Cone + Outer Ring + 4 Screws */}
        <group position={[0, -0.032, 0.08]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.048, 0.007, 10, 24]} />
            <meshStandardMaterial color="#18181b" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, -0.005]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.022, 0.012, 22]} />
            <meshStandardMaterial color="#111827" roughness={0.72} />
          </mesh>
          {/* Center Dust Cap */}
          <mesh position={[0, 0, -0.001]}>
            <sphereGeometry args={[0.016, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} />
          </mesh>
          {/* 4 Corner Bezel Screws */}
          {[
            [-0.036, 0.036],
            [0.036, 0.036],
            [-0.036, -0.036],
            [0.036, -0.036],
          ].map(([sx, sy], idx) => (
            <mesh key={idx} position={[sx, sy, 0.003]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.0025, 0.0025, 0.003, 6]} />
              <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
            </mesh>
          ))}
        </group>

        {/* Right Speaker Outer-Side Recessed Control Panel (USB + 3 Knobs) */}
        {hasSidePanel && (
          <group position={[0.074, -0.006, 0.01]} rotation={[0, Math.PI / 2, 0]}>
            <RoundedBox args={[0.048, 0.135, 0.006]} radius={0.012} smoothness={2}>
              <meshStandardMaterial color="#0f172a" roughness={0.45} />
            </RoundedBox>
            {/* USB Port Slot */}
            <mesh position={[0, 0.042, 0.004]}>
              <boxGeometry args={[0.014, 0.008, 0.004]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
            </mesh>
            {/* 3 Metallic Control Knobs */}
            {[0.014, -0.016, -0.044].map((ky) => (
              <mesh key={ky} position={[0, ky, 0.006]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.0075, 0.0075, 0.008, 12]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.25} />
              </mesh>
            ))}
          </group>
        )}
      </group>
    </group>
  );
};

/**
 * Desk peripherals positioned on the North-Wall oak desk (center X=0.85, Z=-2.62, top Y=0.765).
 * Speakers are placed cleanly outside the monitor bezels (monitor ends at X=0.16 and X=1.54).
 */
export const DeskPeripherals: React.FC = () => {
  const isNight = useWorkspaceStore((s) => s.theme === 'night');

  const coiledCableGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    pts.push(new THREE.Vector3(0.7, 0.778, -2.47));
    pts.push(new THREE.Vector3(0.7, 0.778, -2.54));
    const coils = 9;
    const steps = 56;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * coils * Math.PI * 2;
      const x = 0.7 + t * 0.18;
      const y = 0.778 + Math.sin(angle) * 0.007;
      const z = -2.56 + Math.cos(angle) * 0.007;
      pts.push(new THREE.Vector3(x, y, z));
    }
    pts.push(new THREE.Vector3(0.9, 0.775, -2.62));
    pts.push(new THREE.Vector3(0.9, 0.775, -2.82));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.0035, 6, false);
  }, []);

  return (
    <group>
      {/* Mechanical Keyboard */}
      <group position={[0.78, 0.774, -2.4]} rotation={[0.05, 0, 0]}>
        <RoundedBox args={[0.4, 0.022, 0.14]} radius={0.006} smoothness={3} castShadow>
          <meshStandardMaterial color="#181f2e" metalness={0.45} roughness={0.38} />
        </RoundedBox>
        {[-0.044, -0.022, 0.0, 0.022, 0.044].map((kz, rowIdx) => (
          <mesh key={rowIdx} position={[0, 0.013, kz]} castShadow>
            <boxGeometry args={[rowIdx === 4 ? 0.34 : 0.37, 0.01, 0.016]} />
            <meshStandardMaterial color={rowIdx === 0 ? '#475569' : '#0f172a'} roughness={0.55} />
          </mesh>
        ))}
      </group>

      {/* Coiled Cable */}
      <mesh geometry={coiledCableGeo}>
        <meshStandardMaterial color="#94a3b8" roughness={0.45} metalness={0.3} />
      </mesh>

      {/* Ergonomic Mouse */}
      <group position={[1.14, 0.775, -2.39]} rotation={[0, -0.08, 0]}>
        <RoundedBox args={[0.062, 0.026, 0.1]} radius={0.012} smoothness={4} castShadow>
          <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.2} />
        </RoundedBox>
      </group>

      {/* Dual Tilted White Studio Monitor Speakers (clear 12cm gap from monitor edges!) */}
      <StudioSpeaker position={[-0.05, 0.76, -2.83]} rotationY={0.26} />
      <StudioSpeaker position={[1.76, 0.76, -2.83]} rotationY={-0.26} hasSidePanel />

      {/* Warm Desk Lamp (shifted to far left edge clear of left speaker) */}
      <group position={[-0.25, 0.765, -2.52]} rotation={[0, 0.52, 0]}>
        <mesh position={[0, 0.01, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.065, 0.02, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.19, -0.03]} rotation={[-0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.014, 0.36, 0.014]} />
          <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.36, 0.08]} rotation={[1.2, 0, 0]} castShadow>
          <boxGeometry args={[0.012, 0.24, 0.012]} />
          <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.35, 0.19]} rotation={[0.45, 0, 0]} castShadow>
          <coneGeometry args={[0.06, 0.09, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.32, 0.21]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshBasicMaterial color={isNight ? '#fde68a' : '#fef3c7'} />
        </mesh>
      </group>

      {/* Small Potted Desk Plant (back-left corner clear of speaker) */}
      <group position={[-0.26, 0.765, -2.89]}>
        <mesh position={[0, 0.045, 0]} castShadow>
          <cylinderGeometry args={[0.052, 0.042, 0.09, 14]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i * Math.PI * 2) / 6;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.026, 0.125, Math.sin(a) * 0.026]}
              rotation={[Math.sin(a) * 0.5, -a, -Math.cos(a) * 0.5]}
              castShadow
            >
              <coneGeometry args={[0.018, 0.075, 6]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#15803d' : '#16a34a'} roughness={0.55} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};
