import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Detailed ergonomic developer chair:
 * 5-spoke aluminum base with caster wheels, hydraulic piston, contoured seat,
 * twin armrests, mesh backrest frame, lumbar bar, and headrest.
 */
export const ChairModel: React.FC<{ position?: [number, number, number]; rotation?: [number, number, number] }> = ({
  position = [0, 0, -1.62],
  rotation = [0, 0, 0],
}) => {
  const spineCurve = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.42, 0.05),
      new THREE.Vector3(0, 0.48, 0.24),
      new THREE.Vector3(0, 0.78, 0.27),
      new THREE.Vector3(0, 1.08, 0.24),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.024, 10, false);
  }, []);

  const legAngles = [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5);

  return (
    <group position={position} rotation={rotation}>
      {/* 5-Spoke Wheelbase & Casters */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 0.06, 14]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
      </mesh>
      {legAngles.map((ang, i) => {
        const lx = Math.sin(ang) * 0.15;
        const lz = Math.cos(ang) * 0.15;
        const wx = Math.sin(ang) * 0.29;
        const wz = Math.cos(ang) * 0.29;
        return (
          <group key={i}>
            <mesh position={[lx, 0.075, lz]} rotation={[0.14 * Math.cos(ang), ang, -0.14 * Math.sin(ang)]} castShadow>
              <boxGeometry args={[0.032, 0.028, 0.31]} />
              <meshStandardMaterial color="#475569" metalness={0.78} roughness={0.28} />
            </mesh>
            {/* Caster Wheel */}
            <mesh position={[wx, 0.026, wz]} rotation={[0, ang, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.026, 0.026, 0.022, 12]} />
              <meshStandardMaterial color="#0f172a" roughness={0.8} />
            </mesh>
          </group>
        );
      })}

      {/* Gas Lift Piston */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.026, 0.032, 0.32, 14]} />
        <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Under-seat Tilt Mechanism */}
      <mesh position={[0, 0.43, 0.02]} castShadow>
        <boxGeometry args={[0.24, 0.045, 0.26]} />
        <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.35} />
      </mesh>

      {/* Contoured Seat Cushion */}
      <RoundedBox args={[0.5, 0.075, 0.48]} radius={0.032} smoothness={4} position={[0, 0.475, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#181f2e" roughness={0.78} metalness={0.08} />
      </RoundedBox>
      {/* Seat bolster highlight */}
      <RoundedBox args={[0.42, 0.02, 0.4]} radius={0.01} smoothness={3} position={[0, 0.512, 0.01]}>
        <meshStandardMaterial color="#1e293b" roughness={0.85} />
      </RoundedBox>

      {/* Curved Aluminum Spine */}
      <mesh geometry={spineCurve} castShadow>
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Backrest Outer Frame */}
      <RoundedBox
        args={[0.46, 0.58, 0.04]}
        radius={0.018}
        smoothness={4}
        position={[0, 0.84, 0.23]}
        rotation={[0.08, 0, 0]}
        castShadow
      >
        <meshStandardMaterial color="#0f172a" roughness={0.55} metalness={0.25} />
      </RoundedBox>
      {/* Breathable Mesh Insert */}
      <RoundedBox
        args={[0.4, 0.5, 0.022]}
        radius={0.01}
        smoothness={3}
        position={[0, 0.84, 0.22]}
        rotation={[0.08, 0, 0]}
      >
        <meshStandardMaterial color="#1e293b" roughness={0.92} />
      </RoundedBox>

      {/* Adjustable Lumbar Cushion */}
      <RoundedBox
        args={[0.36, 0.11, 0.045]}
        radius={0.02}
        smoothness={3}
        position={[0, 0.67, 0.2]}
        rotation={[0.08, 0, 0]}
      >
        <meshStandardMaterial color="#0b1120" roughness={0.75} />
      </RoundedBox>

      {/* Headrest */}
      <RoundedBox
        args={[0.25, 0.13, 0.055]}
        radius={0.025}
        smoothness={4}
        position={[0, 1.21, 0.21]}
        rotation={[-0.12, 0, 0]}
        castShadow
      >
        <meshStandardMaterial color="#181f2e" roughness={0.75} />
      </RoundedBox>

      {/* Dual T-Shaped Armrests */}
      {[-0.275, 0.275].map((x) => (
        <group key={x} position={[x, 0.56, 0.02]}>
          <mesh position={[0, -0.04, 0]} castShadow>
            <boxGeometry args={[0.03, 0.18, 0.04]} />
            <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
          </mesh>
          <RoundedBox args={[0.07, 0.032, 0.25]} radius={0.014} smoothness={3} position={[0, 0.06, -0.02]} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.65} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
};
