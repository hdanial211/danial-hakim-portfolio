import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useHciSettings } from '../../context/HciSettingsContext';

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Dennis Snellenberg-inspired spring magnetic cursor pull wrapper.
 * Automatically disables transform displacement when Reduced Motion is active.
 */
export function Magnetic({
  children,
  strength = 0.28,
  className = '',
  style,
}: MagneticProps) {
  const { reducedMotion } = useHciSettings();
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 280, damping: 18, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 280, damping: 18, mass: 0.35 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current || e.pointerType === 'touch') return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-14, Math.min(14, dx * strength)));
    rawY.set(Math.max(-12, Math.min(12, dy * strength)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (reducedMotion) {
    return (
      <div className={className} style={{ display: 'inline-flex', ...style }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ display: 'inline-flex', x, y, ...style }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </motion.div>
  );
}
