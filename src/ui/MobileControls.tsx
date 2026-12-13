import React, { useEffect, useRef, useState } from 'react';
import { touchInputBridge } from '../scene/controllers/PlayerController';
import { useWorkspaceStore } from '../store/useWorkspaceStore';

/**
 * Mobile & tablet touch navigation overlay:
 * - Left thumb virtual joystick for free-roam walking
 * - Right touch-and-drag pad for smooth camera look (only on touch devices)
 * - Automatically hides while a content panel or 2D mode is open so it never obscures text
 */
export const MobileControls: React.FC = () => {
  const entered = useWorkspaceStore((s) => s.entered);
  const activeStation = useWorkspaceStore((s) => s.activeStation);
  const mode2D = useWorkspaceStore((s) => s.mode2D);
  const commandPaletteOpen = useWorkspaceStore((s) => s.commandPaletteOpen);

  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [netlifyBadgePresent, setNetlifyBadgePresent] = useState(false);
  const [knobOffset, setKnobOffset] = useState({ x: 0, y: 0 });
  const joyOrigin = useRef<{ x: number; y: number } | null>(null);
  const lookTouch = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const check = () => {
      setIsTouchDevice(
        'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768
      );
      const isDeployPreview =
        /deploy-preview-|--.*\.netlify\.app/i.test(window.location.hostname) ||
        Boolean(
          document.querySelector(
            '[data-netlify-deploy-preview], #netlify-toolbar, netlify-toolbar, netlify-drawer, [id*="netlify" i], [class*="netlify" i], iframe[src*="netlify"], a[href*="netlify.com"], script[src*="netlify-drawer"]'
          )
        );
      setNetlifyBadgePresent(isDeployPreview);
    };
    check();
    window.addEventListener('resize', check);
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener('resize', check);
      observer.disconnect();
    };
  }, []);

  // Touch-drag anywhere on empty canvas to look around
  useEffect(() => {
    if (!isTouchDevice || !entered || activeStation || mode2D || commandPaletteOpen) return;

    const onTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, aside, nav, [data-joystick]')) return;
      if (lookTouch.current === null && e.changedTouches.length > 0) {
        const t = e.changedTouches[0];
        lookTouch.current = { id: t.identifier, x: t.clientX, y: t.clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const activeLook = lookTouch.current;
      if (!activeLook) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === activeLook.id) {
          touchInputBridge.lookDeltaX += t.clientX - activeLook.x;
          touchInputBridge.lookDeltaY += t.clientY - activeLook.y;
          activeLook.x = t.clientX;
          activeLook.y = t.clientY;
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      const activeLook = lookTouch.current;
      if (!activeLook) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === activeLook.id) {
          lookTouch.current = null;
        }
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [isTouchDevice, entered, activeStation, mode2D, commandPaletteOpen]);

  if (!isTouchDevice || !entered || activeStation || mode2D || commandPaletteOpen) {
    return null;
  }

  const maxRadius = 32;

  const updateStick = (clientX: number, clientY: number) => {
    if (!joyOrigin.current) return;
    const dx = clientX - joyOrigin.current.x;
    const dy = clientY - joyOrigin.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxRadius);
    const angle = Math.atan2(dy, dx);
    const ox = Math.cos(angle) * clamped;
    const oy = Math.sin(angle) * clamped;

    setKnobOffset({ x: ox, y: oy });
    touchInputBridge.moveX = ox / maxRadius;
    touchInputBridge.moveY = -oy / maxRadius;
  };

  const resetStick = () => {
    joyOrigin.current = null;
    setKnobOffset({ x: 0, y: 0 });
    touchInputBridge.moveX = 0;
    touchInputBridge.moveY = 0;
  };

  return (
    <div
      data-joystick="true"
      className={`pointer-events-auto fixed left-3 z-20 flex flex-col items-center gap-1 select-none touch-none ${
        netlifyBadgePresent ? 'bottom-32' : 'bottom-20'
      }`}
    >
      <div
        aria-label="Movement joystick"
        onTouchStart={(e) => {
          const t = e.changedTouches[0];
          const rect = e.currentTarget.getBoundingClientRect();
          joyOrigin.current = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          };
          updateStick(t.clientX, t.clientY);
        }}
        onTouchMove={(e) => {
          const t = e.changedTouches[0];
          updateStick(t.clientX, t.clientY);
        }}
        onTouchEnd={resetStick}
        onTouchCancel={resetStick}
        className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/35 bg-slate-950/65 backdrop-blur-md"
      >
        <div
          style={{
            transform: `translate(${knobOffset.x}px, ${knobOffset.y}px)`,
          }}
          className="h-10 w-10 rounded-full border border-cyan-300/70 bg-cyan-400/30 shadow-inner"
        />
      </div>
    </div>
  );
};
