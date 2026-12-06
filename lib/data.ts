// All site content lives here. Edit this file to change text, reels or contact details.

export const brand = {
  name: 'Bhargava Nandan',
  tagline: 'Reel editing studio · Hyderabad',
  portrait: '/figma/bhargava-portrait.png',
};

export const contact = {
  email: 'bhargavanandan5@gmail.com',
  phoneDisplay: '+91 93927 08841',
  whatsapp: '919392708841',
  whatsappText: "Hi Bhargav, I saw your reels portfolio and want to talk about editing for my channel.",
};

export const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`;

export type Reel = {
  slug: string;
  title: string;
  client: string;
  role: string;
};

// Talking-head reels: 9:16, files in /public/videos/<slug>.mp4 and /public/posters/<slug>.jpg
export const reels: Reel[] = [
  { slug: 'what_is_cancer', title: 'What is cancer?', client: 'Dr. Apoorva Kulkarni', role: 'Radiation Oncologist' },
  { slug: 'benign_malignant', title: 'Benign vs malignant', client: 'Dr. Apoorva Kulkarni', role: 'Radiation Oncologist' },
  { slug: 'passion_hardwork', title: 'Passion vs hard work', client: 'Manoj', role: 'MetaMind Institute' },
  { slug: 'cough', title: 'When is a cough serious?', client: 'Dr. Apoorva Kulkarni', role: 'Radiation Oncologist' },
  { slug: 'gut_health', title: 'Gut health', client: 'Manoj', role: 'MetaMind Institute' },
  { slug: 'weight_loss', title: 'Weight loss', client: 'Dr. Apoorva Kulkarni', role: 'Radiation Oncologist' },
];

export const included = [
  { title: 'Hook-first cut', text: 'Pauses, retakes and slow parts removed so the first 3 seconds hold attention.' },
  { title: 'Captions that read well', text: 'Clean animated captions in Telugu, Tenglish or English, placed so they never cover your face.' },
  { title: 'B-roll & graphics', text: 'Visuals, text cards and simple motion graphics that explain what you are saying.' },
  { title: 'Sound design & music', text: 'Mixed voice, subtle music and sound effects that keep the pace up.' },
  { title: 'Ready to post', text: '1080p vertical export for Instagram Reels, YouTube Shorts and WhatsApp.' },
  { title: 'Two revision rounds', text: 'Tell us what to change and we fix it, twice, at no extra cost.' },
];

export const steps = [
  { title: 'Send your raw footage', text: 'Record on your phone and share the clips on WhatsApp or Google Drive.' },
  { title: 'We edit', text: 'You get the first cut back in 2–3 days.' },
  { title: 'Review and post', text: 'Ask for changes, approve, and post.' },
];

// Wider brand & event work (16:9)
export const brandWork = [
  { slug: 'linkspace', title: 'Linkspace Design', text: 'Brand content for an interior design studio.' },
  { slug: 'motion-graphics', title: 'Motion graphics', text: 'Animated titles and explainer graphics.' },
  { slug: 'tedx', title: 'TEDx VBIT', text: 'Event highlight film.' },
];

export const about = `I'm Bhargav, a video editor in Hyderabad. I edit talking-head reels for doctors, coaches and educators, so experts can post consistently without learning editing. You record, and we turn it into reels people actually watch to the end.`;
