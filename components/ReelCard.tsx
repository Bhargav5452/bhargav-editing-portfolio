'use client';

import { useRef, useState } from 'react';
import type { Reel } from '@/lib/data';

// Shows a poster; tap plays with sound. Starting one reel pauses any other.
export default function ReelCard({ reel }: { reel: Reel }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      document.querySelectorAll('video[data-reel]').forEach((other) => {
        if (other !== v) (other as HTMLVideoElement).pause();
      });
      v.muted = false;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  return (
    <figure className="reel">
      <button type="button" className="reel-frame" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} ${reel.title}`}>
        <video
          ref={ref}
          data-reel
          src={`/videos/${reel.slug}.mp4`}
          poster={`/posters/${reel.slug}.jpg`}
          preload="none"
          playsInline
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <span className="play" aria-hidden>
            <svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
        )}
      </button>
      <figcaption>
        <strong>{reel.title}</strong>
        <span>{reel.client} · {reel.role}</span>
      </figcaption>
    </figure>
  );
}
