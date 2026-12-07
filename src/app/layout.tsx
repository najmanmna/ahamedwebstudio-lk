import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

// ── FONTS ────────────────────────────────────────────────────────────────────
// Self-hosted Latin variable fonts (from Google Fonts) in src/fonts. Loading
// them through next/font/google made builds fail intermittently when Google
// served font URLs Turbopack can't parse.
// One family for the whole site: Archivo (variable weight 100–900, width 62–125%).
// Headings use its expanded width (font-stretch in globals.css), body text the
// normal width, so the site has two voices from a single file.
const archivo = localFont({
  src: "../fonts/archivo-latin-var.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

// ── METADATA ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: "Ahamed Web Studio | Web Design & Development Studio in Sri Lanka",
    template: "%s | Ahamed Web Studio",
  },
  description:
    "Design and development studio in Colombo. We plan, design and build online stores, business websites and custom platforms that grow your business, for clients in Sri Lanka and abroad.",
  keywords: [
    "web design sri lanka",
    "website design colombo",
    "e-commerce sri lanka",
    "web developer sri lanka",
    "online store sri lanka",
    "website colombo",
    "ahamed web studio",
    "web development company sri lanka",
    "white label web development",
    "ecommerce website development sri lanka",
    "web design company colombo",
    "custom web application development",
  ],
  applicationName: "Ahamed Web Studio",
  category: "technology",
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
    title: "Ahamed Web Studio | Websites that grow businesses",
    description:
      "Websites and platforms, engineered to grow your business. Online stores, business websites and custom platforms, from Colombo to clients worldwide.",
    images: [
      {
        url: "/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Ahamed Web Studio: we build websites that grow businesses. Elvyn Store shown on desktop and phone.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahamed Web Studio | Websites that grow businesses",
    description:
      "Websites and platforms, engineered to grow your business. From Colombo to clients worldwide.",
    images: ["/og-home.jpg"],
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
      className={`${archivo.variable}`}
    >
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}