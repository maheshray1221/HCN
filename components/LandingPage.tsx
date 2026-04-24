import React from "react";
import HeroSection from "./HeroSection";
import WhatWeOffer from "./WhatWeOffer";
import PricingSection from "./PricingSection";
import ConnectivityRevolution from "./ConnectivityRevolution";
import BeyondConnectivity from "./ServiceCard";
import StatsBanner from "./StateSection";
import Testimonials from "./Testimonials";
import ContactSection from "./ContactSection";
import FeedbackNumbers from "./FeedbackNumbers";
import GetInTouch from "./GetInTouch";
import FaqSection from "./FAQ";
import AboutSection from "./About";

function LandingPage() {
  return (
    <div>
      <HeroSection />
      <AboutSection/>
      <WhatWeOffer />
      <PricingSection />
      <FeedbackNumbers />
      <ConnectivityRevolution />
      <BeyondConnectivity />
      <Testimonials />
      <GetInTouch />
      <ContactSection />
      <FaqSection/>
      <StatsBanner />
    </div>
  );
}

export default LandingPage;
