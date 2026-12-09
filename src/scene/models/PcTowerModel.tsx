import React, { useMemo, useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

/**
 * Custom ATX Developer Workstation PC Tower with tempered glass side panel,
 * internal motherboard, dual-fan GPU, RAM modules, AIO cooler hoses, and spinning fans.
 */
export const PcTowerModel: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position = [0.96, 0.765, -2.58], rotation = [0, -0.18, 0] }) => {
  const fan1Ref = useRef<THREE.Mesh>(null);
  const fan2Ref = useRef<THREE.Mesh>(null);
  const reduceMotion = useWorkspaceStore((s) => s.reduceMotion);
  const isNight = useWorkspaceStore((s) => s.theme === 'night');

  const aioTubeA = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.27, -0.03),
      new THREE.Vector3(0.05, 0.34, 0.06),
      new THREE.Vector3(0.03, 0.38, 0.14),
    ]);
    return new THREE.TubeGeometry(c, 14, 0.008, 8, false);
  }, []);

  const aioTubeB = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.25, -0.01),
      new THREE.Vector3(0.06, 0.31, 0.08),
      new THREE.Vector3(0.03, 0.35, 0.14),
    ]);
    return new THREE.TubeGeometry(c, 14, 0.008, 8, false);
  }, []);

  useFrame((_, delta) => {
    if (reduceMotion) return;
    if (fan1Ref.current) fan1Ref.current.rotation.z += delta * 4.5;
    if (fan2Ref.current) fan2Ref.current.rotation.z += delta * 4.5;
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Rubber Feet */}
      {[
        [-0.08, 0.01, -0.16],
        [0.08, 0.01, -0.16],
        [-0.08, 0.01, 0.16],
        [0.08, 0.01, 0.16],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.016, 0.018, 0.02, 10]} />
          <meshStandardMaterial color="#090d16" roughness={0.8} />
        </mesh>
      ))}

      {/* Main Chassis Frame */}
      <RoundedBox args={[0.22, 0.44, 0.42]} radius={0.012} smoothness={3} position={[0, 0.24, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#0f172a" metalness={0.55} roughness={0.38} />
      </RoundedBox>

      {/* Recessed Interior Cavity (visible through left tempered glass) */}
      <mesh position={[-0.03, 0.24, 0]}>
        <boxGeometry args={[0.15, 0.39, 0.38]} />
        <meshStandardMaterial color="#070b14" roughness={0.7} />
      </mesh>

      {/* Motherboard PCB */}
      <mesh position={[0.04, 0.25, -0.03]}>
        <boxGeometry args={[0.012, 0.28, 0.24]} />
        <meshStandardMaterial color="#111827" roughness={0.45} metalness={0.35} />
      </mesh>

      {/* CPU Cooler Block with Cyan Ring */}
      <mesh position={[0.015, 0.27, -0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 0.028, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[-0.001, 0.27, -0.02]} rotation={[0, -Math.PI / 2, 0]}>
        <ringGeometry args={[0.018, 0.026, 18]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>

      {/* AIO Liquid Cooler Tubes */}
      <mesh geometry={aioTubeA}>
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>
      <mesh geometry={aioTubeB}>
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>

      {/* Dual RAM Sticks */}
      {[-0.07, -0.085].map((z, i) => (
        <mesh key={i} position={[0.02, 0.27, z]}>
          <boxGeometry args={[0.028, 0.085, 0.006]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={isNight ? 0.65 : 0.2}
          />
        </mesh>
      ))}

      {/* Dedicated GPU Card */}
      <RoundedBox args={[0.085, 0.035, 0.24]} radius={0.006} smoothness={2} position={[-0.005, 0.17, -0.02]}>
        <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.3} />
      </RoundedBox>
      <mesh position={[-0.048, 0.17, -0.02]}>
        <boxGeometry args={[0.004, 0.008, 0.2]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>

      {/* Front Mesh Panel & Dual Glowing Intake Fans */}
      <mesh position={[0, 0.24, 0.212]}>
        <boxGeometry args={[0.19, 0.4, 0.01]} />
        <meshStandardMaterial color="#090d16" roughness={0.85} metalness={0.3} />
      </mesh>
      {[0.32, 0.17].map((fy, idx) => (
        <group key={fy} position={[0, fy, 0.205]}>
          <mesh>
            <ringGeometry args={[0.048, 0.056, 20]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
          <mesh ref={idx === 0 ? fan1Ref : fan2Ref}>
            <torusGeometry args={[0.028, 0.006, 6, 6]} />
            <meshStandardMaterial color="#38bdf8" emissive="#22d3ee" emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}

      {/* Tempered Glass Side Panel */}
      <mesh position={[-0.111, 0.24, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[0.38, 0.39]} />
        <meshPhysicalMaterial
          color="#bae6fd"
          transparent
          opacity={0.18}
          roughness={0.08}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
};
