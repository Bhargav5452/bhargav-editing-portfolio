// ─────────────────────────────────────────────
//  PORTFOLIO DATA — edit text, reels and contact details here
// ─────────────────────────────────────────────

export const profile = {
  name: 'Bhargava Nandan',
  role: 'Video Editor · Hyderabad',
  headline: 'I edit reels people watch to the end.',
  intro:
    'Talking-head reels, brand films and motion graphics for doctors, coaches and businesses. In Telugu, Tenglish and English.',
};

export const contact = {
  email: 'bhargavanandan5@gmail.com',
  phone: '+91 93927 08841',
  whatsapp: '919392708841',
  whatsappText: "Hi Bhargav, I saw your portfolio and I'd like to talk about editing.",
  location: 'Hyderabad',
};

export const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`;

// Names shown in the scrolling "Edited for" strip
export const clients = ['Dr. Apoorva Kulkarni', 'MetaMind Institute', 'Linkspace Design', 'TEDx VBIT'];

export type ReelCategory = 'Healthcare' | 'Coaching';

export type Reel = {
  slug: string; // /videos/<slug>.mp4 and /posters/<slug>.jpg
  title: string;
  client: string;
  category: ReelCategory;
  duration: string;
};

export const reels: Reel[] = [
  { slug: 'what_is_cancer', title: 'What is cancer?', client: 'Dr. Apoorva Kulkarni', category: 'Healthcare', duration: '01:05' },
  { slug: 'passion_hardwork', title: 'Passion vs hard work', client: 'MetaMind Institute', category: 'Coaching', duration: '01:59' },
  { slug: 'benign_malignant', title: 'Benign vs malignant', client: 'Dr. Apoorva Kulkarni', category: 'Healthcare', duration: '01:05' },
  { slug: 'gut_health', title: 'Your gut is your second brain', client: 'MetaMind Institute', category: 'Coaching', duration: '02:14' },
  { slug: 'cough', title: 'When is a cough serious?', client: 'Dr. Apoorva Kulkarni', category: 'Healthcare', duration: '01:00' },
  { slug: 'weight_loss', title: 'Weight loss without diets', client: 'Dr. Apoorva Kulkarni', category: 'Healthcare', duration: '00:49' },
];

export const reelFilters: Array<'All' | ReelCategory> = ['All', 'Healthcare', 'Coaching'];

// 16:9 work shown in "Program monitor" frames
export const featured = [
  { slug: 'linkspace', title: 'Linkspace Design', type: 'Brand content', note: 'Interior design studio, Hyderabad' },
  { slug: 'motion-graphics', title: 'Motion Graphics', type: 'Motion design', note: 'Animated titles and explainers' },
  { slug: 'tedx', title: 'TEDx VBIT', type: 'Event film', note: 'Event highlight film' },
];

// Process shown on the scroll-driven timeline
export const process = [
  { track: 'V1', title: 'You send footage', text: 'Record on your phone and share it on WhatsApp or Google Drive.' },
  { track: 'V2', title: 'Hook-first cut', text: 'Pauses and retakes go. The first 3 seconds are built to stop the scroll.' },
  { track: 'V3', title: 'Captions & B-roll', text: 'Clean captions that never cover your face, plus visuals that explain what you say.' },
  { track: 'A1', title: 'Sound & music', text: 'Clear voice, subtle music and sound effects that keep the pace up.' },
  { track: 'A2', title: 'Ready to post', text: '1080p vertical export for Reels, Shorts and WhatsApp, with two revision rounds.' },
];

export const services = [
  { title: 'Talking-head reels', text: 'Educational and personal-brand reels for experts who want to post consistently.' },
  { title: 'Motion graphics', text: 'Titles, lower thirds, callouts and explainer animations.' },
  { title: 'Brand & event films', text: 'Highlight films and brand content for businesses and events.' },
  { title: 'Color grading', text: 'Consistent, clean looks that make phone footage feel premium.' },
];
