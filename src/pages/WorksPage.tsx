import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github, Search } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { FlipCard } from '../components/ui/FlipCard';

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'UTeM FYP & Coursework',
  'Hackathon',
  'AI & MCP',
  'Trading Systems',
  'Community / Freelance',
  'Diploma & Hardware',
];

export function WorksPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectItem['category']>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return PROJECTS.filter((proj) => {
      const catMatch = selectedCategory === 'All' || proj.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        proj.title.toLowerCase().includes(q) ||
        proj.summary.toLowerCase().includes(q) ||
        proj.techStack.some((t) => t.toLowerCase().includes(q)) ||
        proj.badge.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div>
      <section>
        <div className="index-label">Works &amp; Projects · Tap Flip for Specs</div>
        <h1 className="page-title">
          Software, Web, AI &amp;{' '}
          <span style={{ fontStyle: 'italic', color: 'var(--accent-primary)' }}>Engineering Works</span>
        </h1>
        <p className="lead-copy">
          Filter by category, open any full interactive Case Study (Before/After + Walkthrough), or
          flip a card to inspect architecture specs.
        </p>

        <div
          style={{
            marginTop: '1.75rem',
            padding: '1.25rem 0',
            borderTop: '1px solid var(--border-subtle)',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }} role="tablist" aria-label="Filter works by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`btn-pill ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.4rem 0.92rem', minBlockSize: '36px', fontSize: '0.8rem' }}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
              <Search
                size={16}
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by tech or project (e.g. Rust, MQL5, MCP, React, Java)..."
                className="form-input"
                style={{ paddingLeft: '2.4rem' }}
                aria-label="Filter projects by technology or keyword"
              />
            </div>
            <span className="mono num-tabular" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {filtered.length} / {PROJECTS.length} works
            </span>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '2.25rem' }} className="grid-2">
        {filtered.map((proj, idx) => (
          <FlipCard
            key={proj.slug}
            className="works-build-card"
            minHeight="440px"
            label={proj.title}
            frontTop={
              <div className="works-card-top">
                <span className="mono" style={{ fontSize: '0.71rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  PROJ // {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {proj.category} · {proj.year}
                </span>
              </div>
            }
            frontAction={
              <Link
                to={`/works/${proj.slug}`}
                className="btn-pill btn-primary btn-offset-cta"
                style={{ padding: '0.34rem 0.85rem', minBlockSize: '34px', fontSize: '0.76rem' }}
              >
                Case Study <ArrowRight size={13} />
              </Link>
            }
            front={
              <>
                {proj.screenshotUrl ? (
                  <img
                    src={proj.screenshotUrl}
                    alt={`${proj.title} live preview`}
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 9',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 9',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-subtle)',
                      background: 'var(--bg-elevated)',
                      padding: '1.35rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        {proj.category} · SYSTEM BLUEPRINT
                      </span>
                      <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        {proj.year}
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1rem' }}>
                      {proj.metrics.map((m) => (
                        <div key={m.label} style={{ borderLeft: '2px solid var(--border-strong)', paddingLeft: '0.7rem' }}>
                          <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>{m.label}</div>
                          <div className="num-tabular" style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: '0.15rem' }}>{m.value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      {proj.techStack.slice(0, 4).join('  ·  ')}
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span className="meta-kicker">{proj.badge}</span>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {proj.year}
                  </span>
                </div>

                <div>
                  <h2 style={{ fontSize: '1.22rem', fontWeight: 700 }}>{proj.title}</h2>
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {proj.subtitle}
                  </p>
                </div>
              </>
            }
            back={
              <>
                <div className="index-label">{proj.role}</div>
                <h2 style={{ fontSize: '1.22rem', fontWeight: 700 }}>{proj.title}</h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {proj.summary}
                </p>
                <div>
                  <strong style={{ fontSize: '0.82rem' }}>Architecture Highlight:</strong>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    {proj.solution}
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem' }}>
                  {proj.techStack.map((t) => (
                    <span key={t} className="spec-token">
                      {t}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Link
                    to={`/works/${proj.slug}`}
                    className="btn-pill btn-primary"
                    style={{ padding: '0.4rem 0.92rem', minBlockSize: '36px', fontSize: '0.8rem' }}
                  >
                    Case Study <ArrowRight size={14} />
                  </Link>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill btn-secondary"
                      style={{ padding: '0.4rem 0.9rem', minBlockSize: '36px', fontSize: '0.8rem' }}
                    >
                      Live App <ArrowUpRight size={14} />
                    </a>
                  )}
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-circle btn-circle-sm btn-icon"
                      aria-label={`GitHub repository for ${proj.title}`}
                      title="GitHub Repository"
                    >
                      <Github size={15} />
                    </a>
                  )}
                </div>
              </>
            }
          />
        ))}
      </section>
    </div>
  );
}
