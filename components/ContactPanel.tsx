import { contact, whatsappLink } from '@/lib/data';
import Reveal from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/Icons';

export default function ContactPanel() {
  return (
    <section id="contact" className="v2-contact">
      <div className="v2-wrap">
        <Reveal>
          <h2 className="v2-contact-title">Have footage? Let&apos;s make it worth watching.</h2>
          <p className="v2-contact-text">
            Tell me what you make and how often you post. I usually reply the same day.
          </p>
          <div className="v2-ctas">
            <a className="v2-btn v2-btn-primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
            <a className="v2-btn v2-btn-ghost" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </Reveal>
      </div>
      <footer className="v2-wrap v2-footer">
        <span>© 2026 Bhargava Nandan · {contact.location}</span>
        <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
      </footer>
    </section>
  );
}
