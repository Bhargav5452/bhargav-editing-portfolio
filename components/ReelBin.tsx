'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { reels, reelFilters, type Reel } from '@/lib/data';
import Reveal from '@/components/Reveal';
import { PlayIcon } from '@/components/Icons';

// Reels shown like clips in a Premiere "Project" bin.
// Desktop: hover plays a muted preview. Click/tap opens a full-screen player with sound.
export default function ReelBin() {
  const [filter, setFilter] = useState<(typeof reelFilters)[number]>('All');
  const [open, setOpen] = useState<number | null>(null);
  const list = filter === 'All' ? reels : reels.filter((r) => r.category === filter);

  return (
    <section id="work" className="v2-wrap v2-section">
      <Reveal>
        <div className="v2-panel">
          <div className="v2-panel-bar">
            <span>Project: Selected Reels</span>
            <span className="v2-muted">{list.length} items</span>
          </div>
          <div className="v2-panel-body">
            <div className="v2-head">
              <h2 className="v2-h2">Selected reels</h2>
              <div className="v2-chips" role="tablist" aria-label="Filter reels">
                {reelFilters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={filter === f}
                    className={`v2-chip ${filter === f ? 'is-active' : ''}`}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="v2-reel-grid">
              {list.map((r, i) => (
                <ReelClip key={r.slug} reel={r} index={i} onOpen={() => setOpen(reels.indexOf(r))} />
              ))}
            </div>
            <p className="v2-hint">Tap a reel to watch it with sound.</p>
          </div>
        </div>
      </Reveal>
      {open !== null && <ReelPlayer index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </section>
  );
}

function ReelClip({ reel, index, onOpen }: { reel: Reel; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

  const start = () => {
    const v = ref.current;
    if (!v || !canHover()) return;
    v.muted = true;
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = ref.current;
    if (!v) return;
    v.pause();
  };

  return (
    <figure className="v2-clip" style={{ animationDelay: `${index * 60}ms` }}>
      <button
        type="button"
        className="v2-clip-frame"
        onMouseEnter={start}
        onMouseLeave={stop}
        onFocus={start}
        onBlur={stop}
        onClick={onOpen}
        aria-label={`Watch ${reel.title}`}
      >
        <video
          ref={ref}
          src={`/videos/${reel.slug}.mp4`}
          poster={`/posters/${reel.slug}.jpg`}
          muted
          loop
          playsInline
          preload="none"
        />
        <span className="v2-clip-play" aria-hidden><PlayIcon /></span>
        <span className="v2-clip-tc">{reel.duration}</span>
      </button>
      <figcaption>
        <span className="v2-clip-file">{reel.slug.toUpperCase()}.MP4</span>
        <strong>{reel.title}</strong>
        <span className="v2-muted">{reel.client}</span>
      </figcaption>
    </figure>
  );
}

function ReelPlayer({ index, onClose, onIndex }: { index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const reel = reels[index];
  const go = useCallback((d: number) => onIndex((index + d + reels.length) % reels.length), [index, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, go]);

  return (
    <div className="v2-modal" role="dialog" aria-modal="true" aria-label={reel.title} onClick={onClose}>
      <div className="v2-modal-inner" onClick={(e) => e.stopPropagation()}>
        <video
          key={reel.slug}
          src={`/videos/${reel.slug}.mp4`}
          poster={`/posters/${reel.slug}.jpg`}
          autoPlay
          controls
          playsInline
          className="v2-modal-video"
        />
        <div className="v2-modal-meta">
          <div>
            <strong>{reel.title}</strong>
            <span className="v2-muted">{reel.client} · {reel.category}</span>
          </div>
          <div className="v2-modal-nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous reel">←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next reel">→</button>
          </div>
        </div>
      </div>
      <button type="button" className="v2-modal-close" onClick={onClose} aria-label="Close">✕</button>
    </div>
  );
}
