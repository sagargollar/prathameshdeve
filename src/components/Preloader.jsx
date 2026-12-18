import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null);
  const [counter, setCounter] = useState('00');

  useEffect(() => {
    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.();
        },
      });

      tl.to(obj, {
        val: 24,
        duration: 0.75,
        ease: 'power2.out',
        onUpdate: () => {
          setCounter(String(Math.round(obj.val)).padStart(2, '0'));
        },
      })
        .to(
          '.preloader-frame',
          {
            scale: 1.04,
            opacity: 0,
            duration: 0.35,
            ease: 'power2.in',
          },
          '+=0.1'
        )
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.7,
          ease: 'power4.inOut',
        });
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div className="preloader-frame">
        <span className="preloader-corner tl" />
        <span className="preloader-corner tr" />
        <span className="preloader-corner bl" />
        <span className="preloader-corner br" />
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.24em',
            color: 'var(--accent-amber)',
            textTransform: 'uppercase',
          }}
        >
          REC · 00:00:{counter}:00 · 24 FPS
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            marginTop: '0.5rem',
            letterSpacing: '0.04em',
          }}
        >
          PRATHAMESH <em style={{ color: 'var(--accent-amber)' }}>DEVE</em>
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: 'var(--text-stone)',
            marginTop: '0.45rem',
            textTransform: 'uppercase',
          }}
        >
          Cinematography &amp; Aerial Archive
        </div>
      </div>
    </div>
  );
}
