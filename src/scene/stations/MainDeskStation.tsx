import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { InteractiveStation } from '../InteractiveStation';
import { getMainTerminalTexture, getPegboardTexture } from '../canvasTextures';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { ChairModel } from '../models/ChairModel';
import { PcTowerModel } from '../models/PcTowerModel';
import { DeskPeripherals } from '../models/DeskPeripherals';
import {
  FramedUserPhoto,
  HyperXHeadsetModel,
  MechanicalKeyboard75,
} from '../models/PegboardGearModels';

/**
 * Station 1: IKEA Alex-style Dual-Drawer Desk, Ultrawide Monitor, Pegboard & PC Cabinet.
 */
export const MainDeskStation: React.FC = () => {
  const theme = useWorkspaceStore((s) => s.theme);
  const isNight = theme === 'night';
  const terminalTex = useMemo(() => getMainTerminalTexture(), []);
  const pegboardTex = useMemo(() => getPegboardTexture(), []);

  const oakColor = isNight ? '#875c3b' : '#b07e54';
  const drawerColor = isNight ? '#11161f' : '#334155';

  return (
    <group>
      {/* Main Desk Structure (X=0.85, Z=-2.62) */}
      <group position={[0.85, 0, -2.62]}>
        {/* Thick Oak Tabletop */}
        <RoundedBox args={[2.46, 0.048, 0.88]} radius={0.012} smoothness={3} position={[0, 0.736, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={oakColor} roughness={0.5} metalness={0.08} />
        </RoundedBox>
        {/* Stitched Dark Desk Mat */}
        <RoundedBox args={[0.98, 0.008, 0.42]} radius={0.004} smoothness={2} position={[0.04, 0.764, 0.16]} receiveShadow>
          <meshStandardMaterial color="#0f172a" roughness={0.92} />
        </RoundedBox>

        {/* Left & Right Black Alex Drawer Units (5 recessed drawers each) */}
        {[-0.98, 0.98].map((dx) => (
          <group key={dx} position={[dx, 0.356, 0]}>
            <RoundedBox args={[0.42, 0.71, 0.82]} radius={0.008} smoothness={2} castShadow receiveShadow>
              <meshStandardMaterial color={drawerColor} roughness={0.55} metalness={0.15} />
            </RoundedBox>
            {[-0.25, -0.12, 0.01, 0.14, 0.27].map((dy) => (
              <mesh key={dy} position={[0, dy, 0.415]}>
                <boxGeometry args={[0.37, 0.105, 0.012]} />
                <meshStandardMaterial color={isNight ? '#192130' : '#475569'} roughness={0.5} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Matching Side Drawer Cabinet for PC Tower (X=2.58, Z=-2.62) */}
      <group position={[2.58, 0, -2.62]}>
        <RoundedBox args={[0.68, 0.72, 0.82]} radius={0.01} smoothness={2} position={[0, 0.36, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={drawerColor} roughness={0.55} metalness={0.15} />
        </RoundedBox>
        {[-0.16, 0.12].map((dy) => (
          <mesh key={dy} position={[0, dy + 0.36, 0.415]}>
            <boxGeometry args={[0.62, 0.24, 0.012]} />
            <meshStandardMaterial color={isNight ? '#192130' : '#475569'} roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Tempered-Glass PC Tower resting on Side Cabinet */}
      <PcTowerModel position={[2.58, 0.72, -2.62]} rotation={[0, -0.22, 0]} />

      {/* Ergonomic Mesh Developer Chair */}
      <ChairModel position={[0.85, 0, -1.72]} />

      {/* Desk Peripherals */}
      <DeskPeripherals />

      {/* Perforated White Pegboard on North Wall (left of monitor) with 75% Keyboard & HyperX Headset */}
      <group position={[-1.04, 1.62, -3.19]}>
        <RoundedBox args={[0.78, 1.02, 0.024]} radius={0.008} smoothness={2} castShadow>
          <meshStandardMaterial map={pegboardTex} roughness={0.75} />
        </RoundedBox>

        {/* Pegboard Hooks */}
        {[-0.12, 0.12].map((hx) => (
          <mesh key={hx} position={[hx, 0.16, 0.022]}>
            <boxGeometry args={[0.014, 0.014, 0.032]} />
            <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        <mesh position={[-0.16, -0.08, 0.025]}>
          <boxGeometry args={[0.016, 0.016, 0.042]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Mounted 75% White / Sky-Blue / Charcoal Mechanical Keyboard */}
        <MechanicalKeyboard75
          position={[0, 0.24, 0.03]}
          rotation={[Math.PI * 0.44, 0, 0]}
          scale={1.32}
        />

        {/* Hanging Red & Black HyperX Gaming Headset */}
        <HyperXHeadsetModel
          position={[-0.16, -0.22, 0.045]}
          rotation={[0.06, 0.28, 0]}
          scale={1.16}
        />

        {/* Pegboard Organizer Tray & Cable Hook on Bottom-Right */}
        <RoundedBox args={[0.18, 0.13, 0.055]} radius={0.006} smoothness={2} position={[0.17, -0.25, 0.035]} castShadow>
          <meshStandardMaterial color="#f8fafc" roughness={0.55} />
        </RoundedBox>
      </group>

      {/* Walnut Wall Picture Frame with User's Photobooth Photo */}
      <FramedUserPhoto position={[-0.26, 1.56, -3.18]} />

      {/* Interactive Ultrawide Monitor */}
      <InteractiveStation
        stationId="about"
        label="Workstation"
        accentColor="#22d3ee"
        indicatorPosition={[0.85, 0.78, -2.2]}
      >
        <group position={[0.85, 0.76, -2.9]}>
          <RoundedBox args={[0.34, 0.024, 0.18]} radius={0.008} smoothness={2} position={[0, 0.012, 0]} castShadow>
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, 0.24, -0.05]} castShadow>
            <cylinderGeometry args={[0.028, 0.034, 0.44, 14]} />
            <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.28} />
          </mesh>
          {/* Ultrawide Display Bezel */}
          <RoundedBox args={[1.38, 0.62, 0.038]} radius={0.012} smoothness={3} position={[0, 0.49, 0]} castShadow>
            <meshStandardMaterial color="#090d16" metalness={0.5} roughness={0.35} />
          </RoundedBox>
          {/* Wall Bias Backlight Strip behind monitor */}
          <mesh position={[0, 0.49, -0.025]}>
            <planeGeometry args={[1.32, 0.56]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={isNight ? 0.32 : 0.08} />
          </mesh>
          {/* Screen */}
          <mesh position={[0, 0.49, 0.021]}>
            <planeGeometry args={[1.32, 0.56]} />
            <meshStandardMaterial
              map={terminalTex}
              emissive="#ffffff"
              emissiveMap={terminalTex}
              emissiveIntensity={isNight ? 0.72 : 0.4}
              roughness={0.22}
            />
          </mesh>
        </group>
      </InteractiveStation>
    </group>
  );
};
