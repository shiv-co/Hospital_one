import Footer from "../components/Footer";
import FloatingWhatsAppButton from "../components/FloatingWhatsAppButton";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AppointmentSection from "../sections/AppointmentSection";
import DoctorSection from "../sections/DoctorSection";
import HeroSection from "../sections/HeroSection";
import MapSection from "../sections/MapSection";
import ServicesSection from "../sections/ServicesSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import TrustIndicators from "../sections/TrustIndicators";
import WhyChooseUsSection from "../sections/WhyChooseUsSection";
import PageCta from "../components/PageCta";

function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const pathToSection = {
      "/": "home",
      "/about": "about",
      "/services": "services",
      "/appointment": "appointment",
      "/contact": "contact",
    };

    const sectionId = pathToSection[location.pathname] || location.hash.replace("#", "");

    if (!sectionId) {
      return;
    }

    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <Reveal>
          <TrustIndicators />
        </Reveal>
        <Reveal>
          <DoctorSection />
        </Reveal>
        <Reveal>
          <ServicesSection />
        </Reveal>
        <Reveal>
          <WhyChooseUsSection />
        </Reveal>
        <Reveal>
          <AppointmentSection />
        </Reveal>
        <Reveal>
          <TestimonialsSection />
        </Reveal>
        <Reveal>
          <MapSection />
        </Reveal>
        <PageCta />
      </main>
      <FloatingWhatsAppButton />
      <Footer />
    </div>
  );
}

export default HomePage;
