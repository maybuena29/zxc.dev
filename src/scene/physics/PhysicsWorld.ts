import type RAPIER_NS from '@dimforge/rapier3d-compat';

export interface StaticBoxSpec {
  center: [number, number, number];
  halfExtents: [number, number, number];
}

export interface DynamicPropSpec {
  id: string;
  label: string;
  shape: 'box' | 'sphere' | 'cylinder';
  halfExtents: [number, number, number];
  initialPosition: [number, number, number];
  mass: number;
  restitution: number;
  friction: number;
}

/**
 * Static room boundaries and furniture colliders for the 7.0m x 6.4m cutaway studio.
 */
export const STATIC_COLLIDERS: StaticBoxSpec[] = [
  // Floor slab (top surface at Y = 0)
  { center: [0, -0.15, 0], halfExtents: [3.7, 0.15, 3.4] },
  // Cutaway walls + invisible open-edge boundary guards
  { center: [0, 1.7, -3.35], halfExtents: [3.7, 1.8, 0.15] }, // North wall
  { center: [0, 1.7, 3.35], halfExtents: [3.7, 1.8, 0.15] },  // South edge
  { center: [-3.65, 1.7, 0], halfExtents: [0.15, 1.8, 3.4] }, // West wall
  { center: [3.65, 1.7, 0], halfExtents: [0.15, 1.8, 3.4] },  // East edge

  // Main developer desk (top surface at Y = 0.76)
  { center: [0.85, 0.38, -2.62], halfExtents: [1.24, 0.38, 0.45] },
  // Matching side PC drawer cabinet
  { center: [2.58, 0.38, -2.62], halfExtents: [0.36, 0.38, 0.45] },
  // North-West Collector Media Credenza
  { center: [-2.28, 0.25, -2.92], halfExtents: [0.78, 0.25, 0.26] },
  // Desk chair
  { center: [0.85, 0.45, -1.72], halfExtents: [0.34, 0.45, 0.34] },

  // Industrial Bookshelf (west wall)
  { center: [-3.12, 0.95, 1.15], halfExtents: [0.3, 0.95, 0.65] },
  // Low Side Comms Stand (south-west)
  { center: [-3.12, 0.34, 2.35], halfExtents: [0.3, 0.34, 0.42] },

  // Sofa & Sofa-back Console (center-south)
  { center: [0.2, 0.42, 1.35], halfExtents: [1.1, 0.42, 0.48] },
  { center: [0.2, 0.32, 2.02], halfExtents: [1.05, 0.32, 0.24] },
];

export const DYNAMIC_PROPS: DynamicPropSpec[] = [
  {
    id: 'zxc-cube',
    label: 'GAN Speedcube',
    shape: 'box',
    halfExtents: [0.056, 0.056, 0.056],
    initialPosition: [0.34, 0.822, -2.36],
    mass: 0.45,
    restitution: 0.35,
    friction: 0.6,
  },
  {
    id: 'coffee-mug',
    label: 'Coffee Mug',
    shape: 'cylinder',
    halfExtents: [0.045, 0.055, 0.045],
    initialPosition: [1.46, 0.82, -2.38],
    mass: 0.38,
    restitution: 0.18,
    friction: 0.72,
  },
  {
    id: 'kinetic-orb',
    label: 'Desk Orb',
    shape: 'sphere',
    halfExtents: [0.05, 0.05, 0.05],
    initialPosition: [1.52, 0.815, -2.58],
    mass: 0.3,
    restitution: 0.68,
    friction: 0.4,
  },
  {
    id: 'stack-block-a',
    label: 'Core Module Block',
    shape: 'box',
    halfExtents: [0.055, 0.038, 0.055],
    initialPosition: [0.12, 0.805, -2.55],
    mass: 0.35,
    restitution: 0.25,
    friction: 0.7,
  },
  {
    id: 'stack-block-b',
    label: 'UI Module Block',
    shape: 'box',
    halfExtents: [0.05, 0.038, 0.05],
    initialPosition: [0.12, 0.882, -2.55],
    mass: 0.32,
    restitution: 0.25,
    friction: 0.7,
  },
];

export interface PropTransform {
  position: [number, number, number];
  quaternion: [number, number, number, number];
}

/**
 * Centralized Rapier3D physics manager.
 * Handles WASM initialization, fixed-timestep stepping, player horizontal
 * obstacle sliding, and interactive rigid-body props.
 */
class WorkspacePhysicsWorld {
  private rapier: typeof RAPIER_NS | null = null;
  private world: RAPIER_NS.World | null = null;
  private propBodies = new Map<string, RAPIER_NS.RigidBody>();
  private initPromise: Promise<boolean> | null = null;
  private accumulator = 0;
  private heldId: string | null = null;

  async init(): Promise<boolean> {
    if (this.world) return true;
    if (this.initPromise) return this.initPromise;

    this.initPromise = (async () => {
      try {
        const RAPIER = (await import('@dimforge/rapier3d-compat')).default;
        await RAPIER.init();
        this.rapier = RAPIER;
        const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });

        for (const box of STATIC_COLLIDERS) {
          const bodyDesc = RAPIER.RigidBodyDesc.fixed().setTranslation(
            box.center[0],
            box.center[1],
            box.center[2]
          );
          const body = world.createRigidBody(bodyDesc);
          const colliderDesc = RAPIER.ColliderDesc.cuboid(
            box.halfExtents[0],
            box.halfExtents[1],
            box.halfExtents[2]
          )
            .setFriction(0.65)
            .setRestitution(0.15);
          world.createCollider(colliderDesc, body);
        }

        for (const prop of DYNAMIC_PROPS) {
          const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
            .setTranslation(
              prop.initialPosition[0],
              prop.initialPosition[1],
              prop.initialPosition[2]
            )
            .setLinearDamping(0.45)
            .setAngularDamping(0.55)
            .setCanSleep(true);
          const body = world.createRigidBody(bodyDesc);

          let colliderDesc: RAPIER_NS.ColliderDesc;
          if (prop.shape === 'sphere') {
            colliderDesc = RAPIER.ColliderDesc.ball(prop.halfExtents[0]);
          } else if (prop.shape === 'cylinder') {
            colliderDesc = RAPIER.ColliderDesc.cylinder(
              prop.halfExtents[1],
              prop.halfExtents[0]
            );
          } else {
            colliderDesc = RAPIER.ColliderDesc.cuboid(
              prop.halfExtents[0],
              prop.halfExtents[1],
              prop.halfExtents[2]
            );
          }

          colliderDesc
            .setMass(prop.mass)
            .setRestitution(prop.restitution)
            .setFriction(prop.friction);

          world.createCollider(colliderDesc, body);
          this.propBodies.set(prop.id, body);
        }

        this.world = world;
        return true;
      } catch {
        return false;
      }
    })();

    return this.initPromise;
  }

  isReady(): boolean {
    return this.world !== null;
  }

  step(deltaSeconds: number) {
    if (!this.world) return;
    const clamped = Math.min(deltaSeconds, 0.05);
    this.accumulator += clamped;
    const fixedDt = 1 / 60;
    let substeps = 0;
    while (this.accumulator >= fixedDt && substeps < 3) {
      this.world.step();
      this.accumulator -= fixedDt;
      substeps++;
    }

    // Keep any fallen/stray props safely inside room bounds
    for (const prop of DYNAMIC_PROPS) {
      const body = this.propBodies.get(prop.id);
      if (!body || this.heldId === prop.id) continue;
      const t = body.translation();
      if (t.y < -0.5 || Math.abs(t.x) > 3.6 || Math.abs(t.z) > 3.3) {
        this.resetSingleProp(prop.id);
      }
    }
  }

  setPropHeld(id: string | null) {
    if (!this.rapier) return;
    const RAPIER = this.rapier;
    if (this.heldId && this.heldId !== id) {
      const prev = this.propBodies.get(this.heldId);
      if (prev) {
        prev.setBodyType(RAPIER.RigidBodyType.Dynamic, true);
        prev.wakeUp();
      }
    }
    this.heldId = id;
    if (id) {
      const body = this.propBodies.get(id);
      if (body) {
        body.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased, true);
        body.setLinvel({ x: 0, y: 0, z: 0 }, true);
        body.setAngvel({ x: 0, y: 0, z: 0 }, true);
      }
    }
  }

  moveHeldProp(position: [number, number, number], spinAngle: number) {
    if (!this.heldId) return;
    const body = this.propBodies.get(this.heldId);
    if (!body) return;
    const clampedX = Math.max(-5.2, Math.min(5.2, position[0]));
    const clampedY = Math.max(0.2, Math.min(3.2, position[1]));
    const clampedZ = Math.max(-4.0, Math.min(4.0, position[2]));
    body.setNextKinematicTranslation({ x: clampedX, y: clampedY, z: clampedZ });
    const half = spinAngle * 0.5;
    body.setNextKinematicRotation({ x: 0, y: Math.sin(half), z: 0, w: Math.cos(half) });
  }

  releaseHeldProp(impulse?: [number, number, number]) {
    if (!this.heldId || !this.rapier) return;
    const RAPIER = this.rapier;
    const body = this.propBodies.get(this.heldId);
    this.heldId = null;
    if (body) {
      body.setBodyType(RAPIER.RigidBodyType.Dynamic, true);
      body.wakeUp();
      if (impulse) {
        body.applyImpulse({ x: impulse[0], y: impulse[1], z: impulse[2] }, true);
      }
    }
  }

  nudgeProp(id: string, impulse: [number, number, number]) {
    const body = this.propBodies.get(id);
    if (!body || this.heldId === id) return;
    body.wakeUp();
    body.applyImpulse({ x: impulse[0], y: impulse[1], z: impulse[2] }, true);
  }

  getPropTransform(id: string): PropTransform | null {
    const body = this.propBodies.get(id);
    if (!body) return null;
    const t = body.translation();
    const r = body.rotation();
    return {
      position: [t.x, t.y, t.z],
      quaternion: [r.x, r.y, r.z, r.w],
    };
  }

  resetSingleProp(id: string) {
    if (!this.rapier) return;
    const RAPIER = this.rapier;
    const spec = DYNAMIC_PROPS.find((p) => p.id === id);
    const body = this.propBodies.get(id);
    if (!spec || !body) return;
    body.setBodyType(RAPIER.RigidBodyType.Dynamic, true);
    body.setTranslation(
      {
        x: spec.initialPosition[0],
        y: spec.initialPosition[1],
        z: spec.initialPosition[2],
      },
      true
    );
    body.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
    body.setLinvel({ x: 0, y: 0, z: 0 }, true);
    body.setAngvel({ x: 0, y: 0, z: 0 }, true);
  }

  resetAllProps() {
    this.heldId = null;
    for (const prop of DYNAMIC_PROPS) {
      this.resetSingleProp(prop.id);
    }
  }

  /**
   * Resolves horizontal player movement against static furniture & room walls
   * using 2D circle-vs-AABB push-out so player motion is silky smooth and
   * works seamlessly even if Rapier WASM is disabled on low-end devices.
   */
  resolvePlayerPosition(
    nextX: number,
    nextZ: number,
    playerRadius = 0.42
  ): [number, number] {
    let x = Math.max(-3.05, Math.min(3.05, nextX));
    let z = Math.max(-2.75, Math.min(2.75, nextZ));

    // Skip floor and outer walls (first 5 colliders), resolve against furniture
    for (let i = 5; i < STATIC_COLLIDERS.length; i++) {
      const box = STATIC_COLLIDERS[i];
      const minX = box.center[0] - box.halfExtents[0];
      const maxX = box.center[0] + box.halfExtents[0];
      const minZ = box.center[2] - box.halfExtents[2];
      const maxZ = box.center[2] + box.halfExtents[2];

      const closestX = Math.max(minX, Math.min(x, maxX));
      const closestZ = Math.max(minZ, Math.min(z, maxZ));

      const dx = x - closestX;
      const dz = z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < playerRadius * playerRadius) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const overlap = playerRadius - dist;
          x += (dx / dist) * overlap;
          z += (dz / dist) * overlap;
        } else {
          // Center inside AABB: push out along nearest axis
          const penLeft = Math.abs(x - minX);
          const penRight = Math.abs(maxX - x);
          const penTop = Math.abs(z - minZ);
          const penBottom = Math.abs(maxZ - z);
          const minPen = Math.min(penLeft, penRight, penTop, penBottom);
          if (minPen === penLeft) x = minX - playerRadius;
          else if (minPen === penRight) x = maxX + playerRadius;
          else if (minPen === penTop) z = minZ - playerRadius;
          else z = maxZ + playerRadius;
        }
      }
    }

    return [
      Math.max(-3.05, Math.min(3.05, x)),
      Math.max(-2.75, Math.min(2.75, z)),
    ];
  }

  dispose() {
    if (this.world) {
      this.world.free();
      this.world = null;
      this.propBodies.clear();
      this.initPromise = null;
    }
  }
}

export const physicsWorld = new WorkspacePhysicsWorld();
