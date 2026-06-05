import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function HeroSection() {
  const [typedMessage, setTypedMessage] = useState("");
  const fullText = "Your Mental Health Matters — We Are Here to Help.";
  
  useEffect(() => {
    setTypedMessage("");
    const interval = setInterval(() => {
      setTypedMessage((prev) => {
        if (prev.length >= fullText.length) {
          clearInterval(interval);
          return prev;
        }
        return fullText.slice(0, prev.length + 1);
      });
    }, 55);
    return () => clearInterval(interval);
  }, []);

  const handleCTA = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-gradient-to-tr from-slate-50 via-emerald-50/20 to-indigo-50/30"
    >
      {/* Wave BG or Floating Abstract Bubbles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft decorative blur orbs */}
        <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-1/4 right-10 w-80 h-80 rounded-full bg-secondary/15 blur-3xl animate-float-slow" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/3 right-1/4 w-60 h-60 rounded-full bg-accent/8 blur-2xl animate-float-slow" style={{ animationDelay: "4s" }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero text branding */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 shadow-xs border border-primary/10 text-primary font-accent font-semibold text-xs uppercase tracking-widest mb-6"
            >
              <i className="fa-solid fa-seedling text-accent"></i>
              <span>Compassionate Care in Dhaka</span>
            </motion.div>

            {/* Headline with typing cursor */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-text-dark tracking-tight leading-[1.1] min-h-[120px] md:min-h-[140px] lg:min-h-[160px]">
              {typedMessage}
              <span className="inline-block w-1.5 h-8 bg-secondary animate-pulse ml-1 align-middle"></span>
            </h1>

            {/* Sub-headline description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-6 text-base sm:text-lg md:text-xl text-[#2C3E50]/90 leading-relaxed font-sans max-w-2xl"
            >
              Professional mental health care with compassion, confidentiality, and commitment. Explore therapy, clinical counseling, and psychiatric treatments custom tailored for your wellness at Dhaka Mental Hospital.
            </motion.p>

            {/* Actions CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => handleCTA("contact")}
                className="w-full sm:w-auto text-center px-8 py-4 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 hover:scale-102 transition-all cursor-pointer"
              >
                Book an Appointment
              </button>
              <button
                onClick={() => handleCTA("about")}
                className="w-full sm:w-auto text-center px-8 py-4 rounded-xl text-primary font-semibold text-sm border-2 border-primary/25 bg-white/50 hover:bg-white hover:border-primary transition-all shadow-xs cursor-pointer"
              >
                Learn More
              </button>
            </motion.div>

            {/* Core credentials summary */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-accent uppercase tracking-wider text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <i className="fa-solid fa-square-check text-accent text-sm"></i>
                100% Confidential
              </span>
              <span className="flex items-center gap-1.5">
                <i className="fa-solid fa-square-check text-accent text-sm"></i>
                Approved Psychiatrists
              </span>
              <span className="flex items-center gap-1.5">
                <i className="fa-solid fa-square-check text-accent text-sm"></i>
                Elevator Access
              </span>
            </motion.div>
          </div>

          {/* Hero Visual side panel */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative w-full max-w-md aspect-square flex items-center justify-center"
            >
              {/* Spinning/pulsing graphic backdrop */}
              <div className="absolute inset-0 bg-radial from-primary/10 via-secondary/5 to-transparent rounded-full animate-pulse-slow"></div>
              
              {/* Premium Mental Health SVG Illustration Panel */}
              <svg viewBox="0 0 400 400" className="w-[85%] h-[85%] relative z-10 filter drop-shadow-xl">
                <defs>
                  <linearGradient id="illustrationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0A6E8A" />
                    <stop offset="100%" stopColor="#7B68EE" />
                  </linearGradient>
                  <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#E6F2F5" />
                  </linearGradient>
                </defs>
                {/* Background Ring */}
                <circle cx="200" cy="200" r="160" fill="url(#illustrationGrad)" fillOpacity="0.04" stroke="url(#illustrationGrad)" strokeWidth="1" strokeDasharray="5,5" />
                <circle cx="200" cy="200" r="130" fill="none" stroke="#4CAF82" strokeWidth="1.5" strokeOpacity="0.2" />

                {/* Patient Head Profile Shape */}
                <path d="M 170 110 C 130 110, 110 135, 110 175 C 110 210, 120 220, 115 240 C 110 260, 130 300, 170 300 C 190 300, 200 310, 210 320 L 220 320 C 220 290, 230 260, 240 250 C 260 230, 290 195, 290 160 C 290 110, 230 110, 170 110 Z" fill="url(#cloudGrad)" stroke="#E2E8F0" strokeWidth="2" />
                
                {/* Embedded Mind/Brain Tree symbol (represents psychiatric therapy & growth) */}
                {/* Tree Trunk */}
                <path d="M 185 240 Q 185 190, 185 175 C 185 170, 180 160, 175 155 M 185 185 C 195 180, 205 170, 205 160" fill="none" stroke="#0A6E8A" strokeWidth="4.5" strokeLinecap="round" />
                {/* Leaves represent healing / Mint Green color */}
                {/* Cluster 1 */}
                <circle cx="170" cy="145" r="14" fill="#4CAF82" fillOpacity="0.85" />
                {/* Cluster 2 */}
                <circle cx="210" cy="155" r="16" fill="#7B68EE" fillOpacity="0.85" />
                {/* Cluster 3 */}
                <circle cx="188" cy="125" r="20" fill="#0A6E8A" fillOpacity="0.85" />
                {/* Glowing stars */}
                <polygon points="120,130 123,135 129,135 124,139 126,145 120,141 114,145 116,139 111,135 117,135" fill="#FBBF24" />
                <polygon points="260,110 262,113 266,113 263,116 264,120 260,117 256,120 257,116 254,113 258,113" fill="#FBBF24" />
                <polygon points="280,210 281,212 284,212 282,214 283,217 280,215 277,217 278,214 276,212 279,212" fill="#FBBF24" />
              </svg>

              {/* Floating review card */}
              <motion.div
                initial={{ x: 25, y: -25, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute bottom-4 right-2 sm:-right-4 z-20 glass-card rounded-2xl p-4 shadow-xl border border-white/50 max-w-[210px]"
              >
                <div className="flex items-center gap-1 text-[#FBBF24] mb-1.5">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star-half-stroke"></i>
                  <span className="text-xs font-bold text-slate-800 ml-1">4.7</span>
                </div>
                <p className="text-[10px] font-semibold text-slate-700 leading-tight">
                  ⭐ 4.7 Out of 5 Stars
                </p>
                <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-200/50">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#2C3E50]/70">
                    13 Patients
                  </span>
                  <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                    Verified
                  </span>
                </div>
              </motion.div>

              {/* Floating clinical badge on left */}
              <motion.div
                initial={{ x: -25, y: 25, opacity: 0 }}
                animate={{ x: 0, y: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute top-8 -left-4 z-20 bg-white/90 backdrop-blur-md rounded-2xl p-3.5 shadow-lg border border-slate-100 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <i className="fa-solid fa-handshake-angle text-lg"></i>
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#2C3E50]">
                    Elevator 1207
                  </h4>
                  <p className="text-[9px] text-[#2C3E50]/80">
                    Mukti Niketan Road 3
                  </p>
                </div>
              </motion.div>
              
            </motion.div>
          </div>

        </div>
      </div>

      {/* Decorative Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none translate-y-px">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] text-bg-light fill-current">
          <path d="M0,0 C150,90 350,120 600,100 C850,80 1050,110 1200,80 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
