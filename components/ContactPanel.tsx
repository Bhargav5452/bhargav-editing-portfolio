import { contact, whatsappLink } from '@/lib/data';
import Reveal from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/Icons';

export default function ContactPanel() {
  return (
    <section id="contact" className="m-wrap m-contact">
      <Reveal>
        <h2 className="m-h2">Have footage? Let&apos;s talk.</h2>
        <p className="m-body">Tell me what you make and how often you post.</p>
        <div className="m-ctas">
          <a className="m-btn" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp me
          </a>
          <a className="m-link" href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </Reveal>
      <footer className="m-footer">
        <span>© 2026 Bhargava Nandan</span>
        <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
      </footer>
    </section>
  );
}
