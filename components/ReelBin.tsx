'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { reels } from '@/lib/data';
import { PlayIcon } from '@/components/Icons';

type Reel = (typeof reels)[number];

// Grid of reels. Desktop: hover plays a muted preview. Click/tap opens a full-screen player with sound.
export default function ReelBin() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="m-reels">
        {reels.map((r, i) => (
          <ReelCard key={r.slug} reel={r} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {open !== null && <ReelPlayer index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  );
}

function ReelCard({ reel, onOpen }: { reel: Reel; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const hover = () => window.matchMedia('(hover: hover)').matches;

  return (
    <figure className="m-reel">
      <button
        type="button"
        className="m-reel-frame"
        onMouseEnter={() => {
          const v = ref.current;
          if (v && hover()) { v.currentTime = 0; v.play().catch(() => {}); }
        }}
        onMouseLeave={() => ref.current?.pause()}
        onClick={onOpen}
        aria-label={`Watch ${reel.title}`}
      >
        <video ref={ref} src={`/videos/${reel.slug}.mp4`} poster={`/posters/${reel.slug}.jpg`} muted loop playsInline preload="none" />
        <span className="m-play" aria-hidden><PlayIcon size={18} /></span>
      </button>
      <figcaption>
        <span className="m-cap-title">{reel.title}</span>
        <span className="m-cap-sub">{reel.client}</span>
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
    <div className="m-modal" role="dialog" aria-modal="true" aria-label={reel.title} onClick={onClose}>
      <div className="m-modal-inner" onClick={(e) => e.stopPropagation()}>
        <video key={reel.slug} src={`/videos/${reel.slug}.mp4`} poster={`/posters/${reel.slug}.jpg`} autoPlay controls playsInline />
        <div className="m-modal-meta">
          <div>
            <span className="m-cap-title">{reel.title}</span>
            <span className="m-cap-sub">{reel.client}</span>
          </div>
          <div className="m-modal-nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous">←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next">→</button>
          </div>
        </div>
      </div>
      <button type="button" className="m-modal-close" onClick={onClose} aria-label="Close">✕</button>
    </div>
  );
}
