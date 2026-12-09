import React from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { RealisticBook } from './BookModels';

/**
 * Reusable LEGO-style brick with authentic cylindrical studs on top.
 */
const LegoBrick: React.FC<{
  args: [number, number, number];
  studs: Array<[number, number]>;
  color: string;
  position: [number, number, number];
  rotation?: [number, number, number];
}> = ({ args, studs, color, position, rotation = [0, 0, 0] }) => {
  const [, h] = args;
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={args} />
        <meshStandardMaterial color={color} roughness={0.22} metalness={0.08} />
      </mesh>
      {studs.map(([sx, sz], idx) => (
        <mesh key={idx} position={[sx, h / 2 + 0.004, sz]} castShadow>
          <cylinderGeometry args={[0.0085, 0.0085, 0.008, 10]} />
          <meshStandardMaterial color={color} roughness={0.22} metalness={0.08} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Detailed Voltes V Mecha Collectible matching reference:
 * Blue lower legs & forearms, silver thighs/shoulders, red boots with yellow toes,
 * blue chest with iconic red V-emblem, yellow belt/vents, red helmet + yellow V-crest.
 */
const VoltesVFigure: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const blue = '#2b24d8';
  const silver = '#e2e8f0';
  const red = '#dc2626';
  const yellow = '#eab308';
  const joint = '#475569';

  return (
    <group position={position} rotation={[0, 0.25, 0]}>
      {/* Circular Obsidian Stand */}
      <mesh position={[0, 0.01, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.098, 0.02, 20]} />
        <meshStandardMaterial color="#090d16" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Left & Right Legs (Red Boots + Blue Shins + Silver Thighs) */}
      {[-1, 1].map((side) => (
        <group
          key={side}
          position={[side * 0.036, 0.02, side * 0.008]}
          rotation={[side * -0.06, side * -0.08, side * -0.05]}
        >
          {/* Red Boot + Yellow Toe */}
          <RoundedBox args={[0.034, 0.026, 0.054]} radius={0.005} smoothness={2} position={[0, 0.013, 0.01]} castShadow>
            <meshStandardMaterial color={red} roughness={0.32} />
          </RoundedBox>
          <mesh position={[0, 0.01, 0.038]}>
            <boxGeometry args={[0.026, 0.014, 0.01]} />
            <meshStandardMaterial color={yellow} roughness={0.3} />
          </mesh>
          {/* Ankle Joint */}
          <mesh position={[0, 0.034, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.026, 8]} />
            <meshStandardMaterial color={joint} metalness={0.6} roughness={0.35} />
          </mesh>
          {/* Blue Lower Leg + Yellow Knee Accent */}
          <RoundedBox args={[0.036, 0.086, 0.04]} radius={0.006} smoothness={2} position={[0, 0.082, 0]} castShadow>
            <meshStandardMaterial color={blue} roughness={0.3} metalness={0.18} />
          </RoundedBox>
          <mesh position={[0, 0.12, 0.021]}>
            <boxGeometry args={[0.022, 0.014, 0.006]} />
            <meshStandardMaterial color={yellow} roughness={0.3} />
          </mesh>
          {/* Silver Knee Armor & Thigh */}
          <RoundedBox args={[0.038, 0.032, 0.044]} radius={0.005} smoothness={2} position={[0, 0.135, 0.006]} castShadow>
            <meshStandardMaterial color={silver} roughness={0.3} metalness={0.25} />
          </RoundedBox>
          <RoundedBox args={[0.034, 0.072, 0.036]} radius={0.006} smoothness={2} position={[0, 0.175, 0]} castShadow>
            <meshStandardMaterial color={silver} roughness={0.3} metalness={0.25} />
          </RoundedBox>
        </group>
      ))}

      {/* Blue Pelvis + Yellow Belt */}
      <RoundedBox args={[0.086, 0.034, 0.048]} radius={0.006} smoothness={2} position={[0, 0.228, 0]} castShadow>
        <meshStandardMaterial color={blue} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.244, 0.002]}>
        <boxGeometry args={[0.088, 0.014, 0.05]} />
        <meshStandardMaterial color={yellow} roughness={0.28} metalness={0.3} />
      </mesh>

      {/* Silver Waist + Blue Armored Chest */}
      <RoundedBox args={[0.072, 0.044, 0.044]} radius={0.006} smoothness={2} position={[0, 0.268, 0]} castShadow>
        <meshStandardMaterial color={silver} roughness={0.32} />
      </RoundedBox>
      <RoundedBox args={[0.104, 0.068, 0.062]} radius={0.008} smoothness={2} position={[0, 0.312, 0.004]} castShadow>
        <meshStandardMaterial color={blue} roughness={0.28} metalness={0.2} />
      </RoundedBox>

      {/* Iconic Red V-Emblem on Chest */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.022, 0.314, 0.037]}
          rotation={[0, 0, side * 0.62]}
        >
          <boxGeometry args={[0.056, 0.018, 0.008]} />
          <meshStandardMaterial color={red} roughness={0.28} />
        </mesh>
      ))}
      <mesh position={[0, 0.322, 0.039]}>
        <boxGeometry args={[0.014, 0.014, 0.008]} />
        <meshStandardMaterial color={yellow} roughness={0.25} />
      </mesh>

      {/* Silver Shoulders & Blue Forearms */}
      {[-1, 1].map((side) => (
        <group
          key={side}
          position={[side * 0.074, 0.322, 0.004]}
          rotation={[0.35, 0, side * -0.18]}
        >
          <RoundedBox args={[0.036, 0.042, 0.044]} radius={0.006} smoothness={2} castShadow>
            <meshStandardMaterial color={silver} roughness={0.3} />
          </RoundedBox>
          <RoundedBox args={[0.03, 0.065, 0.032]} radius={0.006} smoothness={2} position={[0, -0.052, 0.018]} rotation={[-0.65, 0, 0]} castShadow>
            <meshStandardMaterial color={blue} roughness={0.28} />
          </RoundedBox>
        </group>
      ))}

      {/* Red Helmet Head + Silver Faceplate + Yellow V-Crest */}
      <group position={[0, 0.368, 0.004]}>
        <RoundedBox args={[0.046, 0.048, 0.046]} radius={0.01} smoothness={2} castShadow>
          <meshStandardMaterial color={red} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, -0.004, 0.022]}>
          <boxGeometry args={[0.026, 0.026, 0.006]} />
          <meshStandardMaterial color={silver} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.004, 0.026]}>
          <boxGeometry args={[0.022, 0.006, 0.004]} />
          <meshBasicMaterial color="#fde047" />
        </mesh>
        {/* V-Crest Horns */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.016, 0.032, 0.018]}
            rotation={[0, 0, side * -0.5]}
          >
            <boxGeometry args={[0.008, 0.038, 0.006]} />
            <meshStandardMaterial color={yellow} metalness={0.7} roughness={0.22} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/**
 * Detailed Pokeball Pair matching reference:
 * Closed Pokeball with glowing mint-cyan ring + slightly opened Pokeball showing interior.
 */
const PokeballPair: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Closed Pokeball with glowing mint/cyan ring */}
      <group position={[0, 0.055, 0.01]} rotation={[0, -0.25, 0]}>
        {/* Red Top Hemisphere */}
        <mesh castShadow>
          <sphereGeometry args={[0.055, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
          <meshStandardMaterial color="#dc2626" roughness={0.22} metalness={0.1} />
        </mesh>
        {/* White Bottom Hemisphere */}
        <mesh castShadow>
          <sphereGeometry args={[0.055, 22, 14, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.25} metalness={0.05} />
        </mesh>
        {/* Black Inner Core */}
        <mesh>
          <sphereGeometry args={[0.051, 18, 12]} />
          <meshStandardMaterial color="#090d16" roughness={0.4} />
        </mesh>
        {/* Glowing Mint-Cyan Ring + Silver Center Button */}
        <mesh position={[0, 0, 0.052]}>
          <ringGeometry args={[0.012, 0.019, 20]} />
          <meshBasicMaterial color="#a7f3d0" />
        </mesh>
        <mesh position={[0, 0, 0.053]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.011, 0.011, 0.008, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.25} />
        </mesh>
      </group>

      {/* Open Pokeball beside it */}
      <group position={[0.145, 0.055, -0.01]} rotation={[0, -0.35, 0]}>
        {/* Lower White Bowl */}
        <mesh castShadow>
          <sphereGeometry args={[0.052, 20, 12, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
        {/* Raised Red Lid */}
        <group position={[0, 0.025, -0.012]} rotation={[-0.42, 0, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.052, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
            <meshStandardMaterial color="#dc2626" roughness={0.22} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <ringGeometry args={[0.011, 0.017, 18]} />
            <meshBasicMaterial color="#67e8f9" />
          </mesh>
          <mesh position={[0, 0, 0.051]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.008, 14]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.25} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/**
 * PlayStation 5 Disc Edition + Two DualSense Controllers matching reference.
 */
const PS5WithControllers: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Vertical PS5 Disc Edition */}
      <group position={[0, 0, -0.04]} rotation={[0, 0.22, 0]}>
        <mesh position={[0, 0.01, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.082, 0.018, 20]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
        {/* Glossy Black Curved Center */}
        <RoundedBox args={[0.048, 0.31, 0.175]} radius={0.012} smoothness={3} position={[0, 0.168, 0]} castShadow>
          <meshStandardMaterial color="#090d16" roughness={0.18} metalness={0.4} />
        </RoundedBox>
        {/* Subtle Blue Internal Collar Strips */}
        {[-0.025, 0.025].map((lx) => (
          <mesh key={lx} position={[lx, 0.24, 0.082]}>
            <boxGeometry args={[0.004, 0.14, 0.004]} />
            <meshBasicMaterial color="#3b82f6" />
          </mesh>
        ))}
        {/* Left White Shell Plate */}
        <RoundedBox
          args={[0.014, 0.33, 0.195]}
          radius={0.007}
          smoothness={3}
          position={[-0.032, 0.178, 0]}
          rotation={[0, 0, 0.045]}
          castShadow
        >
          <meshStandardMaterial color="#f8fafc" roughness={0.35} />
        </RoundedBox>
        {/* Right White Shell Plate + Disc Drive Bulge */}
        <RoundedBox
          args={[0.016, 0.33, 0.195]}
          radius={0.007}
          smoothness={3}
          position={[0.032, 0.178, 0]}
          rotation={[0, 0, -0.045]}
          castShadow
        >
          <meshStandardMaterial color="#f8fafc" roughness={0.35} />
        </RoundedBox>
        <RoundedBox args={[0.02, 0.18, 0.12]} radius={0.008} smoothness={2} position={[0.042, 0.11, 0.02]} castShadow>
          <meshStandardMaterial color="#f8fafc" roughness={0.35} />
        </RoundedBox>
        {/* Disc Slot Line */}
        <mesh position={[0.051, 0.11, 0.045]}>
          <boxGeometry args={[0.003, 0.11, 0.004]} />
          <meshBasicMaterial color="#090d16" />
        </mesh>
      </group>

      {/* DualSense White & Black Two-Tone Controllers */}
      {[-0.055, 0.055].map((cx, idx) => (
        <group key={idx} position={[0.24 + cx, 0.034, 0.05]} rotation={[0.42, 0, 0]}>
          {/* White Upper Shell */}
          <RoundedBox args={[0.095, 0.024, 0.06]} radius={0.008} smoothness={2} castShadow>
            <meshStandardMaterial color="#f8fafc" roughness={0.38} />
          </RoundedBox>
          {/* Black Lower V-Center Trim */}
          <mesh position={[0, 0.013, 0.012]}>
            <boxGeometry args={[0.052, 0.005, 0.032]} />
            <meshStandardMaterial color="#0f172a" roughness={0.45} />
          </mesh>
          {/* Blue Touchpad Edge Lines */}
          {[-0.018, 0.018].map((tx) => (
            <mesh key={tx} position={[tx, 0.014, -0.01]}>
              <boxGeometry args={[0.003, 0.004, 0.018]} />
              <meshBasicMaterial color="#3b82f6" />
            </mesh>
          ))}
          {/* Flared White Grips */}
          {[-0.036, 0.036].map((gx) => (
            <mesh key={gx} position={[gx, -0.005, 0.024]} rotation={[0.35, 0, gx > 0 ? -0.24 : 0.24]} castShadow>
              <capsuleGeometry args={[0.012, 0.026, 4, 8]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.4} />
            </mesh>
          ))}
          {/* Symmetric Black Analog Sticks */}
          {[-0.015, 0.015].map((ax) => (
            <mesh key={ax} position={[ax, 0.017, 0.01]}>
              <cylinderGeometry args={[0.0065, 0.0065, 0.007, 10]} />
              <meshStandardMaterial color="#090d16" roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

/**
 * Docked Nintendo Switch 2 matching reference:
 * Matte charcoal rounded dock with green LED + "2" mark, matte-black console + Joy-Cons
 * with cyan left thumbstick ring and coral-pink right thumbstick ring.
 */
const Switch2Docked: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position} rotation={[0, -0.24, 0]}>
      {/* Rounded Matte Charcoal Dock */}
      <RoundedBox args={[0.175, 0.088, 0.048]} radius={0.014} smoothness={3} position={[0, 0.044, 0.008]} castShadow>
        <meshStandardMaterial color="#3f434a" roughness={0.55} />
      </RoundedBox>
      {/* Green Power LED bottom-left */}
      <mesh position={[-0.072, 0.016, 0.033]}>
        <boxGeometry args={[0.008, 0.004, 0.003]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>
      {/* Subtle Dock "2" Mark */}
      <Text
        position={[0.018, 0.048, 0.033]}
        fontSize={0.026}
        fontWeight={700}
        color="#1f2329"
        anchorX="center"
        anchorY="middle"
      >
        2
      </Text>

      {/* Console Screen peeking above Dock */}
      <RoundedBox args={[0.165, 0.098, 0.014]} radius={0.004} smoothness={2} position={[0, 0.068, -0.006]} castShadow>
        <meshStandardMaterial color="#18191d" roughness={0.32} />
      </RoundedBox>

      {/* Matte Black Left & Right Joy-Con 2 Controllers */}
      {[-0.096, 0.096].map((jx, idx) => (
        <group key={jx} position={[jx, 0.066, -0.006]}>
          <RoundedBox args={[0.032, 0.1, 0.018]} radius={0.01} smoothness={3} castShadow>
            <meshStandardMaterial color="#23252b" roughness={0.48} />
          </RoundedBox>
          {/* Signature Cyan (left) & Coral-Red (right) Thumbstick Accent Rings */}
          <mesh position={[0, idx === 0 ? 0.018 : -0.012, 0.01]}>
            <cylinderGeometry args={[0.0095, 0.0095, 0.004, 14]} />
            <meshStandardMaterial color={idx === 0 ? '#38bdf8' : '#fb7185'} roughness={0.4} />
          </mesh>
          <mesh position={[0, idx === 0 ? 0.018 : -0.012, 0.012]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.007, 0.007, 0.007, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * North-West Collector Wall:
 * - Low Walnut & Matte-Black Media Credenza with PS5, DualSense controllers, and Switch 2
 * - Lower Shelf with LEGO Brick Builds & Manga Volumes
 * - Upper Shelf with Voltes V Mecha Figure & Closed/Open Pokeballs
 */
export const CollectorWallModels: React.FC = () => {
  const isNight = useWorkspaceStore((s) => s.theme === 'night');
  const woodColor = isNight ? '#754e32' : '#9c6e49';
  const cabinetDark = isNight ? '#11161f' : '#334155';

  return (
    <group>
      {/* Low Walnut & Matte-Black Media Credenza (X = -2.28, Z = -2.92) */}
      <group position={[-2.28, 0, -2.92]}>
        {[
          [-0.68, 0.05, -0.18],
          [0.68, 0.05, -0.18],
          [-0.68, 0.05, 0.18],
          [0.68, 0.05, 0.18],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} castShadow>
            <cylinderGeometry args={[0.014, 0.01, 0.1, 10]} />
            <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.3} />
          </mesh>
        ))}

        <RoundedBox args={[1.5, 0.36, 0.44]} radius={0.01} smoothness={2} position={[0, 0.28, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={cabinetDark} roughness={0.58} metalness={0.14} />
        </RoundedBox>
        <RoundedBox args={[1.54, 0.036, 0.48]} radius={0.01} smoothness={2} position={[0, 0.478, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.5} />
        </RoundedBox>
        {[-0.48, 0, 0.48].map((dx) => (
          <mesh key={dx} position={[dx, 0.28, 0.222]}>
            <boxGeometry args={[0.45, 0.3, 0.01]} />
            <meshStandardMaterial color={isNight ? '#18202e' : '#475569'} roughness={0.55} />
          </mesh>
        ))}

        {/* PS5 Disc Edition + Two DualSense Controllers */}
        <PS5WithControllers position={[-0.44, 0.496, 0]} />

        {/* Docked Nintendo Switch 2 */}
        <Switch2Docked position={[0.32, 0.496, 0]} />

        {/* Small Succulent on Right Corner */}
        <group position={[0.6, 0.496, 0.02]}>
          <mesh position={[0, 0.04, 0]} castShadow>
            <cylinderGeometry args={[0.042, 0.034, 0.08, 12]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.098, 0]} castShadow>
            <dodecahedronGeometry args={[0.052, 0]} />
            <meshStandardMaterial color="#15803d" roughness={0.65} />
          </mesh>
        </group>
      </group>

      {/* Lower Collector Shelf (Y = 1.24): LEGO Builds & Manga */}
      <group position={[-2.28, 1.24, -3.05]}>
        <RoundedBox args={[1.38, 0.034, 0.24]} radius={0.007} smoothness={2} castShadow receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.55} />
        </RoundedBox>
        <mesh position={[0, -0.02, -0.07]}>
          <boxGeometry args={[1.26, 0.005, 0.014]} />
          <meshBasicMaterial color="#fde68a" />
        </mesh>

        {/* LEGO Brick-Built Tower & Mini Mech */}
        <group position={[-0.36, 0.018, 0.01]}>
          <LegoBrick
            args={[0.28, 0.016, 0.14]}
            studs={[
              [-0.11, -0.04],
              [-0.05, -0.04],
              [0.01, -0.04],
              [0.07, -0.04],
              [0.11, -0.04],
              [-0.11, 0.04],
              [-0.05, 0.04],
              [0.01, 0.04],
              [0.07, 0.04],
              [0.11, 0.04],
            ]}
            color="#334155"
            position={[0, 0.008, 0]}
          />
          <LegoBrick
            args={[0.09, 0.055, 0.08]}
            studs={[
              [-0.022, -0.018],
              [0.022, -0.018],
              [-0.022, 0.018],
              [0.022, 0.018],
            ]}
            color="#dc2626"
            position={[-0.07, 0.044, 0]}
          />
          <LegoBrick
            args={[0.07, 0.05, 0.06]}
            studs={[
              [-0.016, 0],
              [0.016, 0],
            ]}
            color="#f8fafc"
            position={[-0.07, 0.096, 0]}
          />
          <LegoBrick
            args={[0.045, 0.04, 0.045]}
            studs={[[0, 0]]}
            color="#facc15"
            position={[-0.07, 0.142, 0]}
          />
          <LegoBrick
            args={[0.075, 0.07, 0.06]}
            studs={[
              [-0.018, 0],
              [0.018, 0],
            ]}
            color="#2563eb"
            position={[0.06, 0.052, 0]}
          />
          <LegoBrick
            args={[0.046, 0.038, 0.046]}
            studs={[[0, 0]]}
            color="#facc15"
            position={[0.06, 0.106, 0]}
          />
          <mesh position={[0.06, 0.108, 0.025]}>
            <boxGeometry args={[0.032, 0.012, 0.006]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
        </group>

        {/* Collector Manga Volumes */}
        <RealisticBook width={0.03} height={0.21} depth={0.16} color="#18181b" bandColor="#f43f5e" position={[0.24, 0.122, 0.01]} />
        <RealisticBook width={0.03} height={0.21} depth={0.16} color="#f8fafc" bandColor="#0f172a" position={[0.274, 0.122, 0.01]} />
        <RealisticBook width={0.03} height={0.21} depth={0.16} color="#18181b" bandColor="#38bdf8" position={[0.308, 0.122, 0.01]} />
        <RealisticBook width={0.03} height={0.21} depth={0.16} color="#f8fafc" bandColor="#eab308" position={[0.342, 0.122, 0.01]} />
        <RealisticBook width={0.028} height={0.2} depth={0.15} color="#1e293b" bandColor="#cbd5e1" position={[0.405, 0.116, 0.01]} rotation={[0, 0, -0.22]} />
      </group>

      {/* Upper Collector Shelf (Y = 1.88): Voltes V + Closed/Open Pokeballs */}
      <group position={[-2.28, 1.88, -3.05]}>
        <RoundedBox args={[1.38, 0.034, 0.24]} radius={0.007} smoothness={2} castShadow receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.55} />
        </RoundedBox>
        <mesh position={[0, -0.02, -0.07]}>
          <boxGeometry args={[1.26, 0.005, 0.014]} />
          <meshBasicMaterial color="#fde68a" />
        </mesh>

        {/* Voltes V Super Robot Collectible */}
        <VoltesVFigure position={[-0.38, 0.018, 0.01]} />

        {/* Closed + Open Pokeball Pair */}
        <PokeballPair position={[0.16, 0.018, 0.01]} />
      </group>
    </group>
  );
};
