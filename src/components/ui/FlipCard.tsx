import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { handleSpotlightMove } from '../../utils/spotlight';

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  frontTop?: React.ReactNode;
  frontAction?: React.ReactNode;
  minHeight?: string;
  label?: string;
  className?: string;
}

export function FlipCard({
  front,
  back,
  frontTop,
  frontAction,
  minHeight = '260px',
  label = 'Flip card',
  className = '',
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`flip-card ${flipped ? 'is-flipped' : ''} ${className}`.trim()} style={{ minBlockSize: minHeight }}>
      <div className="flip-card-inner">
        <div
          className="flip-card-face flip-card-front editorial-panel dev-spotlight"
          onPointerMove={handleSpotlightMove}
        >
          {frontTop}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {front}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: frontAction ? 'space-between' : 'flex-end',
              alignItems: 'center',
              gap: '0.5rem',
              marginTop: '0.75rem',
            }}
          >
            {frontAction}
            <button
              type="button"
              className="btn-pill btn-secondary btn-flip-trigger"
              style={{ padding: '0.34rem 0.85rem', minBlockSize: '34px', fontSize: '0.76rem' }}
              onClick={() => setFlipped(true)}
              aria-expanded={flipped}
              aria-label={`${label}: show details`}
            >
              <RotateCw size={13} /> Flip for Details
            </button>
          </div>
        </div>

        <div className="flip-card-face flip-card-back editorial-panel">
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {back}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
            <button
              type="button"
              className="btn-pill btn-secondary btn-flip-trigger"
              style={{ padding: '0.34rem 0.85rem', minBlockSize: '34px', fontSize: '0.76rem' }}
              onClick={() => setFlipped(false)}
              aria-expanded={flipped}
              aria-label={`${label}: return to front`}
            >
              <RotateCw size={13} /> Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
