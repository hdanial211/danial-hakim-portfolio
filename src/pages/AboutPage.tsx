import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FileText, Printer, X } from 'lucide-react';
import { PERSONAL_QUALITIES, PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { FlipCard } from '../components/ui/FlipCard';
import { Magnetic } from '../components/ui/Magnetic';
import { RotatingWorkBadge } from '../components/ui/RotatingWorkBadge';
import { DeveloperSystemTerminal } from '../components/hero/DeveloperSystemTerminal';
import { useHciSettings } from '../context/HciSettingsContext';

export function AboutPage() {
  const { reducedMotion } = useHciSettings();
  const [activeSkillId, setActiveSkillId] = useState(SKILL_GROUPS[0].id);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeSkillId) ?? SKILL_GROUPS[0];

  return (
    <div>
      {/* Editorial Animated Profile & Developer Terminal */}
      <section className="hero-grid" style={{ alignItems: 'center' }}>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="index-label">Personal Profile &amp; Qualities</div>
          <h1 className="page-title">
            {PROFILE.shortName}{' '}
            <span className="dev-shimmer-text">Profile</span>
          </h1>
          <p className="lead-copy">{PROFILE.bio}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.15rem', marginTop: '1.35rem' }}>
            <Magnetic>
              <button
                type="button"
                className="btn-pill btn-primary btn-offset-cta"
                onClick={() => setCvModalOpen(true)}
              >
                <FileText size={16} /> Preview / Print Resume
              </button>
            </Magnetic>
            <RotatingWorkBadge size={92} />
          </div>
        </motion.div>

        <DeveloperSystemTerminal />
      </section>

      {/* Spacious Interactive Flip Cards for Personal Qualities */}
      <section className="rule-section">
        <div className="section-heading">
          <div>
            <div className="index-label">Personal Qualities · Click Any Card to Flip</div>
            <h2 className="section-title">Core Strengths</h2>
          </div>
        </div>

        <div className="grid-3" style={{ gap: '1.65rem' }}>
          {PERSONAL_QUALITIES.map((q, index) => (
            <motion.div
              key={q.id}
              initial={reducedMotion ? false : { y: 12, scale: 0.985 }}
              whileInView={{ y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.04, duration: 0.35 }}
            >
              <FlipCard
                minHeight="215px"
                label={q.title}
                front={
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                        0{index + 1}
                      </span>
                      <span className="meta-kicker meta-kicker-muted">{q.scoreLabel}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 400, marginTop: '0.3rem' }}>
                      {q.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      {q.tagline}
                    </p>
                  </>
                }
                back={
                  <>
                    <div className="index-label">
                      <CheckCircle2 size={13} color="var(--accent-primary)" /> {q.evidenceProject}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                      {q.description}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {q.evidenceDetail}
                    </p>
                  </>
                }
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Focused Tabbed Technical Stack */}
      <section className="rule-section">
        <div className="section-heading">
          <div>
            <div className="index-label">Technical Inventory</div>
            <h2 className="section-title">Skills by Discipline</h2>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }} role="tablist" aria-label="Skill disciplines">
          {SKILL_GROUPS.map((group) => {
            const active = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`btn-pill nav-item-motion ${active ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '0.45rem 1rem', minBlockSize: '38px', fontSize: '0.84rem' }}
                onClick={() => setActiveSkillId(group.id)}
              >
                {active && (
                  <motion.span
                    layoutId="about-skill-tab"
                    className="nav-pill-bg"
                    aria-hidden="true"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                  />
                )}
                <span style={{ position: 'relative', zIndex: 2 }}>{group.category}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeGroup.id}
          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="editorial-panel"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', padding: '1.75rem' }}
        >
          {activeGroup.skills.map((skill) => (
            <span key={skill} className="spec-token" style={{ fontSize: '0.84rem', padding: '0.45rem 0.9rem' }}>
              {skill}
            </span>
          ))}
        </motion.div>
      </section>

      {/* Printable Interactive CV Modal */}
      {cvModalOpen && (
        <div
          className="palette-backdrop"
          onClick={() => setCvModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Resume Preview"
        >
          <div
            className="editorial-panel modal-surface-pop"
            style={{ maxWidth: '760px', width: '100%', maxHeight: '84vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 400 }}>{PROFILE.fullName}</h2>
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {PROFILE.email} · {PROFILE.phone}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn-pill btn-primary"
                  style={{ padding: '0.42rem 0.92rem', minBlockSize: '36px', fontSize: '0.8rem' }}
                  onClick={() => window.print()}
                >
                  <Printer size={14} /> Print / Save PDF
                </button>
                <button
                  type="button"
                  className="btn-circle btn-circle-sm btn-icon"
                  onClick={() => setCvModalOpen(false)}
                  aria-label="Close resume preview"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Education</strong>
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>Bachelor of Computer Science (Software Development) — UTeM (Year 3, Current)</li>
                  <li>Diploma in Electrical Engineering — UTeM (Graduated; includes Industrial Training at VTech)</li>
                  <li>SM Teknik Melaka — Kejuruteraan Awam (Civil Engineering)</li>
                </ul>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Flagship Work</strong>
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>WeDRIVE — AI Car Rental Platform (FYP) — Best Project Award (UI/UX &amp; AI)</li>
                  <li>MBXplore — Melaka Night Market Navigator — 2nd Place Hackathon (DTC Battle of Coders 2026)</li>
                  <li>FTMK Intelligent Timetable (Next.js, Python OR-Tools) · Multi-Role Food Delivery (Java, MySQL)</li>
                  <li>Bitcoin Investment AI + Custom MCP Server (10 Tools) · Rust CLI &amp; MQL4/MQL5 Systems</li>
                </ul>
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Technical Stack</strong>
                <p style={{ margin: '0.35rem 0 0' }}>
                  HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Java, Python (FastAPI &amp; OR-Tools), C++, Rust, SQL (PostgreSQL &amp; MySQL), MCP, Playwright, MQL4/MQL5, Arduino IDE, AutoCAD, SketchUp.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
