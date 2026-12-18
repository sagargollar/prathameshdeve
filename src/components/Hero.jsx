import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready, onPlayShowreel, onExplore }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const [timecode, setTimecode] = useState('00:00:00:00');

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame += 1;
      const ff = String(frame % 24).padStart(2, '0');
      const totalSec = Math.floor(frame / 24);
      const ss = String(totalSec % 60).padStart(2, '0');
      const mm = String(Math.floor(totalSec / 60) % 60).padStart(2, '0');
      const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
      setTimecode(`${hh}:${mm}:${ss}:${ff}`);
    }, 42);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background image on scroll
      gsap.to(bgRef.current, {
        yPercent: 16,
        scale: 1.14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from('.hero-reveal-line', {
        yPercent: 110,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power4.out',
      }).from(
        '.hero-fade-up',
        {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
        },
        '-=0.55'
      );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="hero" ref={heroRef} className="hero-section">
      <div className="hero-bg-wrap">
        <img
          ref={bgRef}
          src="/media/full/dusk-pavilion-sky-dining.webp"
          alt="Twilight aerial and architectural view of Della Resorts Sky Dining Pavilion"
          className="hero-bg-img"
        />
      </div>
      <div className="hero-scrim" />

      <div className="hero-hud-corners" aria-hidden="true">
        <span className="hud-bracket tl" />
        <span className="hud-bracket tr" />
        <span className="hud-bracket bl" />
        <span className="hud-bracket br" />
      </div>

      <div className="container-editorial hero-content">
        <div
          className="hero-fade-up"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <span className="eyebrow">{PROFILE.tagline}</span>
          <span className="mono-meta" style={{ color: 'rgba(244,241,234,0.72)' }}>
            TC {timecode} · {PROFILE.coordinates}
          </span>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-wrap" style={{ display: 'block' }}>
            <span className="hero-reveal-line" style={{ display: 'block' }}>
              {PROFILE.firstName}
            </span>
          </span>
          <span className="hero-title-wrap" style={{ display: 'block' }}>
            <span className="hero-reveal-line surname">{PROFILE.lastName}</span>
          </span>
        </h1>

        <div className="hero-bottom-grid">
          <p className="hero-lead hero-fade-up">{PROFILE.summary}</p>

          <div className="hero-actions hero-fade-up">
            <button
              type="button"
              className="btn-primary"
              data-cursor="PLAY"
              onClick={onPlayShowreel}
            >
              <Play size={15} fill="currentColor" /> Watch Brand Film
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={onExplore}
            >
              Explore Stills <ArrowDownRight size={15} />
            </button>
          </div>
        </div>

        <div className="hero-specs-strip hero-fade-up">
          <div>
            <div className="spec-cell-label">Current Role</div>
            <div className="spec-cell-value">Cinematographer · Della Resorts</div>
          </div>
          <div>
            <div className="spec-cell-label">Primary Systems</div>
            <div className="spec-cell-value">Sony FX3 / M3 / M4</div>
          </div>
          <div>
            <div className="spec-cell-label">Aerial Fleet</div>
            <div className="spec-cell-value">DJI Mavic 3 &amp; Avata 2</div>
          </div>
          <div>
            <div className="spec-cell-label">Base &amp; Experience</div>
            <div className="spec-cell-value">Mumbai · 5+ Years Craft</div>
          </div>
        </div>
      </div>
    </section>
  );
}
