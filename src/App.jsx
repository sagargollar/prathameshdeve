import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Preloader from './components/Preloader';
import ViewfinderCursor from './components/ViewfinderCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeBand from './components/MarqueeBand';
import BrandFilms from './components/BrandFilms';
import VerticalReels from './components/VerticalReels';
import StillsGallery from './components/StillsGallery';
import CraftAndExperience from './components/CraftAndExperience';
import ContactSection from './components/ContactSection';
import VideoTheaterModal from './components/VideoTheaterModal';
import LightboxModal from './components/LightboxModal';
import { BRAND_FILMS } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });
  const lenisRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Top scroll progress bar
    if (progressRef.current) {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Pause Lenis background scroll while a modal is open
  useEffect(() => {
    const hasModal = Boolean(activeVideo) || lightboxState.index !== null;
    if (lenisRef.current) {
      if (hasModal) lenisRef.current.stop();
      else lenisRef.current.start();
    }
  }, [activeVideo, lightboxState.index]);

  const scrollToTarget = useCallback((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <div className="film-grain" aria-hidden="true" />
      <ViewfinderCursor />

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-bar" />
      </div>

      <Navbar onNavigate={scrollToTarget} />

      <main>
        <Hero
          ready={preloaderDone}
          onPlayShowreel={() => setActiveVideo({ ...BRAND_FILMS[0], type: 'film' })}
          onExplore={() => scrollToTarget('#stills')}
        />
        <MarqueeBand />
        <BrandFilms onSelectFilm={(film) => setActiveVideo({ ...film, type: 'film' })} />
        <VerticalReels onSelectReel={(reel) => setActiveVideo({ ...reel, type: 'reel' })} />
        <StillsGallery
          onOpenLightbox={(items, index) => setLightboxState({ items, index })}
        />
        <CraftAndExperience />
        <ContactSection />
      </main>

      <VideoTheaterModal media={activeVideo} onClose={() => setActiveVideo(null)} />

      <LightboxModal
        items={lightboxState.items}
        index={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: null })}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) => ({ ...prev, index: nextIdx }))
        }
      />
    </>
  );
}
