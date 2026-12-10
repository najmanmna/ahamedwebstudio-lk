import React from 'react';

import Hero from "@/components/Hero";
import FeaturedCase from '@/components/FeaturedCase';
import Work from '@/components/Work';
import Services from '@/components/Services';
import PrayerStopFeature from '@/components/PrayerStopFeature';
import Approach from '@/components/Approach';
import About from '@/components/About';
import GoogleReviews from '@/components/GoogleReviews';
import CTA from '@/components/Cta';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OfferBar from '@/components/offer/OfferBar';
import OfferPopup from '@/components/offer/OfferPopup';

export default function Page() {
  return (
    // --banner-h: the Year-End Offer bar adds 40px above the nav; Hero pads for it.
    <div style={{ "--banner-h": "40px" } as React.CSSProperties}>
      <Navbar banner={<OfferBar />} />
      <Hero />
      <FeaturedCase />
      <Work />
      <Services />
      <PrayerStopFeature />
      <Approach />
      <About />
      <GoogleReviews />
      <CTA />
      <Footer />
      <OfferPopup />
    </div>
  );
}
