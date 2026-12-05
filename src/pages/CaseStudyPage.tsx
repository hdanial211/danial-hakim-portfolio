import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { BeforeAfterSlider } from '../components/multimedia/BeforeAfterSlider';
import { PrototypeWalkthroughPlayer } from '../components/multimedia/PrototypeWalkthroughPlayer';
import { CustomSelect } from '../components/ui/CustomSelect';
import { Magnetic } from '../components/ui/Magnetic';

type AnalysisTab = 'overview' | 'hci' | 'stack';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AnalysisTab>('overview');

  const currentIdx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.slug === (slug || 'wedrive'))
  );
  const project = PROJECTS[currentIdx] ?? PROJECTS[0];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div>
      {/* Clean Breadcrumb & Compact Switcher */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            <Link to="/works" className="btn-pill btn-secondary" style={{ padding: '0.35rem 0.85rem', minBlockSize: '34px', fontSize: '0.78rem' }}>
              <ArrowLeft size={14} /> Works
            </Link>
            <span>/</span>
            <span className="mono">{project.slug}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span id="case-study-label" className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Switch Project
            </span>
            <CustomSelect
              id="case-study-select"
              labelId="case-study-label"
              variant="pill"
              value={project.slug}
              onChange={(slugValue) => navigate(`/works/${slugValue}`)}
              options={PROJECTS.map((p) => ({
                value: p.slug,
                label: p.title.split(' — ')[0],
                meta: p.badge,
              }))}
            />
          </div>
        </div>

        <div className="index-label">Works · Interactive Case Study</div>
        <h1 className="page-title">{project.title}</h1>
        <p className="lead-copy">{project.subtitle}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.15rem', marginTop: '1.15rem' }}>
          <span className="meta-kicker">{project.badge}</span>
          <span className="meta-kicker meta-kicker-muted">{project.role}</span>
          {project.liveUrl && (
            <Magnetic>
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-pill btn-primary btn-offset-cta" style={{ padding: '0.38rem 0.92rem', minBlockSize: '36px', fontSize: '0.8rem' }}>
                Launch Live Website <ArrowUpRight size={14} />
              </a>
            </Magnetic>
          )}
          {project.repoUrl && (
            <Magnetic>
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-pill btn-secondary" style={{ padding: '0.38rem 0.92rem', minBlockSize: '36px', fontSize: '0.8rem' }}>
                <Github size={14} /> Source Code
              </a>
            </Magnetic>
          )}
        </div>
      </section>

      {/* Metric Strip */}
      <section
        className="grid-3"
        style={{
          marginTop: '2rem',
          padding: '1.25rem 0',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {project.metrics.map((m) => (
          <div key={m.label}>
            <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {m.label.toUpperCase()}
            </div>
            <div className="num-tabular" style={{ fontSize: '1.45rem', fontWeight: 700, marginTop: '0.25rem', color: 'var(--accent-primary)' }}>
              {m.value}
            </div>
          </div>
        ))}
      </section>

      {/* Interactive Before/After Slider */}
      {project.screenshotUrl && (
        <section className="rule-section">
          <div style={{ marginBottom: '1rem' }}>
            <div className="index-label">Direct Manipulation Comparison</div>
            <h2 className="section-title">Wireframe Blueprint vs. Live UI</h2>
          </div>
          <BeforeAfterSlider project={project} />
        </section>
      )}

      {/* Interactive Storyboard Player */}
      <section className="rule-section">
        <PrototypeWalkthroughPlayer project={project} />
      </section>

      {/* Verified Photos & Certificates Gallery (when present) */}
      {project.galleryPhotos && project.galleryPhotos.length > 0 && (
        <section className="rule-section">
          <div style={{ marginBottom: '1rem' }}>
            <div className="index-label">Verified Recognition &amp; Certificates</div>
            <h2 className="section-title">Competition Proof</h2>
          </div>
          <div className="grid-2" style={{ gap: '1.5rem' }}>
            {project.galleryPhotos.map((item) => (
              <figure
                key={item.src}
                className="editorial-panel"
                style={{ margin: 0, padding: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  style={{
                    width: '100%',
                    height: '440px',
                    objectFit: 'contain',
                    objectPosition: 'center',
                    background: '#0b0d12',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                  }}
                />
                <figcaption className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Progressive Disclosure Tabs for Technical & HCI Breakdown */}
      <section className="rule-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }} role="tablist" aria-label="Case study analysis tabs">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              className={`btn-pill ${activeTab === 'overview' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.42rem 0.95rem', minBlockSize: '36px', fontSize: '0.82rem' }}
              onClick={() => setActiveTab('overview')}
            >
              Problem &amp; Solution
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'hci'}
              className={`btn-pill ${activeTab === 'hci' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.42rem 0.95rem', minBlockSize: '36px', fontSize: '0.82rem' }}
              onClick={() => setActiveTab('hci')}
            >
              Applied HCI Decisions
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'stack'}
              className={`btn-pill ${activeTab === 'stack' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.42rem 0.95rem', minBlockSize: '36px', fontSize: '0.82rem' }}
              onClick={() => setActiveTab('stack')}
            >
              Tech Stack
            </button>
          </div>

          <Link to={`/works/${nextProject.slug}`} className="btn-pill btn-secondary">
            Next: {nextProject.title.split(' — ')[0]} <ArrowRight size={15} />
          </Link>
        </div>

        <div key={`${project.slug}-${activeTab}`} className="editorial-panel panel-reveal" style={{ padding: '1.75rem' }}>
          {activeTab === 'overview' && (
            <div className="grid-2" style={{ gap: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.45rem' }}>Problem Context</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{project.problem}</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.45rem' }}>Implemented Solution</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{project.solution}</p>
              </div>
            </div>
          )}

          {activeTab === 'hci' && (
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {project.hciDecisions.map((decision) => (
                <li
                  key={decision}
                  style={{
                    display: 'flex',
                    gap: '0.65rem',
                    alignItems: 'flex-start',
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <CheckCircle2 size={18} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'stack' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              {project.techStack.map((t) => (
                <span key={t} className="spec-token" style={{ fontSize: '0.84rem', padding: '0.42rem 0.9rem' }}>
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
