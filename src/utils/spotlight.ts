import type React from 'react';

/**
 * Updates cursor coordinates on spotlight-enabled surfaces cleanly on the element itself
 * without triggering React re-renders during pointer movement.
 */
export function handleSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
  const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
  e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
  e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
}
