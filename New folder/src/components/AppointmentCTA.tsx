import React from "react";
import { motion } from "motion/react";

export default function AppointmentCTA() {
  const whatsappNumber = "8801724866160"; // Bangladesh country prefix + number
  const messageText = encodeURIComponent("Hello Dhaka Mental Hospital (DMH), I would like to learn more about your psychiatric services and book an appointment.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${messageText}`;

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-r from-primary via-primary/95 to-secondary text-white overflow-hidden shadow-inner">
      {/* Decorative ambient visual circles */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <div className="absolute top-0 left-10 w-80 h-80 rounded-full bg-white/20 blur-2xl"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 rounded-full bg-white/25 blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        
        {/* Animated Icon badge */}
        <motion.div
          initial={{ scale: 0.9 }}
          whileInView={{ scale: [0.9, 1.05, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 border border-white/20 shadow-md animate-pulse-slow"
        >
          <i className="fa-solid fa-heart-pulse text-2xl text-accent"></i>
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight">
          Ready to Take the First Step?
        </h2>

        <p className="mt-4 text-sm md:text-lg text-white/85 max-w-xl mx-auto font-sans leading-relaxed">
          Contact Dhaka Mental Hospital today — your journey to clarity, peace of mind, and mental wellness starts here. We are completely confidential.
        </p>

        {/* Buttons layout with call pulse */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 max-w-md mx-auto">
          
          {/* Pulsating Call Direct Dial target */}
          <a
            href="tel:01724866160"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4.5 rounded-2xl bg-white text-primary font-bold text-sm tracking-wide uppercase hover:bg-emerald-50 hover:text-emerald-700 hover:scale-103 shadow-xl shadow-slate-900/10 cursor-pointer animate-pulse-slow transition-all duration-300"
          >
            <i className="fa-solid fa-phone-volume text-base animate-bounce"></i>
            <span>Call: 01724866160</span>
          </a>

          {/* Green WhatsApp link */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4.5 rounded-2xl bg-[#25D366] text-white font-bold text-sm tracking-wide uppercase hover:bg-[#20ba59] hover:scale-103 shadow-xl shadow-slate-900/10 cursor-pointer transition-all duration-300"
          >
            <i className="fa-brands fa-whatsapp text-lg"></i>
            <span>Chat on WhatsApp</span>
          </a>

        </div>

        {/* Sub-note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-white/70 font-accent uppercase tracking-widest font-bold">
          <i className="fa-solid fa-lock text-accent"></i>
          <span>100% Secure & HIPAA Compliant Session Rules</span>
        </div>

      </div>
    </section>
  );
}
