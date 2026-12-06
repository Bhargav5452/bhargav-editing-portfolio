import type { Metadata, Viewport } from "next";
import "./globals.css";
import LoaderGate from "@/components/LoaderGate";

export const metadata: Metadata = {
  metadataBase: new URL("https://bhargav-editing-portfolio.vercel.app"),
  title: "Bhargava Nandan — Video Editor, Hyderabad",
  description:
    "Talking-head reels, brand films and motion graphics for doctors, coaches and businesses. Telugu, Tenglish and English.",
  openGraph: {
    title: "Bhargava Nandan — I edit reels people watch to the end",
    description: "Talking-head reels, brand films and motion graphics. Hyderabad.",
    images: ["/posters/what_is_cancer.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/tailwind.css" />
      </head>
      <body suppressHydrationWarning>
        <LoaderGate>
          {children}
        </LoaderGate>
      </body>
    </html>
  );
}
