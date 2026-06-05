import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Why Us", id: "why-us" },
    { name: "Reviews", id: "reviews" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Toggle scrolled class
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current visible section for state highlight
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const element = document.getElementById(link.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "glass-nav py-3.5 shadow-md border-b border-light/50"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo area */}
            <div
              onClick={() => scrollToSection("home")}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-sm group-hover:scale-105 transition-transform">
                <i className="fa-solid fa-brain-circuit text-lg"></i>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl md:text-2xl text-primary tracking-tight leading-none">
                  DMH
                </span>
                <span className="text-[10px] font-accent uppercase tracking-widest text-[#2C3E50]/70 font-semibold leading-none mt-1">
                  Dhaka Mental Hospital
                </span>
              </div>
            </div>

            {/* Desktop Navigation links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative py-1 text-sm font-medium tracking-wide font-sans transition-colors duration-200 cursor-pointer ${
                    activeSection === link.id
                      ? "text-primary"
                      : "text-text-dark hover:text-primary"
                  }`}
                >
                  {link.name}
                  {/* Smooth active underline bar */}
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* "Call Now" Glowing Action Widget */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href="tel:01724866160"
                id="call-now-btn"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs font-semibold tracking-wider uppercase bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/20 hover:shadow-primary/35 hover:-translate-y-0.5 hover:scale-105 transition-all duration-300 relative group animate-pulse-slow"
              >
                <i className="fa-solid fa-phone-volume group-hover:animate-bounce"></i>
                <span>Call Now: 01724866160</span>
              </a>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-text-dark hover:text-primary focus:outline-none p-1"
                aria-label="Toggle navigation menu"
              >
                <i
                  className={`fa-solid ${
                    isMobileMenuOpen ? "fa-xmark" : "fa-bars-staggered"
                  } text-2xl transition-all`}
                ></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-slate-100"
            >
              <div className="px-5 pt-3 pb-6 space-y-3 shadow-inner">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`block w-full text-left px-3 py-2.5 rounded-xl text-base font-medium transition-colors ${
                      activeSection === link.id
                        ? "bg-primary/5 text-primary border-l-4 border-primary font-semibold"
                        : "text-[#2C3E50]/80 hover:bg-slate-50 hover:text-primary"
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
                
                {/* Mobile Call CTA */}
                <div className="pt-2">
                  <a
                    href="tel:01724866160"
                    className="flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-md"
                  >
                    <i className="fa-solid fa-phone-shake"></i>
                    <span>Call DMH: 01724866160</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
