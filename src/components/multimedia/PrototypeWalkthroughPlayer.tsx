import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Layers, Pause, Play } from 'lucide-react';
import { ProjectItem } from '../../data/portfolioData';

interface PrototypeWalkthroughPlayerProps {
  project: ProjectItem;
}

export function PrototypeWalkthroughPlayer({ project }: PrototypeWalkthroughPlayerProps) {
  const frames = project.walkthroughFrames;
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
    setPlaying(false);
  }, [project.slug]);

  useEffect(() => {
    if (!playing || frames.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % frames.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [playing, frames.length]);

  const current = frames[activeIdx] ?? frames[0];
  const metricForStep = project.metrics[activeIdx % project.metrics.length];
  const decisionForStep = project.hciDecisions[activeIdx % project.hciDecisions.length];

  return (
    <div className="editorial-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <div className="index-label">
            <Film size={13} /> Interactive Storyboard Walkthrough
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 400 }}>
            {project.title} — Process &amp; Design Flow
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn-circle btn-circle-sm btn-icon"
            onClick={() => setActiveIdx((prev) => (prev - 1 + frames.length) % frames.length)}
            aria-label="Previous walkthrough frame"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            className="btn-circle btn-circle-md btn-accent"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause interactive walkthrough' : 'Auto-play interactive walkthrough'}
          >
            {playing ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: '2px' }} />}
          </button>

          <button
            type="button"
            className="btn-circle btn-circle-sm btn-icon"
            onClick={() => setActiveIdx((prev) => (prev + 1) % frames.length)}
            aria-label="Next walkthrough frame"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        {frames.map((frame, index) => (
          <button
            key={frame.step}
            type="button"
            className={`btn-pill ${index === activeIdx ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.38rem 0.88rem', minBlockSize: '36px', fontSize: '0.78rem' }}
            onClick={() => {
              setPlaying(false);
              setActiveIdx(index);
            }}
          >
            {frame.step}
          </button>
        ))}
      </div>

      <div
        key={`${project.slug}-${activeIdx}`}
        className="panel-reveal"
        style={{
          padding: '1.35rem',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
          display: 'grid',
          gridTemplateColumns: project.screenshotUrl ? '1.05fr 0.95fr' : '1.05fr 0.95fr',
          gap: '1.35rem',
          alignItems: 'center',
        }}
      >
        <div>
          <span className="meta-kicker" style={{ marginBottom: '0.75rem' }}>
            {current.uiHint}
          </span>
          <h4 style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: '0.45rem' }}>{current.title}</h4>
          <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.94rem' }}>{current.caption}</p>

          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ flex: 1, height: '5px', borderRadius: '2px', background: 'var(--border-subtle)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${((activeIdx + 1) / frames.length) * 100}%`,
                  height: '100%',
                  background: 'var(--accent-primary)',
                  transition: 'width var(--transition-med)',
                }}
              />
            </div>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Step {activeIdx + 1}/{frames.length}
            </span>
          </div>
        </div>

        {/* Synchronized Per-Step Blueprint & Evidence Card */}
        <div
          style={{
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            border: '1px solid var(--border-strong)',
            background: '#0b0d12',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            className="mono"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.5rem 0.75rem',
              fontSize: '0.7rem',
              color: '#93c5fd',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              background: '#11131a',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Layers size={12} /> {current.step}
            </span>
            <span style={{ color: '#cbd5e1' }}>
              {metricForStep ? `${metricForStep.label}: ${metricForStep.value}` : project.badge}
            </span>
          </div>

          {project.screenshotUrl ? (
            <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', background: 'var(--bg-surface)' }}>
              <img
                src={project.screenshotUrl}
                alt={`${project.title} — ${current.title}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
              <div
                className="mono"
                style={{
                  position: 'absolute',
                  left: '10px',
                  right: '10px',
                  bottom: '10px',
                  padding: '0.45rem 0.65rem',
                  borderRadius: '6px',
                  background: 'rgba(11, 13, 18, 0.9)',
                  border: '1px solid rgba(96, 165, 250, 0.45)',
                  color: '#f4f4f5',
                  fontSize: '0.72rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span style={{ color: '#93c5fd', fontWeight: 600 }}>{current.uiHint}</span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {current.title}
                </span>
              </div>
            </div>
          ) : (
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', color: '#e2e8f0' }}>
              <div className="mono" style={{ fontSize: '0.72rem', color: '#60a5fa' }}>
                APPLIED FOCUS // {current.uiHint.toUpperCase()}
              </div>
              <div style={{ fontSize: '0.88rem', lineHeight: 1.5, color: '#cbd5e1' }}>
                {decisionForStep}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', paddingTop: '0.35rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                {project.techStack.slice(0, 4).map((t) => (
                  <span key={t} className="mono" style={{ fontSize: '0.68rem', padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(255,255,255,0.08)', color: '#93c5fd' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
