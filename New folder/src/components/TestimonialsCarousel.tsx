import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Testimonial {
  quote: string;
  author: string;
  tag: string;
  stars: number;
}

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasAnimatedProgress, setHasAnimatedProgress] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const testimonials: Testimonial[] = [
    {
      quote: "Dhaka Mental Hospital saved my family's quality of life. The counseling sessions for depression were extremely patient-focused and handled with complete confidentiality. The therapists are incredibly well-informed.",
      author: "Patient A.R.",
      tag: "Anxiety & Depression Recovery",
      stars: 5,
    },
    {
      quote: "After months of dealing with acute sleep latency issues and chronic nightmares, their Sleep Disorder Treatment program completely synchronized my circadian rhythm. I feel refreshed and active again.",
      author: "Patient M.H.",
      tag: "Sleep Disorder Treatment",
      stars: 5,
    },
    {
      quote: "Excellent psychiatric consultancy on the 4th floor. The commercial lift (Elevator 1207) is reliable, and the waiting lobby is well-spaced and soothing. Their medical approach is highly calculated and modern.",
      author: "Patient S.K.",
      tag: "Psychiatric Consultation",
      stars: 4,
    },
  ];

  useEffect(() => {
    // Sliding interval loop
    const slideTimer = setInterval(() => {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5500);

    return () => clearInterval(slideTimer);
  }, [testimonials.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedProgress) {
          setHasAnimatedProgress(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimatedProgress]);

  // Ratings metric breakdown list
  const ratingMetrics = [
    { stars: 5, count: 10, pct: "75%" },
    { stars: 4, count: 2, pct: "15%" },
    { stars: 3, count: 1, pct: "10%" },
    { stars: 2, count: 0, pct: "0%" },
    { stars: 1, count: 0, pct: "0%" },
  ];

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="py-20 md:py-28 bg-gradient-to-tr from-sky-50/40 via-violet-50/20 to-emerald-50/20 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title branding */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] font-accent uppercase tracking-widest text-[#7B68EE] font-bold bg-indigo-50 px-3 py-1.5 rounded-full inline-block">
            Verified Reviews
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-text-dark tracking-tight mt-3">
            What Our Patients Say
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left panel: General Rating metric breakdown */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6.5 shadow-md border border-slate-100 flex flex-col justify-center">
            
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl font-serif font-extrabold text-[#2C3E50]">
                4.7
              </div>
              <div>
                <div className="flex items-center text-[#FBBF24] text-lg">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star-half-stroke"></i>
                </div>
                <p className="text-xs text-slate-400 mt-1 font-sans">
                  Total 13 Verified Reviews
                </p>
              </div>
            </div>

            {/* Simulated analytics histogram bars */}
            <div className="space-y-3.5">
              {ratingMetrics.map((metric, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-500 w-4">
                    {metric.stars}★
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden relative">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-amber-400 rounded-full"
                      initial={{ width: "0%" }}
                      animate={hasAnimatedProgress ? { width: metric.pct } : { width: "0%" }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    ></motion.div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 w-6 text-right">
                    {metric.count}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 text-center">
              <span className="text-[11px] font-accent uppercase tracking-widest text-[#4CAF82] font-semibold bg-emerald-50 px-3 py-1 rounded-full">
                <i className="fa-solid fa-check-double mr-1.5 animate-pulse"></i>
                100% Genuine Patients Feed
              </span>
            </div>
            
          </div>

          {/* Right panel: Sliding testimonial carousel */}
          <div className="lg:col-span-7 flex flex-col justify-center min-h-[300px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl p-6 md:p-8 shadow-xl border border-white/60 relative"
              >
                {/* Decorative Quote Icon */}
                <span className="absolute -top-4 left-6 text-primary/10 text-7xl font-serif select-none pointer-events-none">
                  “
                </span>

                <div className="flex items-center text-[#FBBF24] mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <i
                      key={i}
                      className={`${
                        i < testimonials[currentIndex].stars
                          ? "fa-solid fa-star"
                          : "fa-regular fa-star"
                      } text-sm mr-1`}
                    ></i>
                  ))}
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded ml-2 font-accent">
                    {testimonials[currentIndex].tag}
                  </span>
                </div>

                <p className="text-sm md:text-base text-text-dark font-sans leading-relaxed italic">
                  "{testimonials[currentIndex].quote}"
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200/40 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-[#2C3E50] font-sans">
                      {testimonials[currentIndex].author}
                    </h4>
                    <p className="text-[10px] font-accent uppercase tracking-widest text-slate-400 mt-0.5 font-bold">
                      DHM Clinic Patient
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                    <i className="fa-solid fa-quote-right text-xs"></i>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Dots */}
            <div className="flex items-center justify-center gap-2.5 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === index
                      ? "bg-primary w-6"
                      : "bg-slate-300/60 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to testimonial slide ${index + 1}`}
                ></button>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
