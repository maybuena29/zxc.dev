import React, { useEffect, useMemo, useState } from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import photoboothUrl from '../../assets/photobooth.jpg';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

/**
 * 75% Mechanical Keyboard matching reference:
 * White frame, sky-blue modifiers + F5-F8 + right nav column + rotary knob,
 * crisp white alpha keys, dark charcoal Esc / Enter / Spacebar / arrow cluster.
 */
export const MechanicalKeyboard75: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const white = '#f8fafc';
  const skyBlue = '#67b8d6';
  const charcoal = '#18181b';

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* White Aluminum/PBT Case */}
      <RoundedBox args={[0.38, 0.024, 0.145]} radius={0.006} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color={white} roughness={0.38} />
      </RoundedBox>
      {/* Recessed Dark Plate */}
      <mesh position={[0, 0.011, 0]}>
        <boxGeometry args={[0.362, 0.004, 0.128]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>

      {/* Top-Right Sky-Blue & Silver Rotary Encoder Knob */}
      <group position={[0.165, 0.02, -0.052]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.012, 0.013, 0.016, 16]} />
          <meshStandardMaterial color={skyBlue} roughness={0.35} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.009, 0]}>
          <cylinderGeometry args={[0.0085, 0.0085, 0.003, 14]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.25} />
        </mesh>
      </group>

      {/* Row 0 (Function Row): Esc(black), F1-F4(white), F5-F8(blue), F9-F12(white) */}
      <mesh position={[-0.165, 0.017, -0.052]} castShadow>
        <boxGeometry args={[0.022, 0.011, 0.018]} />
        <meshStandardMaterial color={charcoal} roughness={0.45} />
      </mesh>
      <mesh position={[-0.105, 0.017, -0.052]} castShadow>
        <boxGeometry args={[0.082, 0.01, 0.017]} />
        <meshStandardMaterial color={white} roughness={0.42} />
      </mesh>
      <mesh position={[-0.015, 0.017, -0.052]} castShadow>
        <boxGeometry args={[0.082, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>
      <mesh position={[0.082, 0.017, -0.052]} castShadow>
        <boxGeometry args={[0.095, 0.01, 0.017]} />
        <meshStandardMaterial color={white} roughness={0.42} />
      </mesh>

      {/* Row 1 (Number Row + Sky-Blue Backspace & Del) */}
      <mesh position={[-0.025, 0.017, -0.03]} castShadow>
        <boxGeometry args={[0.295, 0.01, 0.017]} />
        <meshStandardMaterial color={white} roughness={0.42} />
      </mesh>
      <mesh position={[0.145, 0.017, -0.03]} castShadow>
        <boxGeometry args={[0.056, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>

      {/* Row 2 (Tab blue + Alpha white + Nav blue) */}
      <mesh position={[-0.16, 0.017, -0.008]} castShadow>
        <boxGeometry args={[0.032, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>
      <mesh position={[-0.005, 0.017, -0.008]} castShadow>
        <boxGeometry args={[0.265, 0.01, 0.017]} />
        <meshStandardMaterial color={white} roughness={0.42} />
      </mesh>
      <mesh position={[0.162, 0.017, -0.008]} castShadow>
        <boxGeometry args={[0.022, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>

      {/* Row 3 (Caps blue + Alpha white + Enter charcoal + Nav blue) */}
      <mesh position={[-0.156, 0.017, 0.014]} castShadow>
        <boxGeometry args={[0.04, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>
      <mesh position={[-0.018, 0.017, 0.014]} castShadow>
        <boxGeometry args={[0.222, 0.01, 0.017]} />
        <meshStandardMaterial color={white} roughness={0.42} />
      </mesh>
      <mesh position={[0.122, 0.017, 0.014]} castShadow>
        <boxGeometry args={[0.044, 0.011, 0.017]} />
        <meshStandardMaterial color={charcoal} roughness={0.45} />
      </mesh>
      <mesh position={[0.162, 0.017, 0.014]} castShadow>
        <boxGeometry args={[0.022, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>

      {/* Row 4 (Shift blue + Alpha white + Right Shift blue + Up Arrow charcoal + End blue) */}
      <mesh position={[-0.152, 0.017, 0.035]} castShadow>
        <boxGeometry args={[0.048, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>
      <mesh position={[-0.018, 0.017, 0.035]} castShadow>
        <boxGeometry args={[0.205, 0.01, 0.017]} />
        <meshStandardMaterial color={white} roughness={0.42} />
      </mesh>
      <mesh position={[0.105, 0.017, 0.035]} castShadow>
        <boxGeometry args={[0.032, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>
      <mesh position={[0.136, 0.017, 0.035]} castShadow>
        <boxGeometry args={[0.02, 0.011, 0.017]} />
        <meshStandardMaterial color={charcoal} roughness={0.45} />
      </mesh>
      <mesh position={[0.162, 0.017, 0.035]} castShadow>
        <boxGeometry args={[0.022, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>

      {/* Row 5 (Bottom Modifiers blue + Charcoal Spacebar + Charcoal Arrows) */}
      <mesh position={[-0.138, 0.017, 0.056]} castShadow>
        <boxGeometry args={[0.075, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>
      <mesh position={[-0.025, 0.017, 0.056]} castShadow>
        <boxGeometry args={[0.136, 0.011, 0.017]} />
        <meshStandardMaterial color={charcoal} roughness={0.45} />
      </mesh>
      <mesh position={[0.072, 0.017, 0.056]} castShadow>
        <boxGeometry args={[0.044, 0.01, 0.017]} />
        <meshStandardMaterial color={skyBlue} roughness={0.42} />
      </mesh>
      <mesh position={[0.136, 0.017, 0.056]} castShadow>
        <boxGeometry args={[0.068, 0.011, 0.017]} />
        <meshStandardMaterial color={charcoal} roughness={0.45} />
      </mesh>
    </group>
  );
};

/**
 * HyperX Cloud II Red & Black Gaming Headset matching reference:
 * Black padded headband with red stitch trim, red metallic Y-forks,
 * matte-black oval earcups with red HX emblem, plush ear cushions,
 * and detachable curved boom microphone with foam windscreen.
 */
export const HyperXHeadsetModel: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const { bandGeo, stitchGeo, micGeo } = useMemo(() => {
    const bandCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.088, 0.01, 0),
      new THREE.Vector3(-0.074, 0.105, 0),
      new THREE.Vector3(0, 0.145, 0),
      new THREE.Vector3(0.074, 0.105, 0),
      new THREE.Vector3(0.088, 0.01, 0),
    ]);
    const stitchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.088, 0.015, 0.018),
      new THREE.Vector3(-0.074, 0.108, 0.018),
      new THREE.Vector3(0, 0.148, 0.018),
      new THREE.Vector3(0.074, 0.108, 0.018),
      new THREE.Vector3(0.088, 0.015, 0.018),
    ]);
    const micCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.085, -0.095, 0.02),
      new THREE.Vector3(-0.072, -0.14, 0.075),
      new THREE.Vector3(-0.025, -0.145, 0.13),
    ]);
    return {
      bandGeo: new THREE.TubeGeometry(bandCurve, 24, 0.016, 10, false),
      stitchGeo: new THREE.TubeGeometry(stitchCurve, 24, 0.003, 6, false),
      micGeo: new THREE.TubeGeometry(micCurve, 16, 0.0042, 8, false),
    };
  }, []);

  const redAccent = '#dc2626';
  const blackMatte = '#111827';

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Headband & Red Contrast Stitching */}
      <mesh geometry={bandGeo} castShadow>
        <meshStandardMaterial color={blackMatte} roughness={0.62} />
      </mesh>
      <mesh geometry={stitchGeo}>
        <meshStandardMaterial color={redAccent} roughness={0.45} />
      </mesh>

      {/* Slider Blocks, Red Aluminum Y-Forks & Earcups */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Slider Block */}
          <RoundedBox args={[0.026, 0.032, 0.034]} radius={0.005} smoothness={2} position={[side * 0.088, 0.002, 0]} castShadow>
            <meshStandardMaterial color={blackMatte} roughness={0.5} />
          </RoundedBox>
          {/* Red Aluminum Y-Fork Stem */}
          <mesh position={[side * 0.088, -0.028, 0]} castShadow>
            <boxGeometry args={[0.012, 0.042, 0.018]} />
            <meshStandardMaterial color={redAccent} metalness={0.55} roughness={0.28} />
          </mesh>
          {/* Red Fork Arms */}
          {[-0.024, 0.024].map((fz) => (
            <mesh key={fz} position={[side * 0.092, -0.06, fz]} rotation={[fz * 8, 0, side * -0.12]} castShadow>
              <boxGeometry args={[0.008, 0.048, 0.01]} />
              <meshStandardMaterial color={redAccent} metalness={0.55} roughness={0.28} />
            </mesh>
          ))}

          {/* Earcup Cushion (plush black torus) */}
          <mesh position={[side * 0.064, -0.072, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <torusGeometry args={[0.04, 0.016, 10, 20]} />
            <meshStandardMaterial color="#0f172a" roughness={0.85} />
          </mesh>
          {/* Matte Black Earcup Housing */}
          <mesh position={[side * 0.082, -0.072, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.046, 0.042, 0.032, 20]} />
            <meshStandardMaterial color={blackMatte} roughness={0.42} metalness={0.18} />
          </mesh>
          {/* Red HyperX Accent Emblem on Outer Shell */}
          <Text
            position={[side * 0.099, -0.072, 0]}
            rotation={[0, side * (Math.PI / 2), 0]}
            fontSize={0.028}
            fontWeight={800}
            color={redAccent}
            anchorX="center"
            anchorY="middle"
          >
            HX
          </Text>
        </group>
      ))}

      {/* Flexible Boom Microphone + Foam Windscreen */}
      <mesh geometry={micGeo} castShadow>
        <meshStandardMaterial color="#1e293b" roughness={0.55} />
      </mesh>
      <mesh position={[-0.025, -0.145, 0.134]} castShadow>
        <sphereGeometry args={[0.016, 12, 12]} />
        <meshStandardMaterial color="#090d16" roughness={0.95} />
      </mesh>
    </group>
  );
};

/**
 * Walnut Wall-Mounted Picture Frame displaying the user's uploaded photobooth image.
 */
export const FramedUserPhoto: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position = [-0.26, 1.56, -3.18], rotation = [0, 0, 0] }) => {
  const isNight = useWorkspaceStore((s) => s.theme === 'night');
  const [photoTex, setPhotoTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      setPhotoTex(tex);
    };
    img.src = photoboothUrl;

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      photoTex?.dispose();
    };
  }, [photoTex]);

  const frameWood = isNight ? '#5c3c24' : '#855c3c';

  return (
    <group position={position} rotation={rotation}>
      {/* Walnut Outer Frame */}
      <RoundedBox args={[0.52, 0.36, 0.032]} radius={0.008} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color={frameWood} roughness={0.52} />
      </RoundedBox>
      {/* Warm Cream Museum Mat-Board */}
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[0.46, 0.3]} />
        <meshStandardMaterial color="#f5efe6" roughness={0.85} />
      </mesh>
      {/* User's Photobooth Image */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[0.42, 0.27]} />
        {photoTex ? (
          <meshStandardMaterial
            key="photo-loaded"
            map={photoTex}
            roughness={0.35}
            emissive="#ffffff"
            emissiveMap={photoTex}
            emissiveIntensity={isNight ? 0.18 : 0.06}
          />
        ) : (
          <meshStandardMaterial key="photo-placeholder" color="#27272a" roughness={0.6} />
        )}
      </mesh>
    </group>
  );
};
