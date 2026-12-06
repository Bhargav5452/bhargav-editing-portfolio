'use client';

import { useEffect, useRef, useState } from 'react';

// 16:9 video that plays muted while on screen. Tap toggles sound.
export default function FilmVideo({ slug, title }: { slug: string; title: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      className="m-film-frame"
      onClick={() => {
        const v = ref.current;
        if (!v) return;
        v.muted = !v.muted;
        setMuted(v.muted);
        v.play().catch(() => {});
      }}
      aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
    >
      <video ref={ref} src={`/videos/${slug}.mp4`} poster={`/posters/${slug}.jpg`} muted loop playsInline preload="none" />
      <span className="m-sound">{muted ? 'Sound off' : 'Sound on'}</span>
    </button>
  );
}
