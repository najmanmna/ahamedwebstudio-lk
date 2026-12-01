import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

// ── FONTS ────────────────────────────────────────────────────────────────────
// Self-hosted Latin variable fonts (from Google Fonts) in src/fonts. Loading
// them through next/font/google made builds fail intermittently when Google
// served font URLs Turbopack can't parse.
const playfair = localFont({
  src: "../fonts/playfair-display-latin-var.woff2",
  weight: "400 700",
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const dmSans = localFont({
  src: "../fonts/dm-sans-latin-var.woff2",
  weight: "300 500",
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

// ── METADATA ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: "Ahamed Web Studio | Professional Websites for Sri Lankan Businesses",
    template: "%s | Ahamed Web Studio",
  },
  description:
    "We build fast, modern, professional websites for Sri Lankan businesses: e-commerce stores, portfolios, and business sites. Based in Colombo. Talk to us on WhatsApp.",
  keywords: [
    "web design sri lanka",
    "website design colombo",
    "e-commerce sri lanka",
    "web developer sri lanka",
    "online store sri lanka",
    "website colombo",
    "ahamed web studio",
  ],
  authors: [{ name: "Ahamed Najman", url: "https://www.ahamedwebstudio.lk" }],
  creator: "Ahamed Web Studio",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "48x48" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png?v=2", sizes: "180x180" }],
  },
  metadataBase: new URL("https://www.ahamedwebstudio.lk"),
  alternates: {
    canonical: "https://www.ahamedwebstudio.lk",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "https://www.ahamedwebstudio.lk",
    siteName: "Ahamed Web Studio",
    title: "Ahamed Web Studio | Professional Websites for Sri Lankan Businesses",
    description:
      "Finally. A website you'll actually be proud of. International design quality at Sri Lankan prices. Talk to us on WhatsApp.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ahamed Web Studio: Professional Websites for Sri Lankan Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahamed Web Studio | Professional Websites for Sri Lankan Businesses",
    description:
      "Finally. A website you'll actually be proud of. International design quality at Sri Lankan prices.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF9F6",
};

// ── LAYOUT ───────────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable}`}
    >
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}