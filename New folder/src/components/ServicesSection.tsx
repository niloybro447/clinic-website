import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ServiceItem {
  icon: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  color: string;
  bulletPoints: string[];
}

export default function ServicesSection() {
  const [activeModal, setActiveModal] = useState<ServiceItem | null>(null);

  const services: ServiceItem[] = [
    {
      icon: "fa-solid fa-brain-circuit",
      title: "Psychiatric Consultation",
      shortDesc: "Comprehensive mental wellness evaluations, medical diagnosis, and symptom management by expert psychiatrists.",
      fullDesc: "Our specialist modern psychiatrists conduct highly professional clinical examinations of intellectual, behavioral, and cognitive patterns. This consultation maps genetic conditions, chemical imbalances, and lifestyle triggers.",
      color: "border-primary text-primary bg-sky-50/50",
      bulletPoints: ["Pharmacotherapy management", "Chemical imbalance mapping", "Evidence-guided clinical reporting", "Long-term wellness tracking"],
    },
    {
      icon: "fa-solid fa-comments",
      title: "Counseling & Therapy",
      shortDesc: "One-on-one personal therapeutic sessions mapping behavioral patterns and cultivating powerful emotional resilience.",
      fullDesc: "Talk therapy is your safe, entirely confidential space for self-healing. Guided by elite clinical therapists, sessions use modern psychotherapy modules such as Cognitive Behavioral Therapy (CBT) and Dialectical Behavior Therapy (DBT).",
      color: "border-secondary text-secondary bg-indigo-50/50",
      bulletPoints: ["Cognitive Behavioral Therapy (CBT)", "Individual trauma counseling", "Self-esteem development", "Root emotional trigger analysis"],
    },
    {
      icon: "fa-solid fa-bed",
      title: "Sleep Disorder Treatment",
      shortDesc: "Clinically addressing insomnia, disrupted REM cycles, sleep apnea, and chronic restlessness with proven therapies.",
      fullDesc: "Restorative sleep is the cornerstone of mental resilience. We address sleep paralysis, nightmares, and chronic insomnia by combining psychological sleep hygiene techniques, cognitive therapy, and targeted medical assistance.",
      color: "border-accent text-accent bg-emerald-50/50",
      bulletPoints: ["CBT for Insomnia (CBT-I)", "REM cycle optimization", "Stress-related sleep coaching", "Non-addictive clinical relief"],
    },
    {
      icon: "fa-solid fa-face-frown-slight",
      title: "Anxiety & Depression Care",
      shortDesc: "Compassionate, structured clinical approaches to recovering light, hope, and drive from chronic worry or sadness.",
      fullDesc: "Overcome dark, looping thoughts, fatigue, panic attacks, and severe persistent depressive episodes. Our custom approach combines neuro-analysis, medicinal tracking, and support systems to naturally stabilize mood hormones.",
      color: "border-pink-500 text-pink-500 bg-pink-50/50",
      bulletPoints: ["Panic attack crisis coaching", "Depression stabilization", "Somatic breathing integration", "Ongoing psychiatric evaluation"],
    },
    {
      icon: "fa-solid fa-spa",
      title: "Stress Management",
      shortDesc: "Cultivating adaptive coping mechanisms to tackle high-pressure lifestyle demands, burnout, and sensory overload.",
      fullDesc: "Constant stress can paralyze cognitive functions and compromise physical health. We train you in nervous system regulations, meditation exercises, mindfulness, and practical workplace boundaries.",
      color: "border-amber-500 text-amber-500 bg-amber-50/30",
      bulletPoints: ["Burnout recovery counseling", "Vagus nerve stimulation techniques", "Time management optimization", "Mindfulness training loops"],
    },
    {
      icon: "fa-solid fa-people-roof",
      title: "Family & Relationship Therapy",
      shortDesc: "Nurturing mutual understanding, rebuilding trust, and resolving communication deadlocks inside core family circles.",
      fullDesc: "Relationships are complex. We assist couples and families in safe dialogue. We resolve unaddressed resentment, intergenerational parenting gaps, conflict management, and domestic stress patterns.",
      color: "border-violet-500 text-violet-500 bg-violet-50/50",
      bulletPoints: ["Couples mediation panels", "Parent-child communication bridges", "Attachment style reviews", "Shared grief counseling"],
    },
  ];

  const handleConsultLink = () => {
    setActiveModal(null);
    const element = document.getElementById("contact");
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
    <section id="services" className="py-20 md:py-28 bg-bg-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title area */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] font-accent uppercase tracking-widest text-primary font-bold bg-sky-50 px-3 py-1.5 rounded-full inline-block">
            Clinical Procedures
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-text-dark tracking-tight mt-3">
            Our Mental Health Services
          </h2>
          <p className="text-sm text-slate-500 font-sans mt-3">
            State-of-the-art mental health and psychiatric consultation utilizing safe, modern medical practices.
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group bg-white rounded-2xl p-6.5 hover:-translate-y-2 border border-slate-100 hover:border-transparent hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Icon Badge */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 transition-all duration-300 border border-transparent group-hover:scale-110 ${service.color}`}>
                  <i className={service.icon}></i>
                </div>

                <h3 className="text-lg font-serif font-bold text-text-dark group-hover:text-primary transition-colors mb-3">
                  {service.title}
                </h3>

                <p className="text-xs text-[#2C3E50]/75 leading-relaxed font-sans mb-6">
                  {service.shortDesc}
                </p>
              </div>

              {/* Dynamic Action Trigger */}
              <button
                onClick={() => setActiveModal(service)}
                className="inline-flex items-center gap-1.5 text-xs font-accent tracking-wider font-bold uppercase text-primary hover:text-secondary group/btn cursor-pointer w-fit mt-auto"
              >
                <span>Learn More</span>
                <i className="fa-solid fa-arrow-right text-[10px] transform group-hover/btn:translate-x-1 transition-transform"></i>
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Learn More Detail Modal popup */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop blurring filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 overflow-hidden border border-slate-100 z-10"
            >
              {/* Close Hotkey */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center"
              >
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>

              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${activeModal.color}`}>
                  <i className={activeModal.icon}></i>
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-text-dark leading-none">
                    {activeModal.title}
                  </h3>
                  <span className="text-[9px] uppercase font-accent font-bold tracking-widest text-[#7B68EE]">
                    DHM Department
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 font-accent">
                  Care Overview
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans mb-5">
                  {activeModal.fullDesc}
                </p>

                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5 font-accent">
                  Treatment Inclusions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {activeModal.bulletPoints.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <i className="fa-solid fa-badge-check text-accent text-sm"></i>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action row */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-accent text-slate-400">
                  <i className="fa-solid fa-lock text-emerald-500 mr-1"></i>
                  Strict confidential session
                </span>
                <button
                  onClick={handleConsultLink}
                  className="px-5 py-2.5 rounded-xl text-white font-semibold text-xs uppercase bg-primary hover:bg-secondary tracking-widest cursor-pointer shadow-md transition-colors"
                >
                  Consult Department
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
