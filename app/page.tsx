import HeroMonitor from '@/components/HeroMonitor';
import ReelBin from '@/components/ReelBin';
import FilmVideo from '@/components/FilmVideo';
import ContactPanel from '@/components/ContactPanel';
import FigmaTypewriter from '@/components/FigmaTypewriter';
import Reveal from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/Icons';
import { clients, films, profile, steps, whatsappLink } from '@/lib/data';

export default function PortfolioPage() {
  return (
    <div className="m-page">
      {/* Hero — Premiere Pro monitor artwork (unchanged) */}
      <section className="w-full flex justify-center pt-6 sm:pt-12 lg:pt-[64px] pb-6 sm:pb-[32px] px-4">
        <HeroMonitor />
      </section>

      {/* Intro */}
      <section className="m-wrap m-intro">
        <Reveal>
          <p className="m-eyebrow">{profile.role}</p>
          <h1 className="m-h1">{profile.headline}</h1>
          <p className="m-lead">{profile.intro}</p>
          <div className="m-ctas">
            <a className="m-btn" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp me
            </a>
            <a className="m-link" href="#reels">See my work</a>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <p className="m-clients">
            <span>Worked with</span> {clients.join('  ·  ')}
          </p>
        </Reveal>
      </section>

      {/* Reels */}
      <section id="reels" className="m-wrap m-section">
        <Reveal>
          <h2 className="m-h2">Reels</h2>
        </Reveal>
        <Reveal delay={100}>
          <ReelBin />
        </Reveal>
      </section>

      {/* Brand, motion & event work */}
      <section className="m-wrap m-section">
        <Reveal>
          <h2 className="m-h2">Brand & motion</h2>
        </Reveal>
        <div className="m-films">
          {films.map((f, i) => (
            <Reveal key={f.slug} delay={i * 100}>
              <figure className="m-film">
                <FilmVideo slug={f.slug} title={f.title} />
                <figcaption>
                  <span className="m-cap-title">{f.title}</span>
                  <span className="m-cap-sub">{f.type}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="m-wrap m-section">
        <Reveal>
          <h2 className="m-h2">How it works</h2>
        </Reveal>
        <ol className="m-steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100}>
              <span className="m-step-n">0{i + 1}</span>
              <h3 className="m-h3">{s.title}</h3>
              <p className="m-body">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Let's Work Together banner (from the original design) */}
      <div className="m-banner">
        <FigmaTypewriter text="Let's Work Together" className="m-banner-text" style={{ fontFamily: "'Rokkitt', serif" }} />
      </div>

      <ContactPanel />

      <a className="m-float-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp me">
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
