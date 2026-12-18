import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { VERTICAL_REELS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function ReelCard({ reel, onSelect }) {
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleEnter = () => {
    setHovered(true);
    const v = videoRef.current;
    if (v) v.play().catch(() => {});
  };

  const handleLeave = () => {
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <div
      className="reel-card gs-reel-card"
      data-cursor="WATCH"
      role="button"
      tabIndex={0}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onSelect(reel)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(reel);
        }
      }}
    >
      <img
        src={reel.poster}
        alt={reel.title}
        loading="lazy"
        style={{ opacity: hovered ? 0.2 : 1, transition: 'opacity 0.3s ease' }}
      />
      <video
        ref={videoRef}
        src={hovered ? reel.videoSrc : undefined}
        muted
        loop
        playsInline
        preload="none"
        style={{ opacity: hovered ? 1 : 0, transition: 'opacity 0.35s ease' }}
      />
      <div className="reel-overlay">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            className="mono-meta"
            style={{
              background: 'rgba(9,9,11,0.72)',
              padding: '0.28rem 0.6rem',
              borderRadius: '999px',
              border: '1px solid rgba(244,241,234,0.16)',
              color: 'var(--accent-amber)',
              fontSize: '0.62rem',
            }}
          >
            9:16 REEL
          </span>
          <span
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '999px',
              background: 'rgba(9,9,11,0.72)',
              border: '1px solid rgba(244,241,234,0.24)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Play size={13} fill="currentColor" style={{ marginLeft: '1px' }} />
          </span>
        </div>

        <div>
          <div className="mono-meta" style={{ fontSize: '0.65rem', color: 'var(--accent-amber)' }}>
            {reel.tag}
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.4rem',
              fontWeight: 500,
              margin: '0.25rem 0 0.2rem',
              lineHeight: 1.12,
            }}
          >
            {reel.title}
          </h3>
          <div className="mono-meta" style={{ fontSize: '0.64rem' }}>
            {reel.gear}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerticalReels({ onSelectReel }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gs-reel-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollDeck = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="reels"
      ref={sectionRef}
      className="section-block section-divider"
      style={{ background: 'linear-gradient(180deg, rgba(17,17,20,0.45) 0%, rgba(9,9,11,0) 100%)' }}
    >
      <div className="container-editorial">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.25rem',
          }}
        >
          <div>
            <span className="eyebrow">02 · Vertical Cinema &amp; Reels</span>
            <h2 className="section-heading">
              9:16 <em>Social</em> Storytelling
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="mono-meta" style={{ marginRight: '0.5rem' }}>
              {VERTICAL_REELS.length} Reels · Hover to preview
            </span>
            <button
              type="button"
              aria-label="Scroll reels left"
              onClick={() => scrollDeck(-1)}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '999px',
                border: '1px solid var(--border-hairline)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--bg-charcoal)',
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Scroll reels right"
              onClick={() => scrollDeck(1)}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '999px',
                border: '1px solid var(--border-hairline)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--bg-charcoal)',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div ref={trackRef} className="reels-track-wrap">
          {VERTICAL_REELS.map((reel) => (
            <ReelCard key={reel.id} reel={reel} onSelect={onSelectReel} />
          ))}
        </div>
      </div>
    </section>
  );
}
