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

export default function Page() {
  return (
    <div>
      <Navbar />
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
    </div>
  );
}
