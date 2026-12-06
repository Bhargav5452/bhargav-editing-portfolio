import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://bhargav-editing-portfolio.vercel.app'),
  title: 'Bhargava Nandan — Talking-head reel editing, Hyderabad',
  description:
    'Short-form reel editing for doctors, coaches and educators in Telugu, Tenglish and English. Hook-first cuts, captions, B-roll and sound design.',
  openGraph: {
    title: 'Talking-head reels that people watch to the end',
    description: 'Reel editing for doctors, coaches and educators. Telugu, Tenglish and English.',
    images: ['/posters/what_is_cancer.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f0f10',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
