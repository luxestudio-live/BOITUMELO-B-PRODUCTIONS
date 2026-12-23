import type { Metadata, Viewport } from "next";
import { Inter, Cinzel, Arvo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const arvo = Arvo({
  subsets: ["latin"],
  variable: "--font-logo",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://boitumelo-b-productions.theluxestudio.in"),
  title: {
    default: "Home | Boitumelo B Productions",
    template: "%s | Boitumelo B Productions",
  },
  description:
    "Australian creative production studio specialising in cinematic documentary filmmaking, visionary music videos, corporate narratives, and commercial films. Stories worth feeling.",
  applicationName: "BOITUMELO B PRODUCTIONS",
  category: "entertainment",
  classification: "Film and Video Production",
  keywords: [
    "Video production Adelaide",
    "Videographer Northern Adelaide",
    "Business video production Australia",
    "Real estate video production Adelaide",
    "Music video director Adelaide",
    "Event videography South Australia",
    "Boitumelo B Productions",
  ],
  authors: [{ name: "BOITUMELO B PRODUCTIONS", url: "https://boitumelo-b-productions.theluxestudio.in" }],
  creator: "BOITUMELO B PRODUCTIONS",
  publisher: "BOITUMELO B PRODUCTIONS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/icon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon-32x32.png?v=3",
  },
  manifest: "/site.webmanifest?v=3",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://boitumelo-b-productions.theluxestudio.in",
    siteName: "BOITUMELO B PRODUCTIONS",
    title: "BOITUMELO B PRODUCTIONS | Stories Worth Feeling.",
    description:
      "Films that move people. Visuals that move brands. High-craft Australian film and commercial video production.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&h=630&q=85",
        width: 1200,
        height: 630,
        alt: "BOITUMELO B PRODUCTIONS — Cinematic Storytelling Australia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BOITUMELO B PRODUCTIONS | Stories Worth Feeling.",
    description:
      "Australian creative film studio specialising in cinematic documentary, music video, and commercial productions.",
    images: ["https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&h=630&q=85"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "BOITUMELO B PRODUCTIONS",
  description:
    "Australian creative production studio specialising in cinematic documentary filmmaking, visionary music videos, corporate narratives, and commercial films.",
  url: "https://boitumelo-b-productions.theluxestudio.in",
  logo: "https://boitumelo-b-productions.theluxestudio.in/images/logo.png",
  image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&h=630&q=85",
  email: "customersupportbbproductions@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressCountry: "AU",
    addressRegion: "Northern Adelaide, South Australia",
  },
  areaServed: {
    "@type": "Country",
    name: "Australia",
  },
  knowsAbout: [
    "Business Videos",
    "Real Estate Videos",
    "Music Videos",
    "Event Videography",
    "Video Filming & Editing",
  ],
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${cinzel.variable} ${arvo.variable}`}>
      <head>
        <meta name="theme-color" content="#FFFFFF" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[var(--bg)] text-[var(--ink)] selection:bg-[var(--gold)] selection:text-[var(--ink)] antialiased font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

