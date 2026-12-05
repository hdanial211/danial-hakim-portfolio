import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Figma,
  Github,
  Layers,
  Terminal,
} from 'lucide-react';
import { useHciSettings } from '../../context/HciSettingsContext';
import { handleSpotlightMove } from '../../utils/spotlight';

type StackFilter = 'all' | 'frontend' | 'backend' | 'ai' | 'hardware';
type RegionKey = 'myt' | 'uk' | 'us';

interface StackItem {
  name: string;
  group: Exclude<StackFilter, 'all'>;
  color: string;
}

const STACK_ITEMS: StackItem[] = [
  { name: 'React 18', group: 'frontend', color: '#38bdf8' },
  { name: 'Next.js', group: 'frontend', color: '#e4e4e7' },
  { name: 'TypeScript', group: 'frontend', color: '#60a5fa' },
  { name: 'Framer Motion', group: 'frontend', color: '#a855f7' },
  { name: 'HTML5 / CSS3', group: 'frontend', color: '#fb923c' },
  { name: 'Figma UI', group: 'frontend', color: '#f472b6' },
  { name: 'Python FastAPI', group: 'backend', color: '#4ade80' },
  { name: 'Java HTTP', group: 'backend', color: '#f59e0b' },
  { name: 'MySQL', group: 'backend', color: '#38bdf8' },
  { name: 'PostgreSQL', group: 'backend', color: '#60a5fa' },
  { name: 'Rust CLI', group: 'backend', color: '#fb7185' },
  { name: 'Node.js', group: 'backend', color: '#22c55e' },
  { name: 'MCP Servers', group: 'ai', color: '#818cf8' },
  { name: 'OR-Tools CP-SAT', group: 'ai', color: '#2dd4bf' },
  { name: 'RSI / Signals AI', group: 'ai', color: '#fbbf24' },
  { name: 'Prompt Systems', group: 'ai', color: '#c084fc' },
  { name: 'Playwright QA', group: 'hardware', color: '#4ade80' },
  { name: 'MQL4 / MQL5', group: 'hardware', color: '#38bdf8' },
  { name: 'Arduino & C++', group: 'hardware', color: '#2dd4bf' },
  { name: 'AutoCAD / SketchUp', group: 'hardware', color: '#f87171' },
];

const STACK_FILTERS: Array<{ id: StackFilter; label: string }> = [
  { id: 'all', label: 'ALL' },
  { id: 'frontend', label: 'FRONTEND' },
  { id: 'backend', label: 'BACKEND' },
  { id: 'ai', label: 'AI & MCP' },
  { id: 'hardware', label: 'QA & CAD' },
];

const REGIONS: Record<
  RegionKey,
  {
    code: string;
    city: string;
    tz: string;
    targetX: number;
    targetY: number;
    arcPath: string;
    overlapNote: string;
  }
> = {
  myt: {
    code: 'MYT',
    city: 'MELAKA',
    tz: 'Asia/Kuala_Lumpur',
    targetX: 256,
    targetY: 94,
    arcPath: 'M 256 94 Q 256 76 256 94',
    overlapNote: 'UTeM FTMK · UTC+8 Base',
  },
  uk: {
    code: 'UK',
    city: 'LONDON',
    tz: 'Europe/London',
    targetX: 146,
    targetY: 46,
    arcPath: 'M 256 94 Q 200 28 146 46',
    overlapNote: 'Afternoon MYT ↔ Morning UK',
  },
  us: {
    code: 'US',
    city: 'SAN FRANCISCO',
    tz: 'America/Los_Angeles',
    targetX: 46,
    targetY: 56,
    arcPath: 'M 256 94 Q 148 16 46 56',
    overlapNote: 'Async-first Global Overlap',
  },
};

const DOCK_APPS = [
  {
    id: 'code',
    name: 'VS Code / TS',
    detail: 'Primary IDE · Strict TypeScript',
    bg: '#1d4ed8',
    icon: Code2,
  },
  {
    id: 'figma',
    name: 'Figma UI/UX',
    detail: 'Wireframes & Spatial Systems',
    bg: '#be185d',
    icon: Figma,
  },
  {
    id: 'react',
    name: 'React + Motion',
    detail: 'Spring Physics UI Runtime',
    bg: '#0284c7',
    icon: Layers,
  },
  {
    id: 'ai',
    name: 'AI & MCP',
    detail: 'Custom Tool Servers & OR-Tools',
    bg: '#7c3aed',
    icon: Bot,
  },
  {
    id: 'rust',
    name: 'Rust / Hardware',
    detail: 'Low-Latency CLI & Embedded C++',
    bg: '#b45309',
    icon: Cpu,
  },
  {
    id: 'terminal',
    name: 'Terminal QA',
    detail: 'Playwright Verification & Git',
    bg: '#0f766e',
    icon: Terminal,
  },
  {
    id: 'github',
    name: 'GitHub CI',
    detail: 'hdanial211 -> Auto Vercel',
    bg: '#27272a',
    icon: Github,
  },
];

// Stylized dot-matrix continent coordinates cleanly tuned inside a 320x136 viewBox
const MAP_DOTS: Array<[number, number]> = [
  // North America
  [36, 40], [44, 40], [52, 42], [60, 42], [68, 44], [76, 46],
  [38, 48], [46, 48], [54, 50], [62, 50], [70, 52],
  [44, 56], [52, 56], [60, 58], [50, 64], [58, 66],
  // South America
  [76, 82], [84, 82], [82, 90], [90, 90], [96, 92], [84, 98], [92, 98], [86, 106], [84, 114],
  // Europe
  [142, 40], [150, 38], [158, 38], [166, 40], [174, 40],
  [146, 46], [154, 46], [162, 46], [170, 46],
  [148, 54], [156, 54], [164, 54],
  // Africa
  [144, 68], [152, 68], [160, 68], [168, 70],
  [142, 76], [150, 76], [158, 76], [166, 78], [174, 78],
  [152, 84], [160, 84], [168, 86], [160, 94], [166, 94], [162, 102],
  // Asia + SEA
  [184, 42], [192, 42], [200, 44], [208, 44], [216, 44], [224, 46], [232, 46], [240, 46],
  [192, 52], [200, 52], [208, 52], [216, 54], [224, 54], [232, 54], [240, 56], [248, 56],
  [208, 62], [216, 62], [224, 62], [232, 62], [240, 64], [248, 64],
  [226, 72], [234, 72], [242, 74], [250, 76],
  // Malay Peninsula + Archipelago
  [248, 86], [256, 94], [264, 92], [272, 96], [256, 102],
  // Australia
  [264, 108], [272, 108], [280, 108], [266, 116], [274, 116], [282, 116],
];

const CONVEYOR_PACKS = [
  { id: 'ts', label: '<TS>', xOffset: 0 },
  { id: 'aaa', label: 'AAA', xOffset: 1 },
  { id: 'mcp', label: 'MCP', xOffset: 2 },
  { id: 'qa', label: 'QA', xOffset: 3 },
];

function formatRegionClock(tz: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '8:00 PM';
  }
}

export function EngineeringBentoGrid() {
  const { reducedMotion } = useHciSettings();
  const [stackFilter, setStackFilter] = useState<StackFilter>('all');
  const [activeRegion, setActiveRegion] = useState<RegionKey>('uk');
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null);
  const [nowClock, setNowClock] = useState(() => formatRegionClock(REGIONS.uk.tz));

  useEffect(() => {
    setNowClock(formatRegionClock(REGIONS[activeRegion].tz));
    const timer = window.setInterval(() => {
      setNowClock(formatRegionClock(REGIONS[activeRegion].tz));
    }, 30000);
    return () => window.clearInterval(timer);
  }, [activeRegion]);

  const filteredStack =
    stackFilter === 'all'
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.group === stackFilter);

  const rowA = STACK_ITEMS.slice(0, 7);
  const rowB = STACK_ITEMS.slice(7, 14);
  const rowC = STACK_ITEMS.slice(14);
  const region = REGIONS[activeRegion];

  return (
    <section className="rule-section">
      <div className="bento-deck">
        {/* Top Row: 2 Wide Interactive Feature Cards */}
        <div className="bento-row-top">
          {/* Card 01: Isometric Discipline & Velocity Spec Sheet */}
          <motion.article
            className="bento-card dev-spotlight"
            onPointerMove={handleSpotlightMove}
            initial={reducedMotion ? false : { y: 14, scale: 0.985 }}
            whileInView={{ y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-card-head">
              <div className="bento-kicker">HOW I WORK · 3 DISCIPLINES</div>
              <h2 className="bento-title">
                From Civil &amp; Electrical rigor to fast, tactile full-stack software
              </h2>
            </div>

            <div className="bento-visual bento-iso-sheet-wrap" aria-hidden="true">
              <svg viewBox="0 0 340 165" className="bento-iso-svg">
                {/* Isometric Curved Spec Plane */}
                <path
                  d="M 48 118 L 165 56 C 188 45, 220 34, 265 44 L 315 58 L 198 134 C 150 116, 108 134, 48 118 Z"
                  className="bento-sheet-surface"
                />
                <line x1="78" y1="112" x2="184" y2="54" className="bento-sheet-grid" />
                <line x1="126" y1="120" x2="232" y2="54" className="bento-sheet-grid" />

                {/* 3 Extruded Isometric Growth Columns */}
                {[
                  { x: 108, y: 92, h: 24, label: 'CIVIL' },
                  { x: 146, y: 80, h: 42, label: 'ELEC' },
                  { x: 184, y: 66, h: 64, label: 'CS / AI' },
                ].map((bar, i) => (
                  <motion.g
                    key={bar.label}
                    initial={reducedMotion ? false : { y: 6 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i, duration: 0.35 }}
                  >
                    <polygon
                      points={`${bar.x},${bar.y} ${bar.x + 18},${bar.y - 9} ${bar.x + 18},${bar.y - 9 - bar.h} ${bar.x},${bar.y - bar.h}`}
                      className={i === 2 ? 'bento-bar-accent-right' : 'bento-bar-face'}
                    />
                    <polygon
                      points={`${bar.x - 18},${bar.y - 9} ${bar.x},${bar.y} ${bar.x},${bar.y - bar.h} ${bar.x - 18},${bar.y - 9 - bar.h}`}
                      className={i === 2 ? 'bento-bar-accent-left' : 'bento-bar-shade'}
                    />
                    <polygon
                      points={`${bar.x},${bar.y - bar.h - 18} ${bar.x + 18},${bar.y - bar.h - 9} ${bar.x},${bar.y - bar.h} ${bar.x - 18},${bar.y - bar.h - 9}`}
                      className={i === 2 ? 'bento-bar-accent-top' : 'bento-bar-top'}
                    />
                  </motion.g>
                ))}
              </svg>
            </div>

            <div className="bento-card-foot">
              <span className="mono">BEST UI/UX &amp; AI · #2 HACKATHON</span>
              <span className="mono bento-accent-label">8 SHIPPED SYSTEMS</span>
            </div>
          </motion.article>

          {/* Card 02: Filterable Multi-Row Tech Stack Marquee */}
          <motion.article
            className="bento-card dev-spotlight"
            onPointerMove={handleSpotlightMove}
            initial={reducedMotion ? false : { y: 14, scale: 0.985 }}
            whileInView={{ y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-card-head">
              <div className="bento-kicker">DAILY DRIVERS · FILTERABLE STACK</div>
              <h2 className="bento-title">
                The technologies powering every build in this portfolio
              </h2>
            </div>

            <div className="bento-stack-stage">
              <AnimatePresence mode="popLayout" initial={false}>
                {stackFilter === 'all' ? (
                  <motion.div
                    key="marquee-all"
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="bento-marquee-rows"
                  >
                    {[
                      { list: rowA, reverse: false },
                      { list: rowB, reverse: true },
                      { list: rowC, reverse: false },
                    ].map((row, rIdx) => (
                      <div key={rIdx} className="bento-marquee-line">
                        <div
                          className={`bento-marquee-track ${
                            row.reverse ? 'is-reverse' : ''
                          }`}
                        >
                          {row.list.map((tech) => (
                            <span key={tech.name} className="bento-tech-chip">
                              <span
                                className="bento-tech-swatch"
                                style={{ background: tech.color }}
                                aria-hidden="true"
                              />
                              {tech.name}
                            </span>
                          ))}
                          {row.list.map((tech) => (
                            <span
                              key={`dup-${tech.name}`}
                              className="bento-tech-chip dev-marquee-dup"
                              aria-hidden="true"
                            >
                              <span
                                className="bento-tech-swatch"
                                style={{ background: tech.color }}
                              />
                              {tech.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key={stackFilter}
                    layout
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="bento-filtered-grid"
                  >
                    {filteredStack.map((tech) => (
                      <motion.span
                        key={tech.name}
                        layout
                        className="bento-tech-chip is-highlighted"
                      >
                        <span
                          className="bento-tech-swatch"
                          style={{ background: tech.color }}
                          aria-hidden="true"
                        />
                        {tech.name}
                      </motion.span>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div
              className="bento-card-foot bento-filter-bar"
              role="tablist"
              aria-label="Filter daily tech stack"
            >
              {STACK_FILTERS.map((tab) => {
                const active = stackFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`btn-pill bento-filter-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setStackFilter(tab.id)}
                  >
                    <span className="bento-filter-square" aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.article>
        </div>

        {/* Bottom Row: 3 Deeply Interactive Cards */}
        <div className="bento-row-bottom">
          {/* Card 03: Conveyor Belt CI/CD & HCI Pipeline */}
          <motion.article
            className="bento-card dev-spotlight"
            onPointerMove={handleSpotlightMove}
            initial={reducedMotion ? false : { y: 14, scale: 0.985 }}
            whileInView={{ y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-card-head">
              <div className="bento-kicker">WHAT YOU GET · HCI + QUALITY</div>
              <h3 className="bento-title">
                Typed end to end, WCAG accessible, &amp; QA automated
              </h3>
            </div>

            <div className="bento-conveyor-stage" aria-hidden="true">
              {/* Isometric Belt Track */}
              <div className="bento-conveyor-belt" />
              <div className="bento-scanner-gate">
                <div className="bento-scanner-beam" />
              </div>
              <div className="bento-conveyor-items">
                {CONVEYOR_PACKS.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bento-pack-crate"
                    style={{ animationDelay: `${pkg.xOffset * -2}s` }}
                  >
                    <span className="mono">{pkg.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bento-card-foot">
              <span className="mono">ZERO-OVAL GEOMETRY · 0 BROKEN IMGS</span>
            </div>
          </motion.article>

          {/* Card 04: Interactive Dotted World Map + Live Arc */}
          <motion.article
            className="bento-card dev-spotlight"
            onPointerMove={handleSpotlightMove}
            initial={reducedMotion ? false : { y: 14, scale: 0.985 }}
            whileInView={{ y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.12, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-card-head">
              <div className="bento-kicker">MELAKA, MALAYSIA · REMOTE READY</div>
              <h3 className="bento-title">
                Based in UTeM Melaka, collaborating across global hours
              </h3>
            </div>

            <div className="bento-map-stage">
              <svg
                viewBox="0 0 320 136"
                className="bento-world-svg"
                aria-label={`Animated connection map from Melaka Malaysia to ${region.city}`}
              >
                {MAP_DOTS.map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="1.45"
                    className="bento-map-dot"
                  />
                ))}

                {/* Animated glowing bezier route arc */}
                {activeRegion !== 'myt' && (
                  <motion.path
                    key={activeRegion}
                    d={region.arcPath}
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                    initial={reducedMotion ? false : { pathLength: 0, opacity: 0.2 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                  />
                )}

                {/* Origin Node: Melaka */}
                <circle cx="256" cy="94" r="3.4" className="bento-node-origin" />
                <text x="234" y="106" className="bento-map-label">
                  MELAKA
                </text>

                {/* Destination Node */}
                {activeRegion !== 'myt' && (
                  <g>
                    <circle
                      cx={region.targetX}
                      cy={region.targetY}
                      r="6.5"
                      className="bento-node-pulse"
                    />
                    <circle
                      cx={region.targetX}
                      cy={region.targetY}
                      r="3"
                      className="bento-node-target"
                    />
                    <text
                      x={Math.max(12, region.targetX - 18)}
                      y={region.targetY - 9}
                      className="bento-map-label is-target"
                    >
                      {region.city}
                    </text>
                  </g>
                )}
              </svg>
              <div className="mono bento-map-subnote">{region.overlapNote}</div>
            </div>

            <div className="bento-card-foot" style={{ justifyContent: 'space-between' }}>
              <div
                style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}
                role="tablist"
                aria-label="Target timezone"
              >
                {(Object.keys(REGIONS) as RegionKey[]).map((key) => {
                  const active = activeRegion === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`btn-pill bento-filter-btn ${active ? 'is-active' : ''}`}
                      onClick={() => setActiveRegion(key)}
                    >
                      <span className="bento-filter-square" aria-hidden="true" />
                      {REGIONS[key].code}
                    </button>
                  );
                })}
              </div>
              <span className="mono num-tabular bento-clock-text">
                {region.city} · {nowClock}
              </span>
            </div>
          </motion.article>

          {/* Card 05: Interactive macOS Workstation Dock */}
          <motion.article
            className="bento-card dev-spotlight"
            onPointerMove={handleSpotlightMove}
            initial={reducedMotion ? false : { y: 14, scale: 0.985 }}
            whileInView={{ y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.16, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bento-card-head">
              <div className="bento-kicker" style={{ color: 'var(--accent-primary)' }}>
                WORKSTATION · DAILY TOOLCHAIN
              </div>
              <h3 className="bento-title">
                Everything on my engineering desk &amp; dock
              </h3>
            </div>

            <div className="bento-dock-stage">
              <div className="bento-dock-tray" role="group" aria-label="Interactive workstation dock">
                {DOCK_APPS.map((app, idx) => {
                  const Icon = app.icon;
                  const dist =
                    hoveredDockIdx === null ? 99 : Math.abs(hoveredDockIdx - idx);
                  const scale =
                    reducedMotion || hoveredDockIdx === null
                      ? 1
                      : dist === 0
                        ? 1.28
                        : dist === 1
                          ? 1.12
                          : 1;
                  const yLift =
                    reducedMotion || hoveredDockIdx === null
                      ? 0
                      : dist === 0
                        ? -8
                        : dist === 1
                          ? -3
                          : 0;
                  const isActive = hoveredDockIdx === idx;

                  return (
                    <div key={app.id} className="bento-dock-slot">
                      {isActive && (
                        <div className="bento-dock-tooltip" role="status">
                          {app.name}
                        </div>
                      )}
                      <motion.button
                        type="button"
                        className="bento-dock-app"
                        style={{ background: app.bg }}
                        onMouseEnter={() => setHoveredDockIdx(idx)}
                        onMouseLeave={() => setHoveredDockIdx(null)}
                        onFocus={() => setHoveredDockIdx(idx)}
                        onBlur={() => setHoveredDockIdx(null)}
                        onClick={() =>
                          setHoveredDockIdx((prev) => (prev === idx ? null : idx))
                        }
                        animate={{ scale, y: yLift }}
                        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                        aria-label={`${app.name}: ${app.detail}`}
                      >
                        <Icon size={18} color="#ffffff" />
                      </motion.button>
                      <span
                        className={`bento-dock-indicator ${isActive ? 'is-on' : ''}`}
                        aria-hidden="true"
                      />
                    </div>
                  );
                })}
              </div>
              <div className="mono bento-dock-caption">
                {hoveredDockIdx !== null
                  ? DOCK_APPS[hoveredDockIdx].detail
                  : 'Hover or tap any icon to inspect tool'}
              </div>
            </div>

            <div className="bento-card-foot" style={{ justifyContent: 'space-between' }}>
              <span className="mono">MACBOOK PRO · NODE + PYTHON + RUST</span>
              <Link
                to="/works"
                className="btn-circle btn-circle-sm btn-primary"
                aria-label="View all 8 works and projects"
                title="View Works"
              >
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
