import React, { useEffect, useState, useRef } from "react";

export default function StatsBar() {
  const [rating, setRating] = useState(0);
  const [reviews, setReviews] = useState(0);
  const [confidential, setConfidential] = useState(0);
  const [psychiatrists, setPsychiatrists] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    // Fast count tickers
    const rateGoal = 4.7;
    const reviewGoal = 13;
    const confGoal = 100;
    const psychGoal = 6; // Expert team members

    const duration = 1500; // ms
    const intervals = 30; // steps
    const stepTime = duration / intervals;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= intervals) {
        setRating(rateGoal);
        setReviews(reviewGoal);
        setConfidential(confGoal);
        setPsychiatrists(psychGoal);
        clearInterval(timer);
      } else {
        const progress = currentStep / intervals;
        setRating(parseFloat((rateGoal * progress).toFixed(1)));
        setReviews(Math.floor(reviewGoal * progress));
        setConfidential(Math.floor(confGoal * progress));
        setPsychiatrists(Math.floor(psychGoal * progress));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasAnimated]);

  const stats = [
    {
      value: `${rating}★`,
      label: "Patient Rating",
      icon: "fa-solid fa-star-sharp-half-stroke",
      color: "text-amber-500",
      desc: "Based on local ratings",
    },
    {
      value: `${reviews}+`,
      label: "Verified Reviews",
      icon: "fa-solid fa-comments-quote",
      color: "text-primary",
      desc: "Genuine feedback",
    },
    {
      value: `${confidential}%`,
      label: "Confidentiality",
      icon: "fa-solid fa-shield-halved",
      color: "text-emerald-500",
      desc: "Private medical data",
    },
    {
      value: `${psychiatrists}+`,
      label: "Expert Consultants",
      icon: "fa-solid fa-user-doctor",
      color: "text-secondary",
      desc: "Qualified psychiatric staff",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="bg-bg-light border-y border-[#E2E8F0]/80 py-8 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 text-center">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center p-4 rounded-2xl bg-white/60 hover:bg-white border border-transparent hover:border-slate-100 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-50 mb-3">
                <i className={`${stat.icon} ${stat.color} text-xl md:text-2xl`}></i>
              </div>
              <span className="text-3xl md:text-4xl font-serif font-extrabold text-[#2C3E50] tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm font-semibold text-[#2C3E50]/90 uppercase font-accent tracking-widest mt-1">
                {stat.label}
              </span>
              <span className="text-[10px] text-slate-400 font-sans mt-0.5">
                {stat.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
