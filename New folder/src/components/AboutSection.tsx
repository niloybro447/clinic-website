import React from "react";
import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] font-accent uppercase tracking-widest text-[#7B68EE] font-bold bg-indigo-50 px-3 py-1.5 rounded-full inline-block">
            About Our Institute
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-text-dark tracking-tight mt-3">
            Dhaka Mental Hospital (DMH)
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left illustration with animated border */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative p-2.5 rounded-3xl bg-radial from-violet-100/50 to-sky-100/30 max-w-sm aspect-square w-full"
            >
              {/* Spinning/gradient light animated border halo */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-primary via-secondary to-accent opacity-30 blur-sm animate-pulse-slow"></div>

              <div className="relative z-10 w-full h-full bg-white rounded-2xl flex items-center justify-center p-6 shadow-inner border border-slate-100">
                {/* SVG Illustration representating mind recovery / psychiatric consultation */}
                <svg viewBox="0 0 350 350" className="w-[90%] h-[90%] filter drop-shadow-md">
                  <defs>
                    <radialGradient id="halo" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#4CAF82" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  
                  {/* Backdrop healing sun */}
                  <circle cx="175" cy="150" r="85" fill="url(#halo)" />

                  {/* Two stylized profiles facing each other (Counseling/Interaction) */}
                  {/* Left profile (Psychotherapist) */}
                  <path
                    d="M 120,240 C 120,200 130,175 125,160 C 120,145 130,115 155,115 C 160,115 165,112 165,110 C 165,108 160,105 160,100 C 160,95 168,90 175,90 C 182,90 190,95 190,100 C 190,105 185,108 185,110 C 185,112 190,115 195,115"
                    fill="none"
                    stroke="#0A6E8A"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Hands connecting or holding */}
                  <path d="M 130 200 Q 175 220, 220 200" fill="none" stroke="#7B68EE" strokeWidth="2.5" strokeDasharray="4,4" />

                  {/* Flower blooming at top indicating mental healing & hope */}
                  {/* Stem */}
                  <path d="M 175 190 Q 175 145, 175 130" fill="none" stroke="#4CAF82" strokeWidth="3" strokeLinecap="round" />
                  {/* Leaves */}
                  <path d="M 175 160 Q 160 155, 165 150 C 170 145, 175 155, 175 160 Z" fill="#4CAF82" />
                  <path d="M 175 175 Q 190 170, 185 165 C 180 160, 175 170, 175 175 Z" fill="#4CAF82" />
                  {/* Flower petals */}
                  <circle cx="175" cy="120" r="10" fill="#7B68EE" />
                  <circle cx="163" cy="115" r="8" fill="#0A6E8A" />
                  <circle cx="187" cy="115" r="8" fill="#0A6E8A" />
                  <circle cx="175" cy="106" r="8" fill="#8AE3B5" />
                  <circle cx="175" cy="134" r="8" fill="#4CAF82" />

                  {/* Gentle therapeutic ripple lines */}
                  <circle cx="175" cy="120" r="45" fill="none" stroke="#7B68EE" strokeWidth="1" strokeOpacity="0.15" />
                  <circle cx="175" cy="120" r="70" fill="none" stroke="#0A6E8A" strokeWidth="1" strokeOpacity="0.1" />
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Right description */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl md:text-3xl font-serif font-semibold text-primary tracking-tight">
                About Dhaka Mental Hospital
              </h3>
              
              <p className="mt-4 text-[#2C3E50]/85 text-sm md:text-base leading-relaxed font-sans">
                Dhaka Mental Hospital (DMH) is a premier mental health preservation and treatment facility operating right in the hub of Dhaka. With an active ⭐ <strong>4.7 Stars</strong> rating from verified patients, we strive to make professional clinical psychiatry, therapy, and consultation accessible, highly confidential, and fully supportive.
              </p>

              {/* Mission Statement Block */}
              <div className="mt-6 border-l-4 border-gradient-to-b border-secondary/80 bg-slate-50/70 p-4 rounded-r-xl">
                <p className="text-[#2C3E50]/90 font-serif italic text-base">
                  "Healing minds, restoring hope."
                </p>
                <p className="text-[11px] uppercase font-accent font-bold tracking-wider text-[#7B68EE] mt-1">
                  — The DHM Clinical Pledge
                </p>
              </div>

              {/* Bullet Points Section */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-5.5 h-5.5 rounded-full bg-emerald-50 border border-emerald-200/50 flex items-center justify-center text-emerald-600 mt-1">
                    <i className="fa-solid fa-check text-xs"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#2C3E50]">Professional Staff</h4>
                    <p className="text-xs text-slate-400">Board-certified clinical psychiatrists</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-5.5 h-5.5 rounded-full bg-emerald-50 border border-emerald-200/50 flex items-center justify-center text-emerald-600 mt-1">
                    <i className="fa-solid fa-check text-xs"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#2C3E50]">Confidential Sessions</h4>
                    <p className="text-xs text-slate-400">Locked files & absolute non-disclosure</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-5.5 h-5.5 rounded-full bg-emerald-50 border border-emerald-200/50 flex items-center justify-center text-emerald-600 mt-1">
                    <i className="fa-solid fa-check text-xs"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#2C3E50]">Compassionate Care</h4>
                    <p className="text-xs text-slate-400">Empathy-driven therapeutic sessions</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-5.5 h-5.5 rounded-full bg-emerald-50 border border-emerald-200/50 flex items-center justify-center text-emerald-600 mt-1">
                    <i className="fa-solid fa-check text-xs"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#2C3E50]">Modern Approach</h4>
                    <p className="text-xs text-slate-400">Cognitive & evidence-based modeling</p>
                  </div>
                </div>
              </div>

              {/* Physical details block */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-4 text-xs font-accent uppercase text-slate-500 tracking-wider">
                <div>
                  <span className="font-bold text-slate-800">Address:</span> 4th Floor,Mukti Niketan, Dhaka
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                <div>
                  <span className="font-bold text-slate-800">Elevator:</span> 1207 Available
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
