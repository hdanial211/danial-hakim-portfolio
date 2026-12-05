import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useToast } from '../context/ToastContext';
import { CustomSelect } from '../components/ui/CustomSelect';

interface FormState {
  name: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  organization: '',
  topic: 'Software Project',
  message: '',
};

export function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  const copyText = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    showToast(`${label} copied: ${value}`);
  };

  const downloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${PROFILE.fullName}`,
      'ORG:Universiti Teknikal Malaysia Melaka (UTeM)',
      'TITLE:Software Developer · Full-Stack & UI/UX',
      `TEL;TYPE=CELL:${PROFILE.phoneHref}`,
      `EMAIL:${PROFILE.email}`,
      `URL:${PROFILE.links.github}`,
      `NOTE:LinkedIn: ${PROFILE.links.linkedin}`,
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Danial_Hakim_Portfolio.vcf';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded Danial_Hakim_Portfolio.vcf');
  };

  const validate = (state: FormState): FormErrors => {
    const next: FormErrors = {};
    if (state.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      next.email = 'Please enter a valid email address (e.g. hr@company.com).';
    }
    if (state.message.trim().length < 12) {
      next.message = 'Please include a brief note (minimum 12 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmittedRecord(form);
    showToast('Inquiry validated and prepared successfully!');
  };

  return (
    <div>
      <section>
        <div className="index-label">Personal Contact Details</div>
        <h1 className="page-title">
          Connect for Software Projects,{' '}
          <span style={{ fontStyle: 'italic', color: 'var(--accent-primary)' }}>UI/UX &amp; Engineering</span>
        </h1>
        <p className="lead-copy">
          Reach out directly via email, phone, LinkedIn, JobStreet, or GitHub — or submit an inquiry
          below for software engineering, AI workflows, or product collaboration.
        </p>
      </section>

      <section className="rule-section grid-2" style={{ alignItems: 'start', gap: '2.25rem' }}>
        {/* Clean Editorial Contact Directory */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div className="index-label" style={{ marginBottom: 0 }}>
            {PROFILE.availability}
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', fontWeight: 400 }}>{PROFILE.fullName}</h2>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.2rem' }}>
              Bachelor of Computer Science (Software Development) · Year 3 · UTeM (FTMK)
            </div>
          </div>

          <div className="ledger-list">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', padding: '0.9rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={18} color="var(--accent-primary)" />
                <div>
                  <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>EMAIL</div>
                  <a href={`mailto:${PROFILE.email}`} className="inline-action-link" style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn-circle btn-circle-sm btn-icon"
                onClick={() => copyText('Email', PROFILE.email)}
                aria-label="Copy email address"
                title="Copy email"
              >
                <Copy size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', padding: '0.9rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={18} color="var(--accent-secondary)" />
                <div>
                  <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>MOBILE / WHATSAPP</div>
                  <a href={`tel:${PROFILE.phoneHref}`} className="inline-action-link num-tabular" style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn-circle btn-circle-sm btn-icon"
                onClick={() => copyText('Phone', PROFILE.phone)}
                aria-label="Copy phone number"
                title="Copy phone number"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', paddingTop: '0.25rem' }}>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="btn-pill btn-primary">
              <Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href={PROFILE.links.jobstreet} target="_blank" rel="noreferrer" className="btn-pill btn-secondary">
              <BriefcaseBusiness size={15} /> JobStreet <ArrowUpRight size={13} />
            </a>
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="btn-pill btn-secondary">
              <Github size={15} /> GitHub
            </a>
            <button type="button" className="btn-pill btn-secondary" onClick={downloadVCard}>
              <Download size={15} /> Save .vcf Card
            </button>
          </div>
        </div>

        {/* Form Fill-In Interaction Showcase */}
        <div className="editorial-panel">
          <div className="index-label">Form Fill-In Interaction Style</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 400, marginBottom: '0.35rem' }}>
            Send a Project or Technical Inquiry
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.89rem', marginTop: 0, marginBottom: '1.15rem' }}>
            Built with inline validation, clear error recovery, and instant confirmation feedback.
          </p>

          {submittedRecord ? (
            <div
              style={{
                padding: '1.35rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-teal-soft)',
                border: '1px solid var(--accent-secondary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.8rem',
              }}
              role="status"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 700, fontSize: '1.1rem' }}>
                <CheckCircle2 size={22} color="var(--accent-secondary)" />
                Message Ready for {PROFILE.shortName}
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Thank you, <strong>{submittedRecord.name}</strong>! Your inquiry regarding{' '}
                <strong>{submittedRecord.topic}</strong> passed all validation checks.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `[Portfolio Inquiry] ${submittedRecord.topic}`
                  )}&body=${encodeURIComponent(
                    `From: ${submittedRecord.name} (${submittedRecord.email})\nOrganization: ${submittedRecord.organization || 'N/A'}\n\n${submittedRecord.message}`
                  )}`}
                  className="btn-pill btn-primary"
                >
                  <Mail size={15} /> Open in Email Client
                </a>
                <button
                  type="button"
                  className="btn-pill btn-secondary"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setForm(INITIAL_FORM);
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="e.g. Sarah Ahmad (HR Manager)"
                  className={`form-input ${errors.name ? 'form-input-error' : ''}`}
                />
                {errors.name && (
                  <span className="form-error-text">
                    <AlertCircle size={14} aria-hidden="true" /> {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Work or Personal Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="e.g. talent@company.com"
                  className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                />
                {errors.email && (
                  <span className="form-error-text">
                    <AlertCircle size={14} aria-hidden="true" /> {errors.email}
                  </span>
                )}
              </div>

              <div className="grid-2">
                <div className="form-field">
                  <label htmlFor="contact-org" className="form-label">
                    Company / Institution (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="e.g. Tech Studio / UTeM"
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <span id="contact-topic-label" className="form-label">
                    Inquiry Category
                  </span>
                  <CustomSelect
                    id="contact-topic"
                    labelId="contact-topic-label"
                    variant="field"
                    value={form.topic}
                    onChange={(nextTopic) => setForm({ ...form, topic: nextTopic })}
                    options={[
                      { value: 'Software Project', label: 'Software Project' },
                      { value: 'Web & AI Systems', label: 'Web & AI Systems' },
                      { value: 'UI/UX & Frontend', label: 'UI/UX & Frontend' },
                      { value: 'Collaboration', label: 'Collaboration' },
                    ]}
                  />
                </div>
              </div>

              <div className="form-field">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label htmlFor="contact-message" className="form-label">
                    Message *
                  </label>
                  <span className="mono num-tabular" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {form.message.length}/400
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={400}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about your team, role scope, or project timeline..."
                  className={`form-input ${errors.message ? 'form-input-error' : ''}`}
                  style={{ resize: 'vertical' }}
                />
                {errors.message && (
                  <span className="form-error-text">
                    <AlertCircle size={14} aria-hidden="true" /> {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn-pill btn-primary" style={{ alignSelf: 'flex-start' }}>
                <Send size={16} /> Validate &amp; Prepare Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
