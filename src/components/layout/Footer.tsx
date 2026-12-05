import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, Clock, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_PAGES, PROFILE } from '../../data/portfolioData';

function getMelakaTime() {
  try {
    return new Intl.DateTimeFormat('en-MY', {
      timeZone: 'Asia/Kuala_Lumpur',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'MYT UTC+8';
  }
}

export function Footer() {
  const [melakaTime, setMelakaTime] = useState(getMelakaTime);

  useEffect(() => {
    const id = window.setInterval(() => setMelakaTime(getMelakaTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.75rem' }}>
            <span className="avatar-circle brand-avatar" aria-hidden="true">
              <img
                src={PROFILE.gradPhoto}
                alt=""
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 18%',
                  transform: 'scale(1.24)',
                }}
              />
            </span>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1rem' }}>{PROFILE.fullName}</div>
              <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {PROFILE.courseCode}
              </div>
            </div>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '42ch', margin: 0 }}>
            High-fidelity interactive digital portfolio engineered with explicit Human-Computer
            Interaction principles, multimedia showcases, and verified academic &amp; software builds.
          </p>
          <div
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginTop: '0.85rem',
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
            }}
          >
            <Clock size={13} color="var(--accent-primary)" />
            Melaka, Malaysia · {melakaTime} MYT
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '0.88rem', marginBottom: '0.85rem', color: 'var(--text-muted)', fontWeight: 700 }} className="mono">
            PORTFOLIO DIRECTORY
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem 0.9rem' }}>
            {NAV_PAGES.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="inline-action-link"
                style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 500 }}
              >
                → {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '0.88rem', marginBottom: '0.85rem', color: 'var(--text-muted)', fontWeight: 700 }} className="mono">
            DIRECT CHANNELS
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <a href={`mailto:${PROFILE.email}`} className="inline-action-link">
              <Mail size={15} /> {PROFILE.email}
            </a>
            <a href={`tel:${PROFILE.phoneHref}`} className="inline-action-link">
              <Phone size={15} /> {PROFILE.phone}
            </a>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.35rem' }}>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn-circle btn-circle-sm btn-icon"
                aria-label="GitHub profile"
              >
                <Github size={16} />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-circle btn-circle-sm btn-icon"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={PROFILE.links.jobstreet}
                target="_blank"
                rel="noreferrer"
                className="btn-circle btn-circle-sm btn-icon"
                aria-label="JobStreet profile"
                title="JobStreet"
              >
                <BriefcaseBusiness size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-watermark-wrap" aria-hidden="true">
        <div className="footer-watermark-word">Danial Hakim</div>
      </div>
    </footer>
  );
}
