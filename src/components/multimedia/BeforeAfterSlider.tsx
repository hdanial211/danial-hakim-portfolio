import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ProjectItem } from '../../data/portfolioData';

interface BeforeAfterSliderProps {
  project: ProjectItem;
}

export function BeforeAfterSlider({ project }: BeforeAfterSliderProps) {
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);

  if (!project.screenshotUrl) return null;

  const updateFromClientX = (clientX: number, rect: DOMRect) => {
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.min(92, Math.max(8, Number(pct.toFixed(1)))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX, e.currentTarget.getBoundingClientRect());
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX, e.currentTarget.getBoundingClientRect());
  };

  const primaryTitle = project.title.split(' — ')[0].toUpperCase();
  const frameNav = project.walkthroughFrames
    .slice(0, 3)
    .map((f) => f.step.replace(/^\d+\s*\/\s*/, '').toUpperCase())
    .join(' · ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div
        className={`ba-container ${dragging ? 'is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        role="slider"
        aria-label={`Before and after wireframe comparison slider for ${project.title}`}
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={Math.round(splitPct)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(8, p - 4));
          if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(92, p + 4));
        }}
      >
        {/* High-Fidelity Final UI Layer (Full bleed edge-to-edge matching card container) */}
        <div className="ba-layer" style={{ background: 'var(--bg-surface)' }}>
          <img
            src={project.screenshotUrl}
            alt={`${project.title} high-fidelity live interface`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
          />
          <span
            className="spec-overlay-label"
            style={{ position: 'absolute', bottom: '12px', right: '14px' }}
          >
            After: {project.title.split(' — ')[0]} Live UI
          </span>
        </div>

        {/* Low-Fidelity Wireframe Blueprint Layer synced to custom Stitch blueprint */}
        <div
          className="ba-layer ba-layer-before"
          style={{
            clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
            background: '#0f172a',
            ...(project.wireframeUrl
              ? { padding: 0 }
              : {
                  backgroundImage:
                    'linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem',
                }),
          }}
        >
          {project.wireframeUrl ? (
            <>
              <img
                src={project.wireframeUrl}
                alt={`${project.title} Stitch low-fidelity wireframe blueprint`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
              <span
                className="spec-overlay-label"
                style={{ position: 'absolute', bottom: '12px', left: '14px' }}
              >
                Before: {primaryTitle} Wireframe Blueprint ({Math.round(splitPct)}%)
              </span>
            </>
          ) : (
            <>
              <span className="spec-overlay-label" style={{ alignSelf: 'flex-start' }}>
                Before: {primaryTitle} IA Wireframe ({Math.round(splitPct)}%)
              </span>

              <div
                style={{
                  height: '38px',
                  border: '2px dashed rgba(148,163,184,0.45)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 1rem',
                  color: '#94a3b8',
                  fontSize: '0.75rem',
                  gap: '0.5rem',
                  overflow: 'hidden',
                }}
                className="mono"
              >
                <span>[{primaryTitle}]</span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  [FLOW: {frameNav || project.category.toUpperCase()}]
                </span>
                <span>[{project.year}]</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1rem', flex: 1 }}>
                <div
                  style={{
                    border: '2px dashed rgba(148,163,184,0.45)',
                    borderRadius: '14px',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.7rem', color: '#93c5fd' }}>
                    [{project.badge.toUpperCase()}]
                  </div>
                  <div style={{ width: '85%', height: '24px', background: 'rgba(148,163,184,0.4)', borderRadius: '6px' }} />
                  <div style={{ width: '70%', height: '12px', background: 'rgba(148,163,184,0.25)', borderRadius: '4px' }} />
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.45rem' }}>
                    <div style={{ width: '112px', height: '30px', border: '2px solid rgba(99,102,241,0.7)', borderRadius: '8px' }} />
                    <div style={{ width: '112px', height: '30px', border: '2px dashed rgba(148,163,184,0.5)', borderRadius: '8px' }} />
                  </div>
                  <div className="mono" style={{ marginTop: 'auto', fontSize: '0.7rem', color: '#cbd5e1' }}>
                    {project.metrics.map((m) => `[${m.label.toUpperCase()}: ${m.value}]`).join(' · ')}
                  </div>
                </div>

                <div
                  style={{
                    border: '2px dashed rgba(20,184,166,0.55)',
                    borderRadius: '14px',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    color: '#94a3b8',
                  }}
                  className="mono"
                >
                  <span style={{ fontSize: '0.7rem', color: '#5eead4' }}>
                    [{project.category.toUpperCase()}]
                  </span>
                  <div
                    style={{
                      flex: 1,
                      margin: '0.65rem 0',
                      border: '1px dashed rgba(148,163,184,0.35)',
                      borderRadius: '8px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.5rem',
                      textAlign: 'center',
                      gap: '0.35rem',
                      fontSize: '0.72rem',
                    }}
                  >
                    <span>{project.walkthroughFrames[0]?.title || primaryTitle}</span>
                    <span style={{ fontSize: '0.66rem', color: '#64748b' }}>
                      {project.techStack.slice(0, 3).join(' · ')}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.68rem' }}>[{project.role.toUpperCase()}]</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="ba-divider" style={{ left: `${splitPct}%` }} />
        <div className="ba-handle btn-circle" style={{ left: `${splitPct}%` }} aria-hidden="true">
          <MoveHorizontal size={18} />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          <strong>Direct Manipulation Demo:</strong> Drag the handle (or use Left/Right arrow keys) to compare {project.title.split(' — ')[0]} wireframe architecture against its live UI.
        </span>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <button type="button" className="btn-pill btn-secondary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.76rem' }} onClick={() => setSplitPct(85)}>
            Wireframe Focus
          </button>
          <button type="button" className="btn-pill btn-secondary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.76rem' }} onClick={() => setSplitPct(50)}>
            50 / 50 Split
          </button>
          <button type="button" className="btn-pill btn-secondary" style={{ padding: '0.35rem 0.8rem', fontSize: '0.76rem' }} onClick={() => setSplitPct(15)}>
            Final UI Focus
          </button>
        </div>
      </div>
    </div>
  );
}
