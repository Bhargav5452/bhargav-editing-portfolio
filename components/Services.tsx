import { services } from '@/lib/data';
import Reveal from '@/components/Reveal';

// What I do, styled like the "Essential Graphics" panel in the hero.
export default function Services() {
  return (
    <section className="v2-wrap v2-section">
      <div className="v2-panel">
        <div className="v2-panel-bar">
          <span>Essential Graphics: Services</span>
        </div>
        <div className="v2-panel-body">
          <h2 className="v2-h2">What I edit</h2>
          <div className="v2-services">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="v2-service">
                  <span className="v2-service-line" aria-hidden />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
