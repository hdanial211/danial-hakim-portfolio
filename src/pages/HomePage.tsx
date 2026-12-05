import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Copy,
  Github,
  Grid,
  Linkedin,
  Mail,
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { Developer3DStage } from '../components/hero/Developer3DStage';
import { TypewriterRole } from '../components/hero/TypewriterRole';
import { FlipCard } from '../components/ui/FlipCard';
import { useToast } from '../context/ToastContext';
import { handleSpotlightMove } from '../utils/spotlight';

const PROOF_METRICS = [
  {
    index: '01',
    spec: 'FYP ACCOLADE',
    title: 'Best UI/UX & AI',
    detail: 'WeDRIVE — AI Car Rental',
    tone: 'blue',
  },
  {
    index: '02',
    spec: 'HACKATHON',
    title: '#2 Winner',
    detail: 'MBXplore Melaka Navigator',
    tone: 'amber',
  },
  {
    index: '03',
    spec: 'ENGINEERING SPAN',
    title: '3 Disciplines',
    detail: 'Civil → Electrical → Software',
    tone: 'teal',
  },
  {
    index: '04',
    spec: 'AI & SOFTWARE',
    title: 'Full-Stack & MCP',
    detail: 'Next.js, Java, Python & Rust',
    tone: 'ink',
  },
] as const;

const BUILD_TONES = ['blue', 'amber', 'teal'] as const;

const MARQUEE_STACK = [
  'TypeScript',
  'React 18',
  'Next.js',
  'Java HTTP',
  'Python FastAPI',
  'OR-Tools',
  'Rust CLI',
  'MCP Servers',
  'MQL4 / MQL5',
  'Playwright QA',
  'MySQL / PostgreSQL',
  'AutoCAD',
];

const DEV_CONFIG_SNIPPET = `export const danial: SoftwareEngineer = {
  name: "Muhammad Danial Hakim",
  university: "UTeM · Year 3 CS (FTMK)",
  focus: [
    "Full-Stack Web",
    "UI/UX Systems",
    "AI & MCP Tooling",
  ],
  background: [
    "UTeM Diploma Electrical (VTech)",
    "SM Teknik Melaka (Civil)",
  ],
  accolades: {
    fyp: "Best UI/UX & AI (WeDRIVE)",
    hackathon: "#2 MBXplore Melaka",
  },
  contact: "hdanial211@gmail.com",
};`;

export function HomePage() {
  const { showToast } = useToast();
  const [blueprintGrid, setBlueprintGrid] = useState(true);
  const [stageMode, setStageMode] = useState<'portrait' | 'code'>('portrait');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const featured = [PROJECTS[0], PROJECTS[1], PROJECTS[2]];

  const handleCopyCommand = () => {
    const cmdText = 'git clone https://github.com/hdanial211/danial-hakim-portfolio.git';
    navigator.clipboard?.writeText(cmdText);
    setCopiedCmd(true);
    showToast('Copied GitHub clone command');
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <div>
      {/* Architectural Developer Introduction Hero */}
      <section className={`home-blueprint-hero ${blueprintGrid ? 'is-grid' : ''}`}>
        <div className="home-watermark" aria-hidden="true">
          01
        </div>

        <div className="home-hero-topbar">
          <div className="meta-kicker">
            {PROFILE.availability} · Year 3 UTeM (FTMK)
          </div>

          <button
            type="button"
            className="btn-pill btn-secondary"
            style={{ padding: '0.34rem 0.85rem', minBlockSize: '34px', fontSize: '0.76rem' }}
            aria-pressed={blueprintGrid}
            onClick={() => setBlueprintGrid((prev) => !prev)}
          >
            <Grid size={13} /> {blueprintGrid ? 'Blueprint Grid: On' : 'Blueprint Grid: Off'}
          </button>
        </div>

        <div className="hero-grid" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-intro-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <h1 className="page-title">
              Muhammad Danial{' '}
              <span className="dev-shimmer-text">
                Hakim Bin Mohd Saofi
              </span>
            </h1>

            <TypewriterRole />

            <p className="lead-copy" style={{ marginTop: 0 }}>
              {PROFILE.headline}
            </p>

            {/* Interactive Developer Quick Command Pill */}
            <div className="dev-cmd-bar">
              <div className="dev-cmd-code">
                <Terminal size={13} color="#60a5fa" style={{ flexShrink: 0 }} />
                <span>$ git clone https://github.com/hdanial211/danial-hakim-portfolio.git</span>
              </div>
              <button
                type="button"
                className="btn-circle dev-cmd-copy-btn"
                onClick={handleCopyCommand}
                aria-label="Copy GitHub clone command"
                title="Copy command"
              >
                {copiedCmd ? <Check size={13} color="#4ade80" /> : <Copy size={13} />}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', paddingTop: '0.2rem' }}>
              <Link to="/works" className="btn-pill btn-primary btn-offset-cta">
                Explore Works <ArrowRight size={15} />
              </Link>
              <Link to="/about" className="btn-pill btn-secondary btn-offset-secondary">
                Qualities &amp; Stack
              </Link>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap', paddingTop: '0.15rem' }}>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn-circle btn-circle-md btn-icon"
                aria-label="Danial Hakim GitHub"
                title="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-circle btn-circle-md btn-icon"
                aria-label="Danial Hakim LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-circle btn-circle-md btn-icon"
                aria-label="Email Danial Hakim"
                title={PROFILE.email}
              >
                <Mail size={17} />
              </a>
              <a
                href={PROFILE.links.jobstreet}
                target="_blank"
                rel="noreferrer"
                className="btn-circle btn-circle-md btn-icon"
                aria-label="Danial Hakim JobStreet"
                title="JobStreet"
              >
                <BriefcaseBusiness size={17} />
              </a>
            </div>
          </div>

          <div className="home-hero-stage-wrap">
            <div className="dev-segmented" role="tablist" aria-label="Hero showcase view">
              <button
                type="button"
                role="tab"
                aria-selected={stageMode === 'portrait'}
                className={`btn-pill dev-segmented-btn ${stageMode === 'portrait' ? 'is-active' : ''}`}
                onClick={() => setStageMode('portrait')}
              >
                Spatial 3D
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={stageMode === 'code'}
                className={`btn-pill dev-segmented-btn ${stageMode === 'code' ? 'is-active' : ''}`}
                onClick={() => setStageMode('code')}
              >
                <Code2 size={12} /> danial.ts
              </button>
            </div>

            <div className="home-stage-frame">
              {stageMode === 'portrait' ? (
                <Developer3DStage />
              ) : (
                <div className="dev-code-stage-card panel-reveal">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.65rem' }}>
                    <span className="mono" style={{ fontSize: '0.72rem', color: '#93c5fd', fontWeight: 600 }}>
                      src/danial.profile.ts
                    </span>
                    <button
                      type="button"
                      className="btn-circle dev-cmd-copy-btn"
                      onClick={() => {
                        navigator.clipboard?.writeText(DEV_CONFIG_SNIPPET);
                        showToast('Copied developer profile TypeScript object');
                      }}
                      aria-label="Copy TypeScript developer intro snippet"
                      title="Copy snippet"
                    >
                      <Copy size={13} />
                    </button>
                  </div>

                  <pre className="dev-code-pre">{DEV_CONFIG_SNIPPET}</pre>

                  <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#94a3b8', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.6rem' }}>
                    <span>UTeM · FTMK</span>
                    <span style={{ color: '#4ade80' }}>TYPECHECK OK</span>
                  </div>
                </div>
              )}
            </div>
            <div className="home-stage-meta">
              <span>SPATIAL STUDIO</span>
              <span>/</span>
              <span>CIVIL · ELECTRICAL · SOFTWARE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cursor-Spotlight Telemetry Proof Deck + Interactive Stack Marquee */}
      <section className="rule-section">
        <div className="home-proof-grid">
          {PROOF_METRICS.map((item) => (
            <article
              key={item.index}
              className="home-proof-card dev-spotlight"
              data-tone={item.tone}
              onPointerMove={handleSpotlightMove}
            >
              <header className="home-proof-header">
                <span className="home-proof-spec">{item.spec}</span>
                <span className="avatar-circle home-proof-index" aria-hidden="true">
                  {item.index}
                </span>
              </header>
              <h2 className="home-proof-value num-tabular">{item.title}</h2>
              <p className="home-proof-desc">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className={`dev-marquee-bar ${marqueePaused ? 'is-paused' : ''}`}>
          <span className="meta-kicker" style={{ flexShrink: 0 }}>
            Stack
          </span>
          <div className="dev-marquee-viewport" aria-label="Verified engineering technologies">
            <div className="dev-marquee-track">
              {MARQUEE_STACK.map((tech) => (
                <span key={tech} className="spec-token">
                  {tech}
                </span>
              ))}
              {MARQUEE_STACK.map((tech) => (
                <span key={`dup-${tech}`} className="spec-token dev-marquee-dup" aria-hidden="true">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="btn-circle btn-circle-sm btn-icon"
            onClick={() => setMarqueePaused((prev) => !prev)}
            aria-label={marqueePaused ? 'Play tech stack stream' : 'Pause tech stack stream'}
            title={marqueePaused ? 'Play stream' : 'Pause stream'}
          >
            {marqueePaused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </section>

      {/* Categorical Selected Works Cards with Direct Case Study Access */}
      <section className="rule-section">
        <div className="section-heading">
          <div>
            <div className="index-label">Selected Works · Case Studies &amp; Specs</div>
            <h2 className="section-title">Featured Builds</h2>
          </div>

          <Link to="/works" className="btn-pill btn-secondary btn-offset-secondary">
            View All {PROJECTS.length} Works <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid-3" style={{ gap: '1.75rem' }}>
          {featured.map((proj, idx) => {
            const tone = BUILD_TONES[idx % BUILD_TONES.length];
            return (
              <FlipCard
                key={proj.slug}
                className="home-build-card"
                minHeight="380px"
                label={proj.title}
                frontTop={
                  <div className="home-build-band" data-tone={tone}>
                    <span className="home-build-band-code">
                      BUILD // 0{idx + 1} · {proj.year}
                    </span>
                    <span className="mono" style={{ fontSize: '0.7rem', fontWeight: 600 }}>
                      {proj.category}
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
                        alt={`${proj.title} preview`}
                        style={{
                          width: '100%',
                          aspectRatio: '16 / 10',
                          objectFit: 'cover',
                          objectPosition: 'top center',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-strong)',
                          display: 'block',
                        }}
                      />
                    ) : (
                      <div className="home-blueprint-well">
                        <span className="mono" style={{ fontSize: '0.72rem', color: '#93c5fd' }}>
                          {proj.category} · SYSTEM ARCHITECTURE
                        </span>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
                          {proj.metrics.map((m) => (
                            <div key={m.label}>
                              <div className="mono" style={{ fontSize: '0.64rem', color: '#a1a1aa' }}>
                                {m.label}
                              </div>
                              <div className="num-tabular" style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
                                {m.value}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mono" style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                          {proj.techStack.slice(0, 3).join(' · ')}
                        </div>
                      </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem' }}>
                      <span className="meta-kicker">{proj.badge}</span>
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {proj.techStack[0]}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.12rem', fontWeight: 700 }}>{proj.title}</h3>
                  </>
                }
                back={
                  <>
                    <div className="index-label">{proj.category}</div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{proj.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.89rem', margin: 0 }}>
                      {proj.summary}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.25rem' }}>
                      {proj.techStack.slice(0, 4).map((t) => (
                        <span key={t} className="spec-token">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '0.5rem' }}>
                      <Link
                        to={`/works/${proj.slug}`}
                        className="btn-pill btn-primary"
                        style={{ padding: '0.38rem 0.9rem', minBlockSize: '36px', fontSize: '0.78rem' }}
                      >
                        Case Study <ArrowRight size={13} />
                      </Link>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-pill btn-secondary"
                          style={{ padding: '0.38rem 0.9rem', minBlockSize: '36px', fontSize: '0.78rem' }}
                        >
                          Live App <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </>
                }
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
