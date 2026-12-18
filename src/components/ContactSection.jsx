import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Instagram,
  FileDown,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolioData';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-block section-divider container-editorial">
      <div className="contact-panel">
        <div>
          <span className="eyebrow">06 · Booking &amp; Commissions</span>
          <h2 className="section-heading">
            Let’s Frame Your <em>Next Story</em>
          </h2>
          <p
            style={{
              marginTop: '1.15rem',
              color: 'var(--text-stone)',
              lineHeight: 1.7,
              maxWidth: '46ch',
              fontSize: '0.96rem',
            }}
          >
            Available for luxury hospitality campaigns, commercial brand films, aerial drone
            assignments, culinary editorials, and wedding cinema across Mumbai, Lonavala, and
            worldwide destinations.
          </p>

          <div
            style={{
              marginTop: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <a href={`mailto:${PROFILE.email}`} className="contact-link-card">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={17} style={{ color: 'var(--accent-amber)' }} />
                <span>{PROFILE.email}</span>
              </span>
              <ArrowUpRight size={16} style={{ color: 'var(--text-stone)' }} />
            </a>

            <a href={`tel:+91${PROFILE.phone}`} className="contact-link-card">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={17} style={{ color: 'var(--accent-amber)' }} />
                <span>{PROFILE.phoneFormatted}</span>
              </span>
              <ArrowUpRight size={16} style={{ color: 'var(--text-stone)' }} />
            </a>

            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-link-card"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                <Instagram size={17} style={{ color: 'var(--accent-amber)' }} />
                <span>Instagram · {PROFILE.handle}</span>
              </span>
              <ArrowUpRight size={16} style={{ color: 'var(--text-stone)' }} />
            </a>

            <div className="contact-link-card" style={{ cursor: 'default' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                <MapPin size={17} style={{ color: 'var(--accent-amber)' }} />
                <span>{PROFILE.location}</span>
              </span>
              <span className="mono-meta" style={{ fontSize: '0.66rem' }}>
                IN · IST
              </span>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <a href={PROFILE.cvUrl} download="PRATHAMESH_DEVE_CV.pdf" className="btn-secondary">
              <FileDown size={16} /> Download Curriculum Vitae (PDF)
            </a>
          </div>
        </div>

        {/* Project Brief Form */}
        <div
          style={{
            background: 'rgba(9, 9, 11, 0.65)',
            border: '1px solid var(--border-hairline)',
            borderRadius: '14px',
            padding: 'clamp(1.35rem, 3vw, 2.25rem)',
          }}
        >
          {submitted ? (
            <div
              style={{
                height: '100%',
                minHeight: '320px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
                gap: '1rem',
              }}
            >
              <CheckCircle2 size={36} style={{ color: 'var(--accent-amber)' }} />
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2rem',
                  margin: 0,
                }}
              >
                Production Brief Ready
              </h3>
              <p style={{ color: 'var(--text-stone)', lineHeight: 1.65, margin: 0 }}>
                Thank you, {form.name}. Your inquiry for <strong>{form.service}</strong> is
                prepared. Send directly via email below or reach out on {PROFILE.phoneFormatted}.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Shoot Inquiry: ${form.service} — ${form.name}`
                  )}&body=${encodeURIComponent(
                    `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\nBrief:\n${form.message}`
                  )}`}
                  className="btn-primary"
                >
                  <Mail size={15} /> Open in Email Client
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', service: SERVICES[0].title, message: '' });
                  }}
                >
                  New Brief
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
            >
              <div className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
                Send a Production Brief
              </div>

              <div>
                <label
                  htmlFor="brief-name"
                  className="mono-meta"
                  style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.66rem' }}
                >
                  Your Name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  placeholder="e.g. Aarav Mehta / Resort Brand Team"
                  className="form-field"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label
                  htmlFor="brief-email"
                  className="mono-meta"
                  style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.66rem' }}
                >
                  Email Address
                </label>
                <input
                  id="brief-email"
                  type="email"
                  required
                  placeholder="you@brand.com"
                  className="form-field"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label
                  htmlFor="brief-service"
                  className="mono-meta"
                  style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.66rem' }}
                >
                  Production Type
                </label>
                <select
                  id="brief-service"
                  className="form-field"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  {SERVICES.map((s) => (
                    <option key={s.index} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-msg"
                  className="mono-meta"
                  style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.66rem' }}
                >
                  Project Scope &amp; Dates
                </label>
                <textarea
                  id="brief-msg"
                  rows={4}
                  required
                  placeholder="Location, shoot dates, deliverables (brand film, reels, drone, stills)..."
                  className="form-field"
                  style={{ resize: 'vertical' }}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                <Send size={15} /> Prepare Shoot Inquiry
              </button>
            </form>
          )}
        </div>
      </div>

      <footer
        style={{
          marginTop: '3.5rem',
          paddingTop: '1.75rem',
          borderTop: '1px solid var(--border-hairline)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <div className="mono-meta">
          © {new Date().getFullYear()} {PROFILE.name} · Cinematographer &amp; Photographer
        </div>
        <div className="mono-meta">
          {PROFILE.location} · {PROFILE.handle}
        </div>
      </footer>
    </section>
  );
}
