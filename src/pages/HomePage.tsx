import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Github,
  Grid,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { Developer3DStage } from '../components/hero/Developer3DStage';
import { TypewriterRole } from '../components/hero/TypewriterRole';
import { IsometricHardwareWidget } from '../components/hero/IsometricHardwareWidget';
import { PolaroidFanStack } from '../components/hero/PolaroidFanStack';
import { EngineeringBentoGrid } from '../components/bento/EngineeringBentoGrid';
import { FlipCard } from '../components/ui/FlipCard';
import { Magnetic } from '../components/ui/Magnetic';
import { RotatingWorkBadge } from '../components/ui/RotatingWorkBadge';
import { useHciSettings } from '../context/HciSettingsContext';

const BUILD_TONES = ['blue', 'amber', 'teal'] as const;

const HERO_STATUS_COLUMNS = [
  {
    kicker: 'NOW',
    tone: '#22c55e',
    title: 'Year 3 CS · UTeM',
    detail: 'Software Development (FTMK)',
    to: '/academics',
  },
  {
    kicker: 'ACCOLADE',
    tone: '#f59e0b',
    title: 'Best UI/UX & #2 Hackathon',
    detail: 'WeDRIVE FYP & MBXplore',
    to: '/works/mbxplore',
  },
  {
    kicker: 'STACK',
    tone: '#3b82f6',
    title: 'Next.js · Python · Rust',
    detail: '8 Verified Live & Repo Builds',
    to: '/works',
  },
] as const;

export function HomePage() {
  const { reducedMotion } = useHciSettings();
  const [blueprintGrid, setBlueprintGrid] = useState(true);

  const featured = [PROJECTS[0], PROJECTS[1], PROJECTS[2]];

  return (
    <div>
      {/* Architectural Animated Developer Introduction Hero */}
      <section className={`home-blueprint-hero ${blueprintGrid ? 'is-grid' : ''}`}>
        <div className="home-watermark" aria-hidden="true">
          01
        </div>

        <div className="home-hero-topbar">
          <div className="meta-kicker">
            {PROFILE.availability} · YEAR 3 UTEM (FTMK)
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
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}
          >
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

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '0.15rem' }}>
              <Magnetic>
                <Link to="/works" className="btn-pill btn-primary btn-offset-cta">
                  Explore Works <ArrowRight size={15} />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="/about" className="btn-pill btn-secondary btn-offset-secondary">
                  Qualities &amp; Stack
                </Link>
              </Magnetic>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Magnetic strength={0.32}>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-circle btn-circle-sm btn-icon"
                  aria-label="Danial Hakim GitHub"
                  title="GitHub"
                >
                  <Github size={16} />
                </a>
              </Magnetic>
              <Magnetic strength={0.32}>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-circle btn-circle-sm btn-icon"
                  aria-label="Danial Hakim LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
              </Magnetic>
              <Magnetic strength={0.32}>
                <Link
                  to="/contact"
                  className="btn-circle btn-circle-sm btn-icon"
                  aria-label="Contact Danial Hakim"
                  title="Contact & Email"
                >
                  <Mail size={16} />
                </Link>
              </Magnetic>
              <Magnetic strength={0.32}>
                <a
                  href={PROFILE.links.jobstreet}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-circle btn-circle-sm btn-icon"
                  aria-label="Danial Hakim JobStreet"
                  title="JobStreet"
                >
                  <BriefcaseBusiness size={17} />
                </a>
              </Magnetic>
            </div>

            <IsometricHardwareWidget />
          </motion.div>

          {/* Preserved 3D Spatial Portrait Stage */}
          <motion.div
            className="home-hero-stage-wrap"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="home-stage-frame">
              <Developer3DStage />
            </div>
            <div className="home-stage-meta">
              <span>SPATIAL STUDIO</span>
              <span>/</span>
              <span>CIVIL · ELECTRICAL · SOFTWARE</span>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Quick Status Rail (Inspired by aayushbharti.in hero footer) */}
        <div className="hero-status-strip">
          {HERO_STATUS_COLUMNS.map((col) => (
            <Link key={col.kicker} to={col.to} className="hero-status-cell">
              <div className="hero-status-head">
                <span
                  className="hero-status-square"
                  style={{ background: col.tone }}
                  aria-hidden="true"
                />
                <span className="mono">{col.kicker}</span>
                <ArrowRight size={13} className="hero-status-arrow" />
              </div>
              <div className="hero-status-title">{col.title}</div>
              <div className="hero-status-detail">{col.detail}</div>
            </Link>
          ))}

          <div className="hero-status-cell is-cta">
            <div className="hero-status-head">
              <span
                className="hero-status-square"
                style={{ background: '#fb7185' }}
                aria-hidden="true"
              />
              <span className="mono">REACH OUT</span>
            </div>
            <Magnetic>
              <Link to="/contact" className="btn-pill btn-secondary hero-convo-btn">
                <span>Start a conversation</span>
                <span className="avatar-circle hero-convo-circle" aria-hidden="true">
                  <ArrowRight size={13} />
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* 5-Card Interactive Animated Engineering Bento Grid */}
      <EngineeringBentoGrid />

      {/* Categorical Selected Works Cards with Direct Case Study Access */}
      <section className="rule-section">
        <div className="section-heading">
          <div>
            <div className="index-label">Case Studies · Curated Work</div>
            <h2 className="section-title">Featured Builds</h2>
          </div>

          <Magnetic>
            <Link to="/works" className="btn-pill btn-secondary btn-offset-secondary">
              View All {PROJECTS.length} Works <ArrowRight size={15} />
            </Link>
          </Magnetic>
        </div>

        <div className="grid-3" style={{ gap: '1.75rem' }}>
          {featured.map((proj, idx) => {
            const tone = BUILD_TONES[idx % BUILD_TONES.length];
            return (
              <motion.div
                key={proj.slug}
                initial={reducedMotion ? false : { y: 10, scale: 0.99 }}
                whileInView={{ y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.04, duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <FlipCard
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
                    <Magnetic strength={0.2}>
                      <Link
                        to={`/works/${proj.slug}`}
                        className="btn-pill btn-primary btn-offset-cta"
                        style={{ padding: '0.34rem 0.85rem', minBlockSize: '34px', fontSize: '0.76rem' }}
                      >
                        Case Study <ArrowRight size={13} />
                      </Link>
                    </Magnetic>
                  }
                  front={
                    <>
                      {proj.screenshotUrl && (
                        <img
                          src={proj.screenshotUrl}
                          alt={`${proj.title} preview`}
                          style={{
                            width: '100%',
                            aspectRatio: '16 / 10',
                            objectFit: 'contain',
                            objectPosition: 'center',
                            background: '#0b0d12',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-strong)',
                            display: 'block',
                          }}
                        />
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
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Personal Highlights & Fanning Polaroid Stack + Rotating Availability Stamp */}
      <section className="rule-section">
        <div className="story-split-panel">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div className="index-label">Behind The Code · Life &amp; Milestones</div>
            <h2 className="section-title">
              Curious engineer who learns fast, builds relentlessly &amp; enjoys steep trails
            </h2>
            <p className="lead-copy" style={{ margin: 0 }}>
              From drafting architectural blueprints at SM Teknik Melaka and testing electronics
              at VTech to shipping AI platforms and podium finishes at UTeM hackathons — hover or
              tap any Polaroid frame to inspect each milestone.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', paddingTop: '0.35rem' }}>
              <RotatingWorkBadge />
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <Magnetic>
                  <Link to="/academics" className="btn-pill btn-primary btn-offset-cta">
                    Academic Timeline <ArrowRight size={15} />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link to="/about" className="btn-pill btn-secondary">
                    Personal Qualities
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>

          <PolaroidFanStack />
        </div>
      </section>
    </div>
  );
}
