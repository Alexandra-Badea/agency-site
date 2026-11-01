import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./globals.css";

// The headline font is tiny and preloaded; waiting for it (instead of swapping) keeps the opening from jumping
const archivoBlack = localFont({
  src: "./fonts/archivo-black.woff2",
  variable: "--font-archivo-black",
  weight: "400",
  display: "block",
  fallback: ["Arial Black", "Arial", "sans-serif"],
});

const instrument = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

// Only the client posters use this one: their names are fitted by changing the font's width
const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  preload: false,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
});

// Vercel sets this on every deployment, so links in social previews point at the live site
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

const description =
  "A design studio in Berlin making identities, campaigns and websites for independents. Nova Studio is made up; the site is a portfolio piece by Pages by Alexa.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Nova Studio · We build brands that move culture", template: "%s · Nova Studio" },
  description,
  openGraph: { type: "website", siteName: "Nova Studio", title: "Nova Studio · We build brands that move culture", description },
  twitter: { card: "summary_large_image" },
  // A made-up studio shouldn't turn up in search results
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior lets Next.js turn smooth scrolling off while it changes pages
    <html lang="en" data-scroll-behavior="smooth" className={`${archivoBlack.variable} ${instrument.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
