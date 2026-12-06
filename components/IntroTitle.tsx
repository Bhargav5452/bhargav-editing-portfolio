import { profile, whatsappLink } from '@/lib/data';
import Reveal from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/Icons';

// Name + one-line offer, styled like a lower-third title reveal.
export default function IntroTitle() {
  return (
    <section className="v2-wrap v2-intro">
      <Reveal>
        <div className="v2-lower-third">
          <span className="v2-lt-bar" aria-hidden />
          <div>
            <p className="v2-eyebrow">{profile.role}</p>
            <h1 className="v2-intro-title">{profile.headline}</h1>
          </div>
        </div>
      </Reveal>
      <Reveal delay={120}>
        <p className="v2-intro-text">{profile.intro}</p>
      </Reveal>
      <Reveal delay={220}>
        <div className="v2-ctas">
          <a className="v2-btn v2-btn-primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <a className="v2-btn v2-btn-ghost" href="#work">Watch the work ↓</a>
        </div>
      </Reveal>
    </section>
  );
}
