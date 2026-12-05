import { useState } from 'react';
import { motion } from 'framer-motion';
import { useHciSettings } from '../../context/HciSettingsContext';

export interface PolaroidFrame {
  id: string;
  src: string;
  caption: string;
  tag: string;
  rotate: number;
  offsetY: number;
  objectPosition?: string;
}

const DEFAULT_FRAMES: PolaroidFrame[] = [
  {
    id: 'hackathon',
    src: '/assets/personal/hackathon-win.jpg',
    caption: '#2 DTC Battle of Coders',
    tag: 'FTMK 48H',
    rotate: -7,
    offsetY: 12,
    objectPosition: '50% 22%',
  },
  {
    id: 'convo',
    src: '/assets/personal/convo-lake.jpg',
    caption: 'UTeM Diploma Convo',
    tag: 'ELECTRICAL',
    rotate: -2.2,
    offsetY: 0,
    objectPosition: '50% 25%',
  },
  {
    id: 'hiking',
    src: '/assets/personal/hiking-bearhill.jpg',
    caption: 'Bearhill Trail · Melaka',
    tag: 'OUTDOORS',
    rotate: 2.5,
    offsetY: 8,
    objectPosition: '50% 28%',
  },
  {
    id: 'melaka',
    src: '/assets/personal/casual-trx.jpg',
    caption: 'Danial Hakim · Dev',
    tag: 'YEAR 3 CS',
    rotate: 6.5,
    offsetY: 16,
    objectPosition: '50% 18%',
  },
];

interface PolaroidFanStackProps {
  frames?: PolaroidFrame[];
}

/**
 * Interactive 4-Photo Fanning Polaroid Stack inspired by aayushbharti.in.
 * Straightens, lifts, and focuses individual moments on hover, focus, or click.
 */
export function PolaroidFanStack({ frames = DEFAULT_FRAMES }: PolaroidFanStackProps) {
  const { reducedMotion } = useHciSettings();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [fannedOpen, setFannedOpen] = useState(false);

  return (
    <div
      className="polaroid-fan-wrap"
      onMouseEnter={() => setFannedOpen(true)}
      onMouseLeave={() => {
        setFannedOpen(false);
        setHoveredId(null);
      }}
    >
      <div className="polaroid-fan-track" role="list" aria-label="Personal and academic milestone photos">
        {frames.map((frame, index) => {
          const isPinned = pinnedId === frame.id;
          const isFocused = isPinned || hoveredId === frame.id;
          const baseRotate = fannedOpen || pinnedId ? frame.rotate * 1.18 : frame.rotate;
          const targetRotate = isFocused ? 0 : baseRotate;
          const targetY = isFocused ? -14 : fannedOpen ? frame.offsetY * 0.4 : frame.offsetY;

          return (
            <motion.button
              key={frame.id}
              type="button"
              role="listitem"
              className={`polaroid-card ${isFocused ? 'is-focused' : ''}`}
              onClick={() => setPinnedId((prev) => (prev === frame.id ? null : frame.id))}
              onMouseEnter={() => setHoveredId(frame.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === frame.id ? null : prev))}
              onFocus={() => {
                setFannedOpen(true);
                setHoveredId(frame.id);
              }}
              animate={
                reducedMotion
                  ? { rotate: frame.rotate * 0.4, y: 0, scale: 1 }
                  : {
                      rotate: targetRotate,
                      y: targetY,
                      scale: isFocused ? 1.07 : 1,
                    }
              }
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              style={{
                zIndex: isPinned ? 35 : isFocused ? 30 : 10 + index,
              }}
              aria-pressed={isPinned}
            >
              <div className="polaroid-photo-frame">
                <img
                  src={frame.src}
                  alt={frame.caption}
                  style={{ objectPosition: frame.objectPosition ?? '50% 25%' }}
                />
              </div>
              <div className="polaroid-caption-row">
                <span className="polaroid-caption-text">{frame.caption}</span>
                <span className="mono polaroid-caption-tag">{frame.tag}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
