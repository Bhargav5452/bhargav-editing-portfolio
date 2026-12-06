import Image from 'next/image';
import ReelCard from '@/components/ReelCard';
import LoopVideo from '@/components/LoopVideo';
import { about, brand, brandWork, contact, included, reels, steps, whatsappLink } from '@/lib/data';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function WhatsAppButton({ label = 'Chat on WhatsApp', light = false }: { label?: string; light?: boolean }) {
  return (
    <a className={`btn ${light ? 'btn-light' : ''}`} href={whatsappLink} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon /> {label}
    </a>
  );
}

export default function Page() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="logo">{brand.name}</a>
          <a className="nav-cta" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <p className="eyebrow">{brand.tagline}</p>
          <h1>Talking-head reels that people watch to the end.</h1>
          <p className="lead">
            We edit short-form reels for doctors, coaches and educators in Telugu, Tenglish and English.
            You record on your phone. We send back reels ready to post.
          </p>
          <div className="hero-ctas">
            <WhatsAppButton />
            <a className="btn btn-ghost" href="#work">See the reels</a>
          </div>
        </section>

        <section id="work" className="section wrap">
          <div className="section-head">
            <h2>Recent reels</h2>
            <p>Tap a reel to play it with sound.</p>
          </div>
          <div className="reel-grid">
            {reels.map((r) => <ReelCard key={r.slug} reel={r} />)}
          </div>
        </section>

        <section className="section wrap">
          <div className="section-head">
            <h2>What you get in every reel</h2>
          </div>
          <div className="cards">
            {included.map((i) => (
              <div className="card" key={i.title}>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section wrap">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <ol className="steps">
            {steps.map((s, n) => (
              <li key={s.title}>
                <span className="step-n">{n + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section wrap">
          <div className="section-head">
            <h2>Brand & event work</h2>
          </div>
          <div className="wide-grid">
            {brandWork.map((b) => (
              <figure className="wide" key={b.slug}>
                <div className="wide-frame"><LoopVideo slug={b.slug} /></div>
                <figcaption>
                  <strong>{b.title}</strong>
                  <span>{b.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section wrap about">
          <Image src={brand.portrait} alt={brand.name} width={160} height={160} className="portrait" loading="eager" />
          <div>
            <h2>Who's behind the edits</h2>
            <p>{about}</p>
          </div>
        </section>

        <section className="cta-band">
          <div className="wrap">
            <h2>Want reels like these for your channel?</h2>
            <p>Send a message with what you make and how often you post. We reply the same day.</p>
            <WhatsAppButton label="Message us on WhatsApp" light />
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={`tel:${contact.phoneDisplay.replace(/\s/g, '')}`}>{contact.phoneDisplay}</a>
      </footer>

      <a className="float-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon />
      </a>
    </>
  );
}
