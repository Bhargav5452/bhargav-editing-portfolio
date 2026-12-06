import Image from 'next/image';
import HeroMonitor from '@/components/HeroMonitor';
import PortfolioVideo from '@/components/PortfolioVideo';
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
        <div className="m-intro-grid">
        <Reveal>
          <p className="m-eyebrow">{profile.role}</p>
          <h1 className="m-h1">{profile.headline}</h1>
        </Reveal>
        <Reveal delay={100}>
          <p className="m-lead">{profile.intro}</p>
          <div className="m-ctas">
            <a className="m-btn" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp me
            </a>
            <a className="m-link" href="#reels">See my work</a>
          </div>
        </Reveal>
        </div>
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
      <section className="m-wrap m-section m-mobile-only">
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

      {/* Brand, motion & event work — desktop: original full-width sections */}
      <div className="m-desktop-only m-original-work">
      <section className="bg-white flex flex-col items-start overflow-hidden relative shrink-0 w-full" data-name="Work sections">
        
        {/* Animated Work For heading section (Node 21:3, responsive height) */}
        <div className="bg-white flex h-auto min-h-[80px] lg:h-[109px] items-center justify-center overflow-hidden pb-3 lg:pb-[8px] pt-4 lg:pt-[32px] relative shrink-0 w-full">
          <div className="work-for-figma-animated flex gap-3 sm:gap-[18px] h-auto lg:h-[73px] items-center relative shrink-0 cursor-default">
            <p
              className="text-[#1a1a1a] text-[32px] sm:text-[42px] lg:text-[52px] leading-tight lg:leading-[64px] not-italic relative shrink-0 whitespace-nowrap"
              style={{ fontFamily: "'Arvo', serif" }}
            >
              Work For
            </p>
            <div className="relative shrink-0 size-[48px] sm:size-[60px] lg:size-[72px]">
              <Image
                src="/figma/linkspace-logo.png"
                alt="Linkspace"
                width={72}
                height={72}
                className="object-contain size-full"
              />
            </div>
          </div>
        </div>

        {/* Video 1: Node 26:18 Portfolio video section (responsive height: 280px on phone, 740px on desktop) */}
        <div className="bg-white w-full h-[280px] sm:h-[480px] md:h-[620px] lg:h-[740px] overflow-hidden relative shrink-0">
          <PortfolioVideo
            src="/videos/linkspace.mp4"
            poster="/posters/linkspace.jpg"
            className="w-full h-full object-cover block"
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          4. MOTION GRAPHICS SECTION (Node 33:2)
          VIDEO 2: motion graphics portfolio.mp4
          Figma layout: Full width, ZERO padding, ZERO border radius
          AUTOPLAY VIDEO with zero browser default playback chrome
          ══════════════════════════════════════════════════════ */}
      <section className="w-full flex flex-col items-center">
        
        {/* Banner with exact Figma typewriter animation (Node 33:2, responsive height) */}
        <div className="bg-[#ebecef] h-[80px] sm:h-[96px] lg:h-[112.8px] overflow-hidden relative shrink-0 w-full flex items-center justify-center">
          <FigmaTypewriter
            text="Motion Graphics"
            className="text-[#1a1d23] text-[clamp(32px,6.8vw,76.8px)] leading-[80px] sm:leading-[96px] lg:leading-[112.8px] font-normal tracking-tight"
            style={{ fontFamily: "'Rokkitt', serif" }}
          />
        </div>

        {/* Video 2: Node 40:353 aspect-[1920/1080] w-full (ZERO padding, ZERO radius, AUTOPLAY) */}
        <div className="aspect-[1920/1080] relative shrink-0 w-full bg-black">
          <PortfolioVideo
            src="/videos/motion-graphics.mp4"
            poster="/posters/motion-graphics.jpg"
            className="w-full h-full object-cover block"
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          5. TEDX SECTION (Node 37:314 / 42:516)
          VIDEO 3: TedxVBIT Glimpse Final.mp4 (AUTOPLAY)
          Figma layout: White background, 20px rounded card, 1282px max-width, padding
          ══════════════════════════════════════════════════════ */}
      <section className="bg-[#fefefe] h-auto lg:h-[792px] overflow-hidden relative shrink-0 w-full flex items-center justify-center py-6 sm:py-10 lg:py-[48px] px-3 sm:px-6">
        <div className="w-full max-w-[1282px] h-auto max-h-[721px] rounded-[14px] sm:rounded-[20px] overflow-hidden shadow-2xl bg-black">
          <PortfolioVideo
            src="/videos/tedx.mp4"
            poster="/posters/tedx.jpg"
            className="w-full h-full object-contain block mx-auto bg-black"
          />
        </div>
      </section>
      </div>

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
