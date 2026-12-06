'use client';

import { useEffect, useRef, useState } from 'react';
import { process } from '@/lib/data';

// "How it works" as an editing timeline. The playhead follows your scroll and lights up each clip it passes.
export default function TimelineProcess() {
  const ref = useRef<HTMLElement | null>(null);
  const [p, setP] = useState(0); // 0..1

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setP(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the section top reaches 75% of the screen, ends when its bottom reaches 55%
      const start = vh * 0.75;
      const end = vh * 0.55;
      const total = r.height + (start - end);
      const v = (start - r.top) / total;
      setP(Math.max(0, Math.min(1, v)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const n = process.length;
  const seconds = Math.round(p * 75);
  const tc = `00:00:${String(Math.floor(seconds / 1)).padStart(2, '0')}:${String(Math.floor((p * 75 * 24) % 24)).padStart(2, '0')}`;

  return (
    <section ref={ref} className="v2-wrap v2-section" aria-labelledby="process-title">
      <div className="v2-panel">
        <div className="v2-panel-bar">
          <span>Timeline: How it works</span>
          <span className="v2-tc">{tc}</span>
        </div>
        <div className="v2-panel-body">
          <h2 id="process-title" className="v2-h2">How we work together</h2>
          <div className="v2-timeline">
            <div className="v2-ruler" aria-hidden>
              {Array.from({ length: 21 }).map((_, i) => <span key={i} className={i % 5 === 0 ? 'major' : ''} />)}
            </div>
            <div className="v2-tracks">
              {process.map((s, i) => {
                const from = i / n;
                const to = (i + 1) / n;
                const lit = p >= from + 0.02;
                const fill = Math.max(0, Math.min(1, (p - from) / (to - from)));
                return (
                  <div key={s.title} className={`v2-track ${lit ? 'is-lit' : ''}`}>
                    <span className={`v2-track-label ${s.track.startsWith('A') ? 'audio' : ''}`}>{s.track}</span>
                    <div className="v2-lane">
                      <div className="v2-lane-clip" style={{ left: `${from * 100}%`, width: `${100 / n}%` }}>
                        <span className="v2-lane-fill" style={{ transform: `scaleX(${fill})` }} />
                      </div>
                      <div className="v2-step">
                        <span className="v2-step-n">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <h3>{s.title}</h3>
                          <p>{s.text}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="v2-playhead" style={{ left: `calc(var(--label-w) + (100% - var(--label-w)) * ${p})` }} aria-hidden>
                <span className="v2-playhead-cap" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
