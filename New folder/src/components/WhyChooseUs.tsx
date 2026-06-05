import React from "react";
import { motion } from "motion/react";

interface PillarItem {
  icon: string;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
}

export default function WhyChooseUs() {
  const pillars: PillarItem[] = [
    {
      icon: "fa-solid fa-user-doctor-hair",
      title: "Expert Clinical Team",
      description: "Our board-qualified psychiatrists and professional therapists in Dhaka undergo constant research reviews to offer the gold-standard in neuro-cognitive psychiatry.",
      bgColor: "bg-teal-50",
      textColor: "text-[#0A6E8A]",
    },
    {
      icon: "fa-solid fa-user-shield",
      title: "Confidentiality & Security",
      description: "Your session recordings, diagnostics, status reports, and payment details are strictly enclosed in encrypted servers. No details are ever shared without explicit consent.",
      bgColor: "bg-indigo-50",
      textColor: "text-[#7B68EE]",
    },
    {
      icon: "fa-solid fa-hands-holding-heart",
      title: "Compassionate Approach",
      description: "We lead first with empathetic listing and understanding. Mental illness is structural; our clinicians cultivate a warm, judgment-free ecosystem to assist your rehabilitation.",
      bgColor: "bg-emerald-50",
      textColor: "text-[#4CAF82]",
    },
    {
      icon: "fa-solid fa-map-location-dot",
      title: "Convenient City Location",
      description: "Centrally positioned in Road 3 Mukti Niketan with reliable commercial elevator access (Elevator 1207). Visiting our physical office is easy, highly safe, and accessible.",
      bgColor: "bg-sky-50",
      textColor: "text-sky-600",
    },
    {
      icon: "fa-solid fa-wallet",
      title: "Affordable & Fair Pricing",
      description: "Care should not be a luxury. Dhaka Mental Hospital maintains affordable diagnostic consultations and session structures so everyone can seek the attention they need.",
      bgColor: "bg-amber-50",
      textColor: "text-amber-500",
    },
    {
      icon: "fa-solid fa-square-poll-vertical",
      title: "Proven Healing Results",
      description: "Boasting an active ⭐ 4.7 stars rating across verified patients. Our patient rehabilitation curves trace outstanding improvements across long-term therapy plans.",
      bgColor: "bg-pink-50",
      textColor: "text-pink-500",
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-28 bg-[#FFFFFF] relative overflow-hidden">
      
      {/* Decorative SVG background curve or waves */}
      <div className="absolute inset-0 z-0 opacity-4 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-primary/10">
          <circle cx="90" cy="10" r="25" />
          <circle cx="10" cy="80" r="30" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title area */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] font-accent uppercase tracking-widest text-secondary font-bold bg-indigo-50 px-3 py-1.5 rounded-full inline-block">
            Key Distinctions
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-text-dark tracking-tight mt-3">
            Why Choose Dhaka Mental Hospital?
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Alternate Column/Alternate Row Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="group flex flex-col p-6 rounded-2xl bg-white hover:bg-bg-light/40 border border-slate-100 hover:border-slate-200/50 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon Container with active pulse glow */}
              <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl mb-5 group-hover:scale-110 transition-transform">
                {/* Pulsing ring behind the icon */}
                <div className={`absolute inset-0 rounded-2xl opacity-15 animate-ping group-hover:block hidden ${pillar.bgColor}`}></div>
                <div className={`absolute inset-0 rounded-2xl ${pillar.bgColor}`}></div>
                <i className={`${pillar.icon} ${pillar.textColor} text-2xl relative z-10`}></i>
              </div>

              <h3 className="text-lg font-serif font-bold text-text-dark group-hover:text-primary transition-colors">
                {pillar.title}
              </h3>

              <p className="mt-3 text-xs md:text-[13px] text-slate-500 font-sans leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Feature highlighted bottom summary banner */}
        <div className="mt-16 bg-gradient-to-r from-[#0A6E8A]/5 via-[#7B68EE]/5 to-[#4CAF82]/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <i className="fa-solid fa-award text-xl"></i>
            </div>
            <div>
              <h4 className="font-serif font-bold text-[#2C3E50]">Trusted Clinical Standards</h4>
              <p className="text-xs text-slate-400">Committed to clinical excellence under legal health guidelines in Bangladesh</p>
            </div>
          </div>
          <button
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) {
                window.scrollTo({
                  top: element.offsetTop - 80,
                  behavior: "smooth"
                });
              }
            }}
            className="px-6 py-3 rounded-xl bg-white text-primary hover:bg-primary hover:text-white border border-primary/20 hover:border-transparent font-semibold text-xs tracking-wider uppercase transition-all shadow-xs cursor-pointer"
          >
            Request Doctor Availability
          </button>
        </div>

      </div>
    </section>
  );
}
