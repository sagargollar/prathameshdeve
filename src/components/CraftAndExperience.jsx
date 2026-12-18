import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera, Award, Cpu, Layers } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE,
  EQUIPMENT,
  SOFTWARE_SKILLS,
  TECHNICAL_SKILLS,
  SERVICES,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function CraftAndExperience() {
  const craftRef = useRef(null);
  const timelineFillRef = useRef(null);
  const servicesRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (timelineFillRef.current) {
        gsap.to(timelineFillRef.current, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-list',
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: true,
          },
        });
      }

      gsap.from('.gs-craft-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: craftRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.gs-service-row', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, craftRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={craftRef}>
      <section id="craft" className="section-block section-divider container-editorial">
        <div className="craft-split">
          {/* Left Column: Narrative + Timeline + Education */}
          <div>
            <span className="eyebrow">04 · Director’s Profile &amp; Experience</span>
            <h2 className="section-heading">
              Five Years Behind <em>The Lens</em>
            </h2>
            <p
              className="gs-craft-reveal"
              style={{
                marginTop: '1.5rem',
                fontSize: '1.02rem',
                lineHeight: 1.75,
                color: 'rgba(244,241,234,0.84)',
              }}
            >
              {PROFILE.summary}
            </p>

            <div className="timeline-list" style={{ marginTop: '3rem' }}>
              <div className="timeline-line" aria-hidden="true" />
              <div ref={timelineFillRef} className="timeline-line-fill" aria-hidden="true" />

              {EXPERIENCE.map((item) => (
                <article key={item.company} className="timeline-node gs-craft-reveal">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
                    {item.period} · {item.location}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.85rem',
                      fontWeight: 500,
                      margin: '0.35rem 0 0.25rem',
                    }}
                  >
                    {item.role} — <em style={{ color: 'var(--text-stone)' }}>{item.company}</em>
                  </h3>
                  <ul
                    style={{
                      margin: '0.85rem 0 0',
                      paddingLeft: '1.15rem',
                      color: 'var(--text-stone)',
                      fontSize: '0.93rem',
                      lineHeight: 1.7,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                    }}
                  >
                    {item.highlights.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div
              className="gear-card gs-craft-reveal"
              style={{
                marginTop: '2.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <Award size={24} style={{ color: 'var(--accent-amber)', flexShrink: 0 }} />
              <div>
                <div className="mono-meta" style={{ fontSize: '0.66rem' }}>
                  Education · {PROFILE.education.year}
                </div>
                <div style={{ fontSize: '0.98rem', fontWeight: 500, marginTop: '0.2rem' }}>
                  {PROFILE.education.degree} — {PROFILE.education.institution}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Equipment, Software & Technical Skills */}
          <div>
            <div className="gs-craft-reveal">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  color: 'var(--accent-amber)',
                }}
              >
                <Camera size={16} />
                <span className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
                  Camera &amp; Field Arsenal
                </span>
              </div>
              <div className="gear-grid">
                {EQUIPMENT.map((eq) => (
                  <div key={eq.name} className="gear-card">
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{eq.name}</div>
                    <div
                      style={{
                        color: 'var(--text-stone)',
                        fontSize: '0.84rem',
                        marginTop: '0.3rem',
                        lineHeight: 1.5,
                      }}
                    >
                      {eq.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="gs-craft-reveal" style={{ marginTop: '2.5rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                }}
              >
                <Cpu size={16} style={{ color: 'var(--accent-amber)' }} />
                <span className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
                  Post-Production &amp; Design Suite
                </span>
              </div>
              <div className="chip-cloud">
                {SOFTWARE_SKILLS.map((sw) => (
                  <span key={sw} className="tech-chip">
                    {sw}
                  </span>
                ))}
              </div>
            </div>

            <div className="gs-craft-reveal" style={{ marginTop: '2.25rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                }}
              >
                <Layers size={16} style={{ color: 'var(--accent-amber)' }} />
                <span className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
                  Core Technical Disciplines
                </span>
              </div>
              <div className="chip-cloud">
                {TECHNICAL_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="tech-chip"
                    style={{
                      background: 'transparent',
                      borderColor: 'rgba(212, 163, 89, 0.28)',
                      color: 'var(--text-stone)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        ref={servicesRef}
        className="section-block section-divider container-editorial"
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
          }}
        >
          <div>
            <span className="eyebrow">05 · Production Services</span>
            <h2 className="section-heading">
              End-to-End <em>Visual</em> Direction
            </h2>
          </div>
          <span className="mono-meta">10 Specialized Production Verticals</span>
        </div>

        <div className="services-grid">
          {SERVICES.map((srv) => (
            <div key={srv.index} className="service-row gs-service-row">
              <span
                className="mono-meta"
                style={{ color: 'var(--accent-amber)', paddingTop: '0.2rem' }}
              >
                {srv.index}
              </span>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.48rem',
                    fontWeight: 500,
                    margin: 0,
                    lineHeight: 1.2,
                  }}
                >
                  {srv.title}
                </h3>
                <p
                  style={{
                    margin: '0.4rem 0 0',
                    color: 'var(--text-stone)',
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                  }}
                >
                  {srv.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
