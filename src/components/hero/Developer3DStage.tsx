import React, { useEffect, useRef } from 'react';
import { PROFILE } from '../../data/portfolioData';
import { useHciSettings } from '../../context/HciSettingsContext';

type MotionMode = 'idle' | 'hover' | 'returning';

export function Developer3DStage() {
  const { reducedMotion } = useHciSettings();
  const bgRef = useRef<HTMLImageElement>(null);
  const fgRef = useRef<HTMLImageElement>(null);

  const modeRef = useRef<MotionMode>('idle');
  const currentRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const idleElapsedRef = useRef(0);

  useEffect(() => {
    const applyTransform = (px: number, py: number) => {
      if (bgRef.current) {
        const bgX = (-px * 16).toFixed(2);
        const bgY = (-py * 9).toFixed(2);
        bgRef.current.style.transform = `translate3d(${bgX}px, ${bgY}px, 0) scale(1.12)`;
      }
      if (fgRef.current) {
        const fgX = (px * 9).toFixed(2);
        const fgY = (py * 5).toFixed(2);
        fgRef.current.style.transform = `translate3d(${fgX}px, ${fgY}px, 0) scale(1.045)`;
      }
    };

    if (reducedMotion) {
      currentRef.current = { x: 0, y: 0 };
      applyTransform(0, 0);
      return;
    }

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const mode = modeRef.current;

      if (mode === 'idle') {
        idleElapsedRef.current += dt;
        const t = idleElapsedRef.current;
        // Both axes start cleanly at 0 when t = 0 so returning -> idle has zero jump
        targetRef.current.x = Math.sin(t * 0.65);
        targetRef.current.y = Math.sin(t * 0.45) * 0.5;
      } else if (mode === 'returning') {
        targetRef.current.x = 0;
        targetRef.current.y = 0;
      }

      // Exponential spring damping:
      // - hover: responsive cursor tracking (k=14)
      // - returning: smooth brisk reverse back to origin (k=5.2)
      // - idle: silky float follow (k=6)
      const k = mode === 'hover' ? 14 : mode === 'returning' ? 5.2 : 6;
      const alpha = 1 - Math.exp(-dt * k);

      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * alpha;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * alpha;

      if (mode === 'returning') {
        const dist = Math.hypot(currentRef.current.x, currentRef.current.y);
        if (dist < 0.015) {
          currentRef.current = { x: 0, y: 0 };
          idleElapsedRef.current = 0;
          modeRef.current = 'idle';
        }
      }

      applyTransform(currentRef.current.x, currentRef.current.y);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [reducedMotion]);

  const handlePointerEnter = () => {
    if (reducedMotion) return;
    modeRef.current = 'hover';
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    modeRef.current = 'hover';
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    };
  };

  const handlePointerLeave = () => {
    if (reducedMotion) return;
    modeRef.current = 'returning';
    targetRef.current = { x: 0, y: 0 };
  };

  return (
    <div className="spatial-shell">
      <div
        className="spatial-viewport"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label="Apple Spatial 3D portrait of Muhammad Danial Hakim"
      >
        <img
          ref={bgRef}
          src={PROFILE.spatialBgPhoto}
          alt=""
          aria-hidden="true"
          className="spatial-layer spatial-layer-bg"
          style={{ transform: 'translate3d(0px, 0px, 0) scale(1.12)' }}
        />

        <img
          ref={fgRef}
          src={PROFILE.spatialFgPhoto}
          alt="Spatial 3D portrait of Muhammad Danial Hakim in UTeM graduation regalia"
          className="spatial-layer spatial-layer-fg"
          style={{ transform: 'translate3d(0px, 0px, 0) scale(1.045)' }}
        />
      </div>
    </div>
  );
}
