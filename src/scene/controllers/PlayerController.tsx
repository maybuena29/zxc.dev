import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { WORKSPACE_STATIONS } from '../../data/portfolioData';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { physicsWorld } from '../physics/PhysicsWorld';

/**
 * Shared mobile touch input bridge read directly inside useFrame.
 */
export const touchInputBridge = {
  moveX: 0,
  moveY: 0,
  lookDeltaX: 0,
  lookDeltaY: 0,
};

const ORBIT_CENTER = new THREE.Vector3(-0.25, 0.95, -0.35);

/**
 * Unified Camera & Navigation Controller:
 * - On Overview: Smooth bounded isometric diorama orbit + zoom (plus portrait framing adaptation)
 * - Inside Studio (WASD/Arrows/Joystick or Station focus): Smooth damped eye-level walk + look with collisions
 */
export const PlayerController: React.FC = () => {
  const { camera, gl, size } = useThree();

  const keys = useRef<Record<string, boolean>>({});
  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  // Interior walk state
  const navMode = useRef<'orbit' | 'walk'>('orbit');
  const playerPos = useRef(new THREE.Vector3(4.65, 3.85, 4.75));
  const yaw = useRef(0);
  const pitch = useRef(-0.42);
  const velocity = useRef(new THREE.Vector3());

  // Diorama orbit spherical state
  const orbitAzimuth = useRef(0.76); // radians around Y from +Z toward +X
  const orbitPolar = useRef(1.06);   // radians from +Y down
  const orbitRadius = useRef(7.2);

  // Glide transition targets
  const glideTargetPos = useRef<THREE.Vector3 | null>(null);
  const glideLookAt = useRef<THREE.Vector3 | null>(null);
  const isGliding = useRef(false);

  const focusedStation = useWorkspaceStore((s) => s.focusedStation);
  const resetCounter = useWorkspaceStore((s) => s.resetCounter);
  const entered = useWorkspaceStore((s) => s.entered);
  const reduceMotion = useWorkspaceStore((s) => s.reduceMotion);
  const mode2D = useWorkspaceStore((s) => s.mode2D);

  // Adapt default overview orbit distance for portrait mobile screens
  useEffect(() => {
    const isPortrait = size.width < size.height;
    if (navMode.current === 'orbit' && focusedStation === 'overview') {
      orbitRadius.current = isPortrait ? 9.4 : 7.1;
    }
  }, [size.width, size.height, focusedStation]);

  // Handle station changes & resets
  useEffect(() => {
    const station = WORKSPACE_STATIONS[focusedStation];
    if (!station) return;

    if (focusedStation === 'overview') {
      navMode.current = 'orbit';
      const isPortrait = size.width < size.height;
      orbitAzimuth.current = 0.76;
      orbitPolar.current = 1.06;
      orbitRadius.current = isPortrait ? 9.4 : 7.1;

      const sinP = Math.sin(orbitPolar.current);
      const targetPos = new THREE.Vector3(
        ORBIT_CENTER.x + orbitRadius.current * sinP * Math.sin(orbitAzimuth.current),
        ORBIT_CENTER.y + orbitRadius.current * Math.cos(orbitPolar.current),
        ORBIT_CENTER.z + orbitRadius.current * sinP * Math.cos(orbitAzimuth.current)
      );

      if (reduceMotion) {
        playerPos.current.copy(targetPos);
        camera.position.copy(targetPos);
        camera.lookAt(ORBIT_CENTER);
        isGliding.current = false;
      } else {
        glideTargetPos.current = targetPos;
        glideLookAt.current = ORBIT_CENTER.clone();
        isGliding.current = true;
      }
      return;
    }

    navMode.current = 'walk';
    const targetPos = new THREE.Vector3(...station.cameraPosition);
    const lookTarget = new THREE.Vector3(...station.cameraTarget);

    if (reduceMotion) {
      playerPos.current.copy(targetPos);
      camera.position.copy(targetPos);
      camera.lookAt(lookTarget);
      const euler = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
      yaw.current = euler.y;
      pitch.current = euler.x;
      isGliding.current = false;
    } else {
      glideTargetPos.current = targetPos;
      glideLookAt.current = lookTarget;
      isGliding.current = true;
    }
  }, [focusedStation, resetCounter, camera, reduceMotion, size.width, size.height]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const code = e.code;
      keys.current[code] = true;

      if (
        ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(
          code
        )
      ) {
        if (navMode.current === 'orbit') {
          navMode.current = 'walk';
          playerPos.current.set(0.85, 1.55, 0.2);
          yaw.current = 0;
          pitch.current = -0.08;
        }
        isGliding.current = false;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };

    const dom = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      dragging.current = true;
      lastPointer.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging.current || e.pointerType === 'touch') return;
      const dx = e.clientX - lastPointer.current.x;
      const dy = e.clientY - lastPointer.current.y;
      lastPointer.current = { x: e.clientX, y: e.clientY };

      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        isGliding.current = false;
      }

      if (navMode.current === 'orbit') {
        orbitAzimuth.current = Math.max(
          0.1,
          Math.min(Math.PI * 0.45, orbitAzimuth.current - dx * 0.005)
        );
        orbitPolar.current = Math.max(
          0.55,
          Math.min(1.32, orbitPolar.current - dy * 0.0045)
        );
      } else {
        yaw.current -= dx * 0.0038;
        pitch.current = Math.max(-1.05, Math.min(0.85, pitch.current - dy * 0.0032));
      }
    };

    const onPointerUp = () => {
      dragging.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      if (navMode.current !== 'orbit') return;
      orbitRadius.current = Math.max(
        4.4,
        Math.min(10.5, orbitRadius.current + e.deltaY * 0.004)
      );
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [gl]);

  const forwardVec = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());
  const targetQuat = useRef(new THREE.Quaternion());
  const lookMatrix = useRef(new THREE.Matrix4());
  const desiredOrbitPos = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    if (mode2D) return;
    const dt = Math.min(delta, 0.05);

    if (touchInputBridge.lookDeltaX !== 0 || touchInputBridge.lookDeltaY !== 0) {
      isGliding.current = false;
      if (navMode.current === 'orbit') {
        orbitAzimuth.current = Math.max(
          0.1,
          Math.min(Math.PI * 0.45, orbitAzimuth.current - touchInputBridge.lookDeltaX * 0.005)
        );
        orbitPolar.current = Math.max(
          0.55,
          Math.min(1.32, orbitPolar.current - touchInputBridge.lookDeltaY * 0.0045)
        );
      } else {
        yaw.current -= touchInputBridge.lookDeltaX * 0.0045;
        pitch.current = Math.max(
          -1.05,
          Math.min(0.85, pitch.current - touchInputBridge.lookDeltaY * 0.0038)
        );
      }
      touchInputBridge.lookDeltaX = 0;
      touchInputBridge.lookDeltaY = 0;
    }

    if (Math.abs(touchInputBridge.moveX) > 0.06 || Math.abs(touchInputBridge.moveY) > 0.06) {
      if (navMode.current === 'orbit') {
        navMode.current = 'walk';
        playerPos.current.set(0.85, 1.55, 0.2);
        yaw.current = 0;
        pitch.current = -0.08;
      }
      isGliding.current = false;
    }

    if (isGliding.current && glideTargetPos.current && glideLookAt.current) {
      const alpha = 1 - Math.exp(-5.5 * dt);
      playerPos.current.lerp(glideTargetPos.current, alpha);
      camera.position.copy(playerPos.current);

      lookMatrix.current.lookAt(playerPos.current, glideLookAt.current, camera.up);
      targetQuat.current.setFromRotationMatrix(lookMatrix.current);
      camera.quaternion.slerp(targetQuat.current, alpha);

      const euler = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
      yaw.current = euler.y;
      pitch.current = euler.x;

      if (
        playerPos.current.distanceTo(glideTargetPos.current) < 0.03 &&
        camera.quaternion.angleTo(targetQuat.current) < 0.015
      ) {
        isGliding.current = false;
      }
      return;
    }

    if (navMode.current === 'orbit') {
      const sinP = Math.sin(orbitPolar.current);
      desiredOrbitPos.current.set(
        ORBIT_CENTER.x + orbitRadius.current * sinP * Math.sin(orbitAzimuth.current),
        ORBIT_CENTER.y + orbitRadius.current * Math.cos(orbitPolar.current),
        ORBIT_CENTER.z + orbitRadius.current * sinP * Math.cos(orbitAzimuth.current)
      );
      const alpha = 1 - Math.exp(-8 * dt);
      playerPos.current.lerp(desiredOrbitPos.current, alpha);
      camera.position.copy(playerPos.current);
      camera.lookAt(ORBIT_CENTER);
      return;
    }

    // Interior free-roam movement
    const commandOpen = useWorkspaceStore.getState().commandPaletteOpen;
    let moveForward = 0;
    let moveStrafe = 0;

    if (entered && !commandOpen) {
      if (keys.current['KeyW'] || keys.current['ArrowUp']) moveForward += 1;
      if (keys.current['KeyS'] || keys.current['ArrowDown']) moveForward -= 1;
      if (keys.current['KeyA'] || keys.current['ArrowLeft']) moveStrafe -= 1;
      if (keys.current['KeyD'] || keys.current['ArrowRight']) moveStrafe += 1;

      moveForward += touchInputBridge.moveY;
      moveStrafe += touchInputBridge.moveX;
    }

    const sprint = keys.current['ShiftLeft'] || keys.current['ShiftRight'] ? 1.55 : 1.0;
    const speed = 2.8 * sprint;

    forwardVec.current.set(-Math.sin(yaw.current), 0, -Math.cos(yaw.current)).normalize();
    rightVec.current.set(Math.cos(yaw.current), 0, -Math.sin(yaw.current)).normalize();

    const inputLen = Math.hypot(moveForward, moveStrafe);
    const normF = inputLen > 1 ? moveForward / inputLen : moveForward;
    const normS = inputLen > 1 ? moveStrafe / inputLen : moveStrafe;

    const desiredVx = (forwardVec.current.x * normF + rightVec.current.x * normS) * speed;
    const desiredVz = (forwardVec.current.z * normF + rightVec.current.z * normS) * speed;

    const damping = 1 - Math.exp(-10 * dt);
    velocity.current.x += (desiredVx - velocity.current.x) * damping;
    velocity.current.z += (desiredVz - velocity.current.z) * damping;

    if (Math.abs(velocity.current.x) > 0.001 || Math.abs(velocity.current.z) > 0.001) {
      const [resolvedX, resolvedZ] = physicsWorld.resolvePlayerPosition(
        playerPos.current.x + velocity.current.x * dt,
        playerPos.current.z + velocity.current.z * dt
      );
      playerPos.current.x = resolvedX;
      playerPos.current.z = resolvedZ;
    }

    camera.position.copy(playerPos.current);
    const euler = new THREE.Euler(pitch.current, yaw.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);
  });

  return null;
};
