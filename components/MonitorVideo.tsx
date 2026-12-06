'use client';

import { useEffect, useRef, useState } from 'react';

// A 16:9 video inside a Premiere-style "Program" monitor. Plays muted while on screen; tap toggles sound.
export default function MonitorVideo({ slug, title, type, note }: { slug: string; title: string; type: string; note: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState('00:00:00');

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.3 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const onTime = () => {
    const v = ref.current;
    if (!v) return;
    const t = v.currentTime;
    const mm = String(Math.floor(t / 60)).padStart(2, '0');
    const ss = String(Math.floor(t % 60)).padStart(2, '0');
    const ff = String(Math.floor((t % 1) * 24)).padStart(2, '0');
    setTime(`${mm}:${ss}:${ff}`);
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <figure className="v2-monitor">
      <div className="v2-panel-bar">
        <span>Program: {title}</span>
        <span className="v2-rec" aria-hidden />
      </div>
      <button type="button" className="v2-monitor-screen" onClick={toggleSound} aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}>
        <video
          ref={ref}
          src={`/videos/${slug}.mp4`}
          poster={`/posters/${slug}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          onTimeUpdate={onTime}
        />
        <span className="v2-sound">{muted ? 'Tap for sound' : 'Sound on'}</span>
      </button>
      <figcaption className="v2-monitor-bar">
        <span className="v2-tc">{time}</span>
        <span className="v2-monitor-title">
          <strong>{title}</strong>
          <span className="v2-muted">{type} · {note}</span>
        </span>
      </figcaption>
    </figure>
  );
}
