import React, { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Realistic potted studio plants:
 * - LatheGeometry ceramic planter pot
 * - Curved TubeGeometry stems
 * - Layered curved leaf blades
 */
export const FloorMonsteraPlant: React.FC<{ position?: [number, number, number] }> = ({
  position = [-4.85, 0, -3.75],
}) => {
  const potGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.17, 0.0),
      new THREE.Vector2(0.24, 0.38),
      new THREE.Vector2(0.23, 0.44),
      new THREE.Vector2(0.2, 0.44),
      new THREE.Vector2(0.19, 0.36),
      new THREE.Vector2(0.0, 0.36),
    ];
    return new THREE.LatheGeometry(pts, 20);
  }, []);

  const stems = useMemo(() => {
    const specs = [
      [
        [0, 0.35, 0],
        [-0.08, 0.65, 0.06],
        [-0.22, 0.92, 0.15],
      ],
      [
        [0.02, 0.35, -0.02],
        [0.12, 0.72, -0.08],
        [0.24, 1.05, -0.14],
      ],
      [
        [-0.02, 0.35, -0.03],
        [-0.06, 0.78, -0.16],
        [-0.12, 1.12, -0.22],
      ],
      [
        [0.03, 0.35, 0.03],
        [0.14, 0.6, 0.14],
        [0.26, 0.84, 0.24],
      ],
      [
        [0, 0.35, 0],
        [0.02, 0.86, 0.02],
        [0.05, 1.24, 0.04],
      ],
    ];
    return specs.map((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
      return {
        tube: new THREE.TubeGeometry(curve, 12, 0.012, 6, false),
        tip: pts[2] as [number, number, number],
      };
    });
  }, []);

  const leafShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.12, 0.08, 0.16, 0.26, 0, 0.38);
    s.bezierCurveTo(-0.16, 0.26, -0.12, 0.08, 0, 0);
    return new THREE.ShapeGeometry(s, 8);
  }, []);

  const leafRotations: Array<[number, number, number]> = [
    [-0.75, -0.6, 0.2],
    [-0.65, 0.8, -0.2],
    [-0.8, 2.6, 0.15],
    [-0.7, -2.1, -0.15],
    [-0.55, 0.1, 0],
  ];

  return (
    <group position={position}>
      {/* Wooden Plant Stand Ring */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.06, 18]} />
        <meshStandardMaterial color="#78350f" roughness={0.7} />
      </mesh>

      {/* Ceramic Pot */}
      <mesh geometry={potGeo} position={[0, 0.05, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#334155" roughness={0.62} metalness={0.08} />
      </mesh>

      {/* Dark Soil Bed */}
      <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.2, 16]} />
        <meshStandardMaterial color="#1c1917" roughness={0.95} />
      </mesh>

      {/* Organic Stems & Broad Leaves */}
      {stems.map((stem, idx) => (
        <group key={idx}>
          <mesh geometry={stem.tube} castShadow>
            <meshStandardMaterial color="#166534" roughness={0.7} />
          </mesh>
          <mesh
            geometry={leafShape}
            position={stem.tip}
            rotation={leafRotations[idx]}
            castShadow
          >
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#15803d' : '#16a34a'}
              roughness={0.52}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Compact desk succulent in a small terracotta pot.
 */
export const DeskSucculent: React.FC<{ position?: [number, number, number] }> = ({
  position = [-1.14, 0.765, -2.8],
}) => {
  return (
    <group position={position}>
      <mesh position={[0, 0.045, 0]} castShadow>
        <cylinderGeometry args={[0.052, 0.04, 0.09, 14]} />
        <meshStandardMaterial color="#b45309" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.088, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.046, 12]} />
        <meshStandardMaterial color="#292524" roughness={0.95} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i * Math.PI * 2) / 6;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.022, 0.115, Math.sin(a) * 0.022]}
            rotation={[Math.sin(a) * 0.55, -a, -Math.cos(a) * 0.55]}
            castShadow
          >
            <coneGeometry args={[0.016, 0.055, 6]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#10b981' : '#059669'} roughness={0.55} />
          </mesh>
        );
      })}
    </group>
  );
};
