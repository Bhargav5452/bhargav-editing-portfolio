'use client';

import { useEffect, useRef } from 'react';

// Muted loop that only plays while on screen.
export default function LoopVideo({ slug }: { slug: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={`/videos/${slug}.mp4`}
      poster={`/posters/${slug}.jpg`}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}
