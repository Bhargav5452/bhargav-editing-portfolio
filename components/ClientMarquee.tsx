import { clients } from '@/lib/data';

// Endless scrolling strip of client names.
export default function ClientMarquee() {
  const row = [...clients, ...clients];
  return (
    <section className="v2-marquee" aria-label="Clients">
      <p className="v2-marquee-label">Edited for</p>
      <div className="v2-marquee-track">
        <div className="v2-marquee-inner">
          {[...row, ...row].map((c, i) => (
            <span key={i} className="v2-marquee-item">
              {c}
              <span className="v2-marquee-dot" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
