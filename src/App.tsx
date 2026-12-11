/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DecorationStyleItem } from './config/businessConfig';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { DecorationStyles } from './components/DecorationStyles';
import { EventPlanner } from './components/EventPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/WhatsAppButton';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const [plannerStyle, setPlannerStyle] = useState<DecorationStyleItem['key'] | null>(null);
  const [plannerEvent, setPlannerEvent] = useState<string | null>(null);

  useEffect(() => {
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      canonical.setAttribute('href', `${window.location.origin}${window.location.pathname}`);
    }
  }, []);

  const handleSelectServiceForPlanner = (serviceTopic: string) => {
    setPlannerEvent(serviceTopic);
    document.querySelector('#planner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#29221D]">
          <CustomCursor />

          {/* Section 01: Sticky Navigation */}
          <Navbar />

          <main className="flex-1">
            {/* Section 02: Cinematic Hero */}
            <HeroSection />

            {/* Section 03: Occasion Marquee */}
            <MarqueeSection />

            {/* Section 04: About AH Events */}
            <AboutSection />

            {/* Section 05: Event Decoration Services */}
            <ServicesSection onSelectServiceForPlanner={handleSelectServiceForPlanner} />

            {/* Section 06: Signature Decoration Styles */}
            <DecorationStyles onExploreStyle={(key) => setPlannerStyle(key)} />

            {/* Section 07: Plan My Event (5-Step Interactive Planner) */}
            <EventPlanner
              preselectedStyle={plannerStyle}
              preselectedEvent={plannerEvent}
            />

            {/* Section 08: Decoration Portfolio */}
            <PortfolioGallery />

            {/* Section 09: Before & After Transformation */}
            <BeforeAfterSlider />

            {/* Section 10: Why Choose AH Events */}
            <WhyChooseUs />

            {/* Section 11: How It Works */}
            <HowItWorks />

            {/* Section 12: Client Testimonials (Hidden until genuine reviews are added) */}
            <Testimonials />

            {/* Section 13: FAQ */}
            <FAQSection />

            {/* Section 14: Instagram Showcase (Hidden until Instagram account is configured) */}
            <InstagramSection />

            {/* Section 15: Contact & Location */}
            <ContactSection />
          </main>

          {/* Section 16: Premium Footer */}
          <Footer />

          {/* Floating WhatsApp Conversion Widget */}
          <FloatingWhatsApp />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
