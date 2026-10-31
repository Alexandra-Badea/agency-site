import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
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
  title: { default: "Nova Studio · Small companies, loud brands", template: "%s · Nova Studio" },
  description,
  openGraph: { type: "website", siteName: "Nova Studio", title: "Nova Studio · Small companies, loud brands", description },
  twitter: { card: "summary_large_image" },
  // A made-up studio shouldn't turn up in search results
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#eeeeea",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
