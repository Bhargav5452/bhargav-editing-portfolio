// ─────────────────────────────────────────────
//  PORTFOLIO DATA — edit text, videos and contact details here
// ─────────────────────────────────────────────

export const profile = {
  name: 'Bhargava Nandan',
  role: 'Video Editor, Hyderabad',
  headline: 'I edit reels people watch to the end.',
  intro: 'Short-form reels, brand films and motion graphics for creators and businesses.',
};

export const contact = {
  email: 'bhargavanandan5@gmail.com',
  phone: '+91 93927 08841',
  whatsapp: '919392708841',
  whatsappText: "Hi Bhargav, I saw your portfolio and I'd like to talk about editing.",
};

export const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`;

export const clients = ['Dr. Apoorva Kulkarni', 'MetaMind Institute', 'Linkspace Design', 'TEDx VBIT'];

// Vertical reels: /videos/<slug>.mp4 and /posters/<slug>.jpg
export const reels = [
  { slug: 'what_is_cancer', title: 'What is cancer?', client: 'Dr. Apoorva Kulkarni' },
  { slug: 'passion_hardwork', title: 'Passion vs hard work', client: 'MetaMind Institute' },
  { slug: 'benign_malignant', title: 'Benign vs malignant', client: 'Dr. Apoorva Kulkarni' },
  { slug: 'gut_health', title: 'Your second brain', client: 'MetaMind Institute' },
  { slug: 'cough', title: 'When is a cough serious?', client: 'Dr. Apoorva Kulkarni' },
  { slug: 'weight_loss', title: 'Weight loss', client: 'Dr. Apoorva Kulkarni' },
];

// Horizontal work
export const films = [
  { slug: 'linkspace', title: 'Linkspace Design', type: 'Brand content' },
  { slug: 'motion-graphics', title: 'Motion graphics', type: 'Titles & explainers' },
  { slug: 'tedx', title: 'TEDx VBIT', type: 'Event film' },
];

export const steps = [
  { title: 'Send your footage', text: 'Share raw clips on WhatsApp or Google Drive.' },
  { title: 'I edit', text: 'Hook, captions, B-roll, sound and music.' },
  { title: 'Review and post', text: 'Request changes, approve, and post.' },
];
