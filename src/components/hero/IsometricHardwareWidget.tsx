import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const KEY_CAPS = [
  { id: 'k1', x: 58, y: 42 },
  { id: 'k2', x: 84, y: 29 },
  { id: 'k3', x: 110, y: 16 },
  { id: 'k4', x: 136, y: 29 },
  { id: 'k5', x: 84, y: 55 },
  { id: 'k6', x: 110, y: 42 },
  { id: 'k7', x: 136, y: 55 },
  { id: 'k8', x: 162, y: 42 },
  { id: 'k9', x: 110, y: 68 },
  { id: 'k10', x: 136, y: 81 },
];

/**
 * Interactive Isometric Wireframe Module inspired by aayushbharti.in hero showcase.
 */
export function IsometricHardwareWidget() {
  const [activeKey, setActiveKey] = useState<string>('k6');

  return (
    <Link
      to="/works/wedrive"
      className="iso-widget-card"
      aria-label="Inspect Flagship WeDRIVE AI Case Study"
    >
      <div className="iso-widget-header">
        <div>
          <div className="mono iso-widget-kicker">FLAGSHIP BUILD · UTEM FYP</div>
          <div className="iso-widget-title">WeDRIVE AI</div>
        </div>
        <span className="avatar-circle iso-widget-arrow" aria-hidden="true">
          <ArrowUpRight size={14} />
        </span>
      </div>

      <svg
        viewBox="0 0 220 112"
        className="iso-widget-svg"
        aria-hidden="true"
      >
        {/* Isometric Base Chassis */}
        <polygon
          points="18,62 110,12 202,58 110,106"
          className="iso-chassis-top"
        />
        <polygon
          points="18,62 110,106 110,111 18,67"
          className="iso-chassis-side"
        />
        <polygon
          points="202,58 110,106 110,111 202,63"
          className="iso-chassis-side"
        />

        {/* Interactive Isometric Keycaps */}
        {KEY_CAPS.map((key) => {
          const active = activeKey === key.id;
          return (
            <g
              key={key.id}
              transform={`translate(${key.x}, ${key.y + (active ? 2.2 : 0)})`}
              onMouseEnter={() => setActiveKey(key.id)}
              className={`iso-key ${active ? 'is-active' : ''}`}
            >
              <polygon points="0,-9 16,-1 0,7 -16,-1" className="iso-key-top" />
              <polygon points="-16,-1 0,7 0,12 -16,4" className="iso-key-wall" />
              <polygon points="16,-1 0,7 0,12 16,4" className="iso-key-wall" />
            </g>
          );
        })}

        {/* Glowing Signal Node Connector */}
        <line x1="110" y1="2" x2="110" y2="34" className="iso-wire-line" />
        <circle cx="110" cy="34" r="3.4" className="iso-wire-dot" />
      </svg>
    </Link>
  );
}
