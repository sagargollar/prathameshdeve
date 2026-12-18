import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Camera } from 'lucide-react';

export default function LightboxModal({ items, index, onClose, onChangeIndex }) {
  const isOpen = index !== null && items && items[index];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, index, items, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const current = items[index];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="modal-close-btn"
        aria-label="Close lightbox"
        onClick={onClose}
      >
        <X size={20} />
      </button>

      <div
        style={{
          width: '100%',
          maxWidth: '1160px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            maxHeight: '76vh',
          }}
        >
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
            style={{
              position: 'absolute',
              left: '0.5rem',
              zIndex: 5,
              width: '44px',
              height: '44px',
              borderRadius: '999px',
              background: 'rgba(9,9,11,0.75)',
              border: '1px solid rgba(244,241,234,0.25)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <img
            src={current.full}
            alt={current.title}
            style={{
              maxHeight: '75vh',
              maxWidth: '100%',
              objectFit: 'contain',
              borderRadius: '10px',
              border: '1px solid var(--border-hairline)',
            }}
          />

          <button
            type="button"
            aria-label="Next image"
            onClick={() => onChangeIndex((index + 1) % items.length)}
            style={{
              position: 'absolute',
              right: '0.5rem',
              zIndex: 5,
              width: '44px',
              height: '44px',
              borderRadius: '999px',
              background: 'rgba(9,9,11,0.75)',
              border: '1px solid rgba(244,241,234,0.25)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.9rem 1.25rem',
            borderRadius: '12px',
            border: '1px solid var(--border-hairline)',
            background: 'var(--bg-charcoal)',
          }}
        >
          <div>
            <div className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
              {current.category} · Frame {String(index + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.5rem',
                marginTop: '0.2rem',
              }}
            >
              {current.title}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
            <span
              className="mono-meta"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Camera size={14} style={{ color: 'var(--accent-amber)' }} /> {current.camera}
            </span>
            <span
              className="mono-meta"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <MapPin size={14} style={{ color: 'var(--accent-amber)' }} /> {current.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
