import { useState } from 'react';
import { Award, ChevronDown, ChevronUp, Maximize2, X } from 'lucide-react';
import { ACADEMIC_HISTORY } from '../data/portfolioData';

interface LightboxPhoto {
  src: string;
  alt: string;
}

export function AcademicsPage() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'utem-bcs': true,
    'utem-diploma': true,
    'sm-teknik': false,
  });
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = ACADEMIC_HISTORY.every((item) => expandedIds[item.id]);
  const toggleAll = () => {
    const next = !allExpanded;
    const updated: Record<string, boolean> = {};
    ACADEMIC_HISTORY.forEach((item) => {
      updated[item.id] = next;
    });
    setExpandedIds(updated);
  };

  return (
    <div>
      <section>
        <div className="index-label">Academic History &amp; Certificates</div>
        <h1 className="page-title">
          From Civil &amp; Electrical Engineering to{' '}
          <span className="dev-shimmer-text">Software &amp; AI</span>
        </h1>
        <p className="lead-copy">
          Click any educational milestone below to expand coursework, embedded Diploma industrial
          training at VTech, Hackathon Certificate of Achievement, and UTeM convocation highlights.
        </p>

        <div
          className="grid-3"
          style={{
            marginTop: '2rem',
            padding: '1.25rem 0',
            borderTop: '1px solid var(--border-subtle)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              STAGE 01 · CIVIL
            </span>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.25rem' }}>
              SM Teknik Melaka
            </div>
          </div>
          <div>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              STAGE 02 · ELECTRICAL (INCL. VTECH)
            </span>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.25rem' }}>
              UTeM Diploma
            </div>
          </div>
          <div>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent-primary)' }}>
              STAGE 03 · SOFTWARE &amp; AI
            </span>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.25rem' }}>
              UTeM Bachelor CS
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.85rem' }}>
          <button
            type="button"
            className="btn-pill btn-secondary"
            style={{ padding: '0.38rem 0.9rem', minBlockSize: '36px', fontSize: '0.78rem' }}
            onClick={toggleAll}
          >
            {allExpanded ? 'Collapse All Milestones' : 'Expand All Milestones'}
          </button>
        </div>

        <div className="ledger-list">
          {ACADEMIC_HISTORY.map((item) => {
            const isOpen = Boolean(expandedIds[item.id]);
            return (
              <article key={item.id} className="ledger-row">
                <div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '0.45rem' }}>
                    <span className="meta-kicker">{item.period}</span>
                    <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      {item.status}
                    </span>
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {item.institution}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <button
                    type="button"
                    className="accordion-trigger"
                    onClick={() => toggleItem(item.id)}
                    aria-label={isOpen ? `Collapse ${item.program}` : `Expand ${item.program}`}
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span
                        role="heading"
                        aria-level={2}
                        style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 400, lineHeight: 1.15, color: 'var(--text-primary)' }}
                      >
                        {item.program}
                      </span>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        {item.highlight}
                      </div>
                    </div>

                    <span className="btn-circle btn-circle-sm btn-icon" aria-hidden="true">
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      className="panel-reveal"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: item.photoUrl ? '1.22fr 0.78fr' : '1fr',
                        gap: '1.35rem',
                        alignItems: 'start',
                        paddingTop: '0.35rem',
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            fontWeight: 600,
                            fontSize: '0.86rem',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          <Award size={15} />
                          <span>{item.field}</span>
                        </div>

                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                          {item.description}
                        </p>

                        {item.industrialTraining && (
                          <div
                            style={{
                              padding: '0.9rem 1rem',
                              borderRadius: 'var(--radius-md)',
                              background: 'var(--bg-elevated)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            <div className="meta-kicker meta-kicker-muted" style={{ marginBottom: '0.4rem' }}>
                              Diploma Industrial Training · {item.industrialTraining.company}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                              {item.industrialTraining.role}
                            </div>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                              {item.industrialTraining.summary}
                            </p>
                          </div>
                        )}

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                          {item.coursework.map((cw) => (
                            <span key={cw} className="spec-token">
                              {cw}
                            </span>
                          ))}
                        </div>

                        <ul style={{ margin: 0, paddingLeft: '1.15rem', color: 'var(--text-secondary)', fontSize: '0.89rem' }}>
                          {item.achievements.map((ach) => (
                            <li key={ach}>{ach}</li>
                          ))}
                        </ul>
                      </div>

                      {item.photoUrl && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <div
                            style={{
                              position: 'relative',
                              borderRadius: 'var(--radius-md)',
                              overflow: 'hidden',
                              border: '1px solid var(--border-strong)',
                              background: '#141416',
                            }}
                          >
                            <img
                              src={item.photoUrl}
                              alt={item.photoCaption ?? `${item.program} verification image`}
                              style={{ width: '100%', height: '290px', objectFit: 'contain', objectPosition: 'center', display: 'block', background: '#0b0d12' }}
                            />
                            <button
                              type="button"
                              className="btn-circle btn-circle-sm btn-icon"
                              style={{ position: 'absolute', top: '10px', right: '10px' }}
                              onClick={() =>
                                setLightboxPhoto({
                                  src: item.photoUrl!,
                                  alt: item.photoCaption ?? item.program,
                                })
                              }
                              aria-label={`Enlarge ${item.photoCaption ?? item.program}`}
                              title="View full photo"
                            >
                              <Maximize2 size={14} />
                            </button>
                          </div>

                          {item.secondaryPhotoUrl && (
                            <div
                              style={{
                                position: 'relative',
                                borderRadius: 'var(--radius-md)',
                                overflow: 'hidden',
                                border: '1px solid var(--border-subtle)',
                                background: '#141416',
                              }}
                            >
                              <img
                                src={item.secondaryPhotoUrl}
                                alt={item.secondaryPhotoCaption ?? `${item.program} secondary image`}
                                style={{ width: '100%', height: '215px', objectFit: 'contain', objectPosition: 'center', display: 'block', background: '#0b0d12' }}
                              />
                              <button
                                type="button"
                                className="btn-circle btn-circle-sm btn-icon"
                                style={{ position: 'absolute', top: '8px', right: '8px' }}
                                onClick={() =>
                                  setLightboxPhoto({
                                    src: item.secondaryPhotoUrl!,
                                    alt: item.secondaryPhotoCaption ?? item.program,
                                  })
                                }
                                aria-label={`Enlarge ${item.secondaryPhotoCaption ?? item.program}`}
                                title="View full photo"
                              >
                                <Maximize2 size={14} />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {lightboxPhoto && (
        <div
          className="palette-backdrop"
          style={{ alignItems: 'center', padding: '1.5rem' }}
          onClick={() => setLightboxPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Academic Credential Photo Lightbox"
        >
          <div
            className="modal-surface-pop"
            style={{ position: 'relative', maxWidth: '560px', width: '100%' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="btn-circle btn-circle-md btn-icon"
              style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 2 }}
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo lightbox"
            >
              <X size={18} />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              style={{
                width: '100%',
                maxHeight: '84vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-strong)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
