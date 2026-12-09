import React, { useEffect, useMemo, useRef } from 'react';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { DYNAMIC_PROPS, physicsWorld } from './PhysicsWorld';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { getGanLogoTexture } from '../canvasTextures';

const PROP_STYLES: Record<
  string,
  { color: string; emissive?: string; roughness: number; metalness: number }
> = {
  'zxc-cube': { color: '#0f172a', emissive: '#0891b2', roughness: 0.28, metalness: 0.55 },
  'coffee-mug': { color: '#f1f5f9', roughness: 0.32, metalness: 0.08 },
  'kinetic-orb': { color: '#10b981', emissive: '#059669', roughness: 0.16, metalness: 0.82 },
  'stack-block-a': { color: '#ef4444', roughness: 0.42, metalness: 0.25 },
  'stack-block-b': { color: '#38bdf8', roughness: 0.42, metalness: 0.25 },
};

const GAN_FACES: Array<{
  normal: [number, number, number];
  rot: [number, number, number];
  color: string;
  hasLogo?: boolean;
}> = [
  { normal: [0, 0, 1], rot: [0, 0, 0], color: '#f8fafc', hasLogo: true },     // Front: White + GAN logo
  { normal: [0, 0, -1], rot: [0, Math.PI, 0], color: '#facc15' },             // Back: Yellow
  { normal: [1, 0, 0], rot: [0, Math.PI / 2, 0], color: '#dc2626' },          // Right: Red
  { normal: [-1, 0, 0], rot: [0, -Math.PI / 2, 0], color: '#f97316' },        // Left: Orange
  { normal: [0, 1, 0], rot: [-Math.PI / 2, 0, 0], color: '#2563eb' },         // Top: Blue
  { normal: [0, -1, 0], rot: [Math.PI / 2, 0, 0], color: '#16a34a' },         // Bottom: Green
];

const GanRubiksCube: React.FC<{ isHeld: boolean }> = ({ isHeld }) => {
  const ganLogoTex = useMemo(() => getGanLogoTexture(), []);
  const offset = 0.034;
  const faceDist = 0.05;

  return (
    <group rotation={[0, 0.45, 0]}>
      {/* Dark Internal Speedcube Mechanism Core */}
      <RoundedBox args={[0.092, 0.092, 0.092]} radius={0.014} smoothness={2} castShadow>
        <meshStandardMaterial color="#090d16" roughness={0.45} />
      </RoundedBox>

      {/* 6 Stickerless UV-Coated Faces (3x3 rounded tiles + circular center caps) */}
      {GAN_FACES.map((face, fIdx) => (
        <group
          key={fIdx}
          position={[
            face.normal[0] * faceDist,
            face.normal[1] * faceDist,
            face.normal[2] * faceDist,
          ]}
          rotation={face.rot}
        >
          {[-1, 0, 1].map((row) =>
            [-1, 0, 1].map((col) => {
              const isCenter = row === 0 && col === 0;
              if (isCenter) {
                return (
                  <group key={`${row}-${col}`}>
                    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
                      <cylinderGeometry args={[0.0155, 0.0155, 0.011, 18]} />
                      <meshStandardMaterial
                        color={face.color}
                        emissive={isHeld ? '#22d3ee' : '#000000'}
                        emissiveIntensity={isHeld ? 0.35 : 0}
                        roughness={0.14}
                        metalness={0.08}
                      />
                    </mesh>
                    {face.hasLogo && (
                      <mesh position={[0, 0, 0.006]}>
                        <circleGeometry args={[0.014, 18]} />
                        <meshStandardMaterial map={ganLogoTex} roughness={0.18} />
                      </mesh>
                    )}
                  </group>
                );
              }
              return (
                <RoundedBox
                  key={`${row}-${col}`}
                  args={[0.032, 0.032, 0.011]}
                  radius={0.0045}
                  smoothness={2}
                  position={[col * offset, row * offset, 0]}
                  castShadow
                  receiveShadow
                >
                  <meshStandardMaterial
                    color={face.color}
                    emissive={isHeld ? '#22d3ee' : '#000000'}
                    emissiveIntensity={isHeld ? 0.35 : 0}
                    roughness={0.14}
                    metalness={0.08}
                  />
                </RoundedBox>
              );
            })
          )}
        </group>
      ))}
    </group>
  );
};

/**
 * Physical interactive desk props driven by Rapier3D dynamic rigid bodies.
 * Sculpted coffee mug, beveled dev cube, brushed metallic orb, and stack blocks.
 */
export const InteractiveProps: React.FC = () => {
  const { camera } = useThree();
  const groupRefs = useRef<Record<string, THREE.Group | null>>({});
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const spinAngle = useRef(0);
  const holdVec = useRef(new THREE.Vector3());
  const forwardVec = useRef(new THREE.Vector3());

  const physicsEnabled = useWorkspaceStore((s) => s.physicsEnabled);
  const physicsReady = useWorkspaceStore((s) => s.physicsReady);
  const heldPropId = useWorkspaceStore((s) => s.heldPropId);
  const setHeldPropId = useWorkspaceStore((s) => s.setHeldPropId);
  const setHoveredTarget = useWorkspaceStore((s) => s.setHoveredTarget);
  const propResetCounter = useWorkspaceStore((s) => s.propResetCounter);

  const mugBodyGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.056),
      new THREE.Vector2(0.044, -0.056),
      new THREE.Vector2(0.047, 0.056),
      new THREE.Vector2(0.041, 0.056),
      new THREE.Vector2(0.039, -0.046),
      new THREE.Vector2(0.0, -0.046),
    ];
    return new THREE.LatheGeometry(pts, 20);
  }, []);

  useEffect(() => {
    if (propResetCounter > 0) {
      physicsWorld.resetAllProps();
    }
  }, [propResetCounter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const held = useWorkspaceStore.getState().heldPropId;
      if (e.code === 'KeyR') {
        physicsWorld.resetAllProps();
        setHeldPropId(null);
        return;
      }
      if (!held) return;

      if (e.code === 'KeyE' || e.code === 'Space') {
        e.preventDefault();
        camera.getWorldDirection(forwardVec.current);
        physicsWorld.releaseHeldProp([
          forwardVec.current.x * 1.4,
          0.35,
          forwardVec.current.z * 1.4,
        ]);
        setHeldPropId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [camera, setHeldPropId]);

  useFrame((_, delta) => {
    if (!physicsEnabled || !physicsReady) return;

    if (heldPropId) {
      spinAngle.current += delta * 1.25;
      camera.getWorldDirection(forwardVec.current);
      holdVec.current
        .copy(camera.position)
        .addScaledVector(forwardVec.current, 1.05);
      holdVec.current.y = Math.max(0.35, holdVec.current.y - 0.12);

      physicsWorld.moveHeldProp(
        [holdVec.current.x, holdVec.current.y, holdVec.current.z],
        spinAngle.current
      );
    }

    for (const prop of DYNAMIC_PROPS) {
      const grp = groupRefs.current[prop.id];
      if (!grp) continue;
      const transform = physicsWorld.getPropTransform(prop.id);
      if (transform) {
        grp.position.set(...transform.position);
        grp.quaternion.set(...transform.quaternion);
      }
    }
  });

  const handlePropClick = (id: string, e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!physicsEnabled || !physicsReady) return;
    if (pointerDownPos.current) {
      const dx = e.clientX - pointerDownPos.current.x;
      const dy = e.clientY - pointerDownPos.current.y;
      if (dx * dx + dy * dy > 64) return;
    }

    if (heldPropId === id) {
      camera.getWorldDirection(forwardVec.current);
      physicsWorld.releaseHeldProp([
        forwardVec.current.x * 1.2,
        0.3,
        forwardVec.current.z * 1.2,
      ]);
      setHeldPropId(null);
    } else {
      physicsWorld.setPropHeld(id);
      setHeldPropId(id);
    }
  };

  return (
    <group>
      {DYNAMIC_PROPS.map((prop) => {
        const style = PROP_STYLES[prop.id] ?? {
          color: '#38bdf8',
          roughness: 0.4,
          metalness: 0.2,
        };
        const isHeld = heldPropId === prop.id;

        return (
          <group
            key={prop.id}
            ref={(el) => {
              groupRefs.current[prop.id] = el;
            }}
            position={prop.initialPosition}
            onPointerDown={(e) => {
              pointerDownPos.current = { x: e.clientX, y: e.clientY };
            }}
            onClick={(e) => handlePropClick(prop.id, e)}
            onPointerOver={(e) => {
              e.stopPropagation();
              if (!physicsEnabled) return;
              document.body.style.cursor = 'grab';
              setHoveredTarget({
                id: prop.id,
                label: prop.label,
                hint: isHeld ? 'Drop (E)' : 'Pick up',
              });
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'auto';
              const cur = useWorkspaceStore.getState().hoveredTarget;
              if (cur?.id === prop.id) setHoveredTarget(null);
            }}
          >
            {prop.id === 'coffee-mug' ? (
              <group>
                <mesh geometry={mugBodyGeo} castShadow receiveShadow>
                  <meshStandardMaterial
                    color={style.color}
                    emissive={isHeld ? '#22d3ee' : '#000000'}
                    emissiveIntensity={isHeld ? 0.35 : 0}
                    roughness={style.roughness}
                    metalness={style.metalness}
                  />
                </mesh>
                {/* Curved Handle */}
                <mesh position={[0.048, 0.002, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
                  <torusGeometry args={[0.028, 0.007, 8, 16, Math.PI]} />
                  <meshStandardMaterial color={style.color} roughness={style.roughness} />
                </mesh>
                {/* Dark Espresso Surface */}
                <mesh position={[0, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <circleGeometry args={[0.039, 16]} />
                  <meshStandardMaterial color="#3b1f0f" roughness={0.18} metalness={0.05} />
                </mesh>
              </group>
            ) : prop.id === 'zxc-cube' ? (
              <GanRubiksCube isHeld={isHeld} />
            ) : prop.shape === 'sphere' ? (
              <mesh castShadow receiveShadow>
                <sphereGeometry args={[prop.halfExtents[0], 20, 20]} />
                <meshStandardMaterial
                  color={style.color}
                  emissive={isHeld ? '#22d3ee' : style.emissive ?? '#000000'}
                  emissiveIntensity={isHeld ? 0.5 : 0.16}
                  roughness={style.roughness}
                  metalness={style.metalness}
                />
              </mesh>
            ) : (
              <RoundedBox
                args={[
                  prop.halfExtents[0] * 2,
                  prop.halfExtents[1] * 2,
                  prop.halfExtents[2] * 2,
                ]}
                radius={0.01}
                smoothness={3}
                castShadow
                receiveShadow
              >
                <meshStandardMaterial
                  color={style.color}
                  emissive={isHeld ? '#22d3ee' : '#000000'}
                  emissiveIntensity={isHeld ? 0.45 : 0}
                  roughness={style.roughness}
                  metalness={style.metalness}
                />
              </RoundedBox>
            )}
          </group>
        );
      })}
    </group>
  );
};
