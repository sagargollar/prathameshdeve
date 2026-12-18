import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Films', href: '#films' },
  { label: 'Reels', href: '#reels' },
  { label: 'Stills', href: '#stills' },
  { label: 'Craft', href: '#craft' },
  { label: 'Services', href: '#services' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e, href) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate?.(href);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a
          href="#hero"
          className="brand-mark"
          onClick={(e) => handleLink(e, '#hero')}
          aria-label="Prathamesh Deve Home"
        >
          <span className="rec-dot" />
          <span className="brand-title">Prathamesh Deve</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={(e) => handleLink(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-cta"
            onClick={(e) => handleLink(e, '#contact')}
          >
            Book Shoot <ArrowUpRight size={14} />
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          {drawerOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={20} />
          </button>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLink(e, item.href)}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2.25rem',
                color: 'var(--text-ivory)',
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary"
            onClick={(e) => handleLink(e, '#contact')}
          >
            Book a Shoot <ArrowUpRight size={16} />
          </a>
          <div className="mono-meta" style={{ marginTop: '1rem' }}>
            {PROFILE.handle} · {PROFILE.location}
          </div>
        </div>
      )}
    </>
  );
}
