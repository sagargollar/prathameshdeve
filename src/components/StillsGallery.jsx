import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  'All Frames',
  'Aerial & Drone',
  'Hospitality & Architecture',
  'Culinary & Mixology',
];

export default function StillsGallery({ onOpenLightbox }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All Frames');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All Frames') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gs-still-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: { amount: 0.45, from: 'start' },
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="stills"
      ref={sectionRef}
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
          <span className="eyebrow">03 · Curated Stills Archive</span>
          <h2 className="section-heading">
            Light, <em>Architecture</em> &amp; Taste
          </h2>
        </div>
        <span className="mono-meta">
          Showing {filteredItems.length} of {GALLERY_ITEMS.length} Frames · Click to inspect
        </span>
      </div>

      <div className="filter-bar" role="tablist" aria-label="Photography categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div ref={gridRef} className="stills-masonry">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.id}
            className="still-card gs-still-card"
            data-cursor="INSPECT"
            style={{ margin: 0, marginBottom: '1.35rem' }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${item.title}`}
            onClick={() => onOpenLightbox(filteredItems, idx)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenLightbox(filteredItems, idx);
              }
            }}
          >
            <img src={item.thumb} alt={item.title} loading="lazy" />
            <figcaption className="still-caption">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '0.75rem',
                }}
              >
                <div>
                  <div
                    className="mono-meta"
                    style={{ fontSize: '0.64rem', color: 'var(--accent-amber)' }}
                  >
                    {item.category}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.32rem',
                      lineHeight: 1.15,
                      marginTop: '0.2rem',
                    }}
                  >
                    {item.title}
                  </div>
                  <div className="mono-meta" style={{ fontSize: '0.64rem', marginTop: '0.3rem' }}>
                    {item.camera}
                  </div>
                </div>
                <span
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '999px',
                    border: '1px solid rgba(244,241,234,0.3)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Maximize2 size={14} />
                </span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
