import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Film } from 'lucide-react';
import { BRAND_FILMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function FilmCard({ film, onSelect }) {
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleEnter = () => {
    setHovered(true);
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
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
    <article
      className="film-card gs-film-card"
      data-cursor="SCREEN"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onSelect(film)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(film);
        }
      }}
    >
      <div className="film-media-box">
        <img
          src={film.poster}
          alt={film.title}
          loading="lazy"
          style={{ opacity: hovered ? 0.15 : 1 }}
        />
        <video
          ref={videoRef}
          src={hovered ? film.videoSrc : undefined}
          muted
          loop
          playsInline
          preload="none"
          style={{ opacity: hovered ? 1 : 0 }}
        />
        <div className="film-play-badge">
          <div className="play-circle">
            <Play size={22} fill="currentColor" style={{ marginLeft: '2px' }} />
          </div>
        </div>
      </div>

      <div className="film-body">
        <div className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
          {film.category}
        </div>
        <h3 className="film-title">{film.title}</h3>
        <p className="film-synopsis">{film.synopsis}</p>

        <div className="film-meta-footer">
          <span className="mono-meta">{film.camera}</span>
          <span
            className="mono-meta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--text-ivory)',
            }}
          >
            <Film size={13} /> {film.grade}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function BrandFilms({ onSelectFilm }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gs-film-card', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="films" ref={sectionRef} className="section-block container-editorial">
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
          <span className="eyebrow">01 · Featured Brand Films</span>
          <h2 className="section-heading">
            Widescreen <em>Motion</em> Productions
          </h2>
        </div>
        <p
          style={{
            maxWidth: '42ch',
            color: 'var(--text-stone)',
            fontSize: '0.94rem',
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          End-to-end directed brand films spanning storyboarding, stabilized Sony FX3 &amp; aerial
          capture, sound design, and DaVinci Resolve color grading.
        </p>
      </div>

      <div className="films-grid">
        {BRAND_FILMS.map((film) => (
          <FilmCard key={film.id} film={film} onSelect={onSelectFilm} />
        ))}
      </div>
    </section>
  );
}
