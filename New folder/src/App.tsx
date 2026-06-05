import React, { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatsBar from "./components/StatsBar";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import TestimonialsCarousel from "./components/TestimonialsCarousel";
import AppointmentCTA from "./components/AppointmentCTA";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* 1. ANIMATED CLINICAL LOADING SCREEN */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* Main page layout wrapper */}
      <div className={`min-h-screen bg-white selection:bg-primary/25 selection:text-primary transition-opacity duration-700 ${
        loading ? "opacity-0 overflow-hidden h-screen" : "opacity-100"
      }`}>
        
        {/* 2. STICKY GLASSMORPHIC HEADLINES NAVER */}
        <Navbar />

        <main>
          {/* 3. HERO PRESENTATION BLOCK WITH TYPING LABELS */}
          <HeroSection />

          {/* 4. STATISTICS COUNTER HIGHLIGHTS */}
          <StatsBar />

          {/* 5. PHYSICAL HISTORY & MISSION CORIDORS */}
          <AboutSection />

          {/* 6. PRIMARY MENTAL TREATMENTS GRID */}
          <ServicesSection />

          {/* 7. WHY CLINICAL CHOICE US CHANNELS */}
          <WhyChooseUs />

          {/* 8. TESTIMONIAL METRIC BROCCOLIS */}
          <TestimonialsCarousel />

          {/* 9. SPEED TELEPHONE CTA CHANNELS */}
          <AppointmentCTA />

          {/* 10. PHYSICAL MAP EMBED & CLINICAL BOOKER */}
          <ContactSection />
        </main>

        {/* 11. BRANDED LOGISTICS GLOWING FOOTER */}
        <Footer />

        {/* 12. FLOATING CONTROL UTILITY TRAY (Fixed Speed Dals) */}
        <div className="fixed bottom-6 right-6 z-45 flex flex-col items-center gap-3.5">
          
          {/* Permanent Floating Call target (Phone Pulsator) */}
          <a
            href="tel:01724866160"
            aria-label="Call emergency psychiatrist support lines"
            className="w-12 h-12 rounded-full bg-[#0A6E8A] text-white flex items-center justify-center shadow-lg hover:shadow-[#0A6E8A]/50 hover:scale-110 active:scale-95 transition-all duration-300 group relative cursor-pointer"
          >
            <i className="fa-solid fa-phone text-base group-hover:rotate-12"></i>
            {/* Tooltip */}
            <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-900/90 text-white text-[10px] uppercase font-bold tracking-wider py-1.5 px-3.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
              Call DMH Help Desk
            </span>
          </a>

          {/* Scroll back to ceiling */}
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              aria-label="Scroll back layout to top"
              className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 text-white flex items-center justify-center shadow-lg hover:bg-slate-800 hover:scale-110 active:scale-95 transition-all duration-300 group relative cursor-pointer"
            >
              <i className="fa-solid fa-chevron-up text-sm animate-bounce"></i>
              {/* Tooltip */}
              <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-900/90 text-white text-[10px] uppercase font-bold tracking-wider py-1.5 px-3.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
                Scroll To Top
              </span>
            </button>
          )}

        </div>

      </div>
    </>
  );
}
