import HeroMonitor from '@/components/HeroMonitor';
import IntroTitle from '@/components/IntroTitle';
import ClientMarquee from '@/components/ClientMarquee';
import ReelBin from '@/components/ReelBin';
import MonitorVideo from '@/components/MonitorVideo';
import TimelineProcess from '@/components/TimelineProcess';
import Services from '@/components/Services';
import ContactPanel from '@/components/ContactPanel';
import FigmaTypewriter from '@/components/FigmaTypewriter';
import Reveal from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/Icons';
import { featured, whatsappLink } from '@/lib/data';

export default function PortfolioPage() {
  return (
    <div className="v2-page">
      {/* 1. HERO — Premiere Pro monitor artwork (unchanged) */}
      <section className="w-full flex justify-center pt-6 sm:pt-12 lg:pt-[64px] pb-6 sm:pb-[32px] px-4">
        <HeroMonitor />
      </section>

      {/* 2. Name + offer */}
      <IntroTitle />

      {/* 3. Client strip */}
      <ClientMarquee />

      {/* 4. Reels */}
      <ReelBin />

      {/* 5. Brand & event work */}
      <section className="v2-wrap v2-section">
        <Reveal>
          <h2 className="v2-h2 v2-h2-solo">Brand, motion & event work</h2>
        </Reveal>
        <div className="v2-monitors">
          {featured.map((f, i) => (
            <Reveal key={f.slug} delay={i * 100} className={i === 0 ? 'v2-monitor-wide' : ''}>
              <MonitorVideo {...f} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Process timeline */}
      <TimelineProcess />

      {/* 7. Services */}
      <Services />

      {/* 8. Let's Work Together banner (kept from the original design) */}
      <div className="v2-banner">
        <FigmaTypewriter
          text="Let's Work Together"
          className="v2-banner-text"
          style={{ fontFamily: "'Rokkitt', serif" }}
        />
      </div>

      {/* 9. Contact + footer */}
      <ContactPanel />

      {/* Floating WhatsApp button on phones */}
      <a className="v2-float-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
