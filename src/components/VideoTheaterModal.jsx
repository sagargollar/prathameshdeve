import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

function formatTime(sec) {
  if (!Number.isFinite(sec)) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function VideoTheaterModal({ media, onClose }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
    setPlaying(true);
    setCurrentTime(0);
    setDuration(0);
  }, [media]);

  useEffect(() => {
    if (!media) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!media) return null;

  const isReel = media.type === 'reel';

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const handleSeek = (e) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * duration;
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (v && v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Playing ${media.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="modal-close-btn"
        aria-label="Close video player"
        onClick={onClose}
      >
        <X size={20} />
      </button>

      <div
        style={{
          width: '100%',
          maxWidth: isReel ? '430px' : '1080px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div>
            <div className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
              {isReel ? media.tag : media.category}
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)',
                margin: '0.2rem 0 0',
                fontWeight: 500,
              }}
            >
              {media.title}
            </h3>
          </div>
          <span className="mono-meta">{media.camera || media.gear}</span>
        </div>

        <div
          style={{
            position: 'relative',
            borderRadius: '14px',
            overflow: 'hidden',
            border: '1px solid var(--border-amber)',
            background: '#000',
            aspectRatio: isReel ? '9 / 16' : '16 / 9',
            maxHeight: '72vh',
            marginInline: 'auto',
            width: '100%',
          }}
        >
          <video
            ref={videoRef}
            src={media.videoSrc}
            poster={media.poster}
            autoPlay
            playsInline
            muted={muted}
            onClick={togglePlay}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => {
              setVideoError(true);
              setPlaying(false);
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              cursor: 'pointer',
            }}
          />
          {videoError && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(9,9,11,0.86)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                textAlign: 'center',
                gap: '0.6rem',
              }}
            >
              <span className="mono-meta" style={{ color: 'var(--accent-amber)' }}>
                Video Stream Unavailable
              </span>
              <p style={{ margin: 0, color: 'var(--text-stone)', fontSize: '0.9rem', maxWidth: '34ch' }}>
                Ensure the local <code>Assets/Video_/</code> media folder is present or connect a hosted video CDN URL.
              </p>
            </div>
          )}
        </div>

        {/* Custom Control Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.9rem',
            padding: '0.75rem 1rem',
            borderRadius: '12px',
            border: '1px solid var(--border-hairline)',
            background: 'var(--bg-charcoal)',
          }}
        >
          <button
            type="button"
            aria-label={playing ? 'Pause' : 'Play'}
            onClick={togglePlay}
            style={{ display: 'inline-flex', color: 'var(--accent-amber)' }}
          >
            {playing ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
          </button>

          <span className="mono-meta" style={{ fontSize: '0.68rem', minWidth: '42px' }}>
            {formatTime(currentTime)}
          </span>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Seek timeline"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            onClick={handleSeek}
            style={{
              flex: 1,
              height: '6px',
              borderRadius: '999px',
              background: 'rgba(244,241,234,0.14)',
              cursor: 'pointer',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${duration ? (currentTime / duration) * 100 : 0}%`,
                height: '100%',
                background: 'var(--accent-amber)',
              }}
            />
          </div>

          <span className="mono-meta" style={{ fontSize: '0.68rem', minWidth: '42px' }}>
            {formatTime(duration)}
          </span>

          <button
            type="button"
            aria-label={muted ? 'Unmute' : 'Mute'}
            onClick={toggleMute}
            style={{ display: 'inline-flex' }}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          <button
            type="button"
            aria-label="Fullscreen"
            onClick={handleFullscreen}
            style={{ display: 'inline-flex' }}
          >
            <Maximize size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
