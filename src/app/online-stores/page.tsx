import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OsHero from "@/components/online-stores/OsHero";
import OsPricing from "@/components/online-stores/OsPricing";
import OsComparison from "@/components/online-stores/OsComparison";
import OsHowOrderingWorks from "@/components/online-stores/OsHowOrderingWorks";
import OsRecentWork from "@/components/online-stores/OsRecentWork";
import OsWhyChooseUs from "@/components/online-stores/OsWhyChooseUs";
import OsFaq from "@/components/online-stores/OsFaq";
import OsFinalCta from "@/components/online-stores/OsFinalCta";

export const metadata: Metadata = {
  title: { absolute: "Online Stores for Growing Businesses | Ahamed Web Studio" },
  description:
    "Custom online stores planned around how you sell: WhatsApp ordering, cart checkout or full e-commerce with online payments. Built in Colombo for growing businesses.",
  alternates: {
    canonical: "https://www.ahamedwebstudio.lk/online-stores",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: "Ahamed Web Studio",
    url: "https://www.ahamedwebstudio.lk/online-stores",
    title: "Online stores that grow with your business",
    description:
      "Custom online stores planned around how you sell, from WhatsApp ordering to full e-commerce. Fully custom design and Sanity CMS.",
    images: [
      {
        url: "/og-online-stores.jpg",
        width: 1200,
        height: 630,
        alt: "Online stores that grow with your business. Elda store shown on desktop and phone.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online stores that grow with your business",
    description:
      "Custom online stores planned around how you sell, from WhatsApp ordering to full e-commerce. Fully custom design and Sanity CMS.",
    images: ["/og-online-stores.jpg"],
  },
};

export default function OnlineStoresPage() {
  return (
    <div>
      <Navbar />
      <OsHero />
      <OsPricing />
      <OsComparison />
      <OsHowOrderingWorks />
      <OsRecentWork />
      <OsWhyChooseUs />
      <OsFaq />
      <OsFinalCta />
      <Footer />
    </div>
  );
}
