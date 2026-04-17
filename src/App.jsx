import React, { useRef } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TrustedCompaniesSection from "./components/TrustedCompaniesSection";
import HelpSection from "./components/HelpSection";
import LatestWorkSection from "./components/LatestWorkSection";
import MeetTheTeamSection from "./components/MeetTheTeamSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

const App = () => {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const workRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-sans">
      <Navbar
        scrollToSection={scrollToSection}
        refs={{ heroRef, servicesRef, workRef, contactRef }}
      />

      {/* Sections */}
      <div ref={heroRef}>
        <HeroSection />
      </div>
      <TrustedCompaniesSection />
      <div ref={servicesRef}>
        <HelpSection />
      </div>
      <div ref={workRef}>
        <LatestWorkSection />
      </div>
      <MeetTheTeamSection />
      <div ref={contactRef}>
        <ContactSection />
      </div>

      <FooterSection
        scrollToSection={scrollToSection}
        refs={{ heroRef, servicesRef, workRef, contactRef }}
      />
    </div>
  );
};

export default App;
