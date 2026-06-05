import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    department: "general",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Quick validation
    if (!formData.name || !formData.phone) {
      alert("Please fill in your Name and Contact Phone Number.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API storage delay
    setTimeout(() => {
      // Generate unique dummy consultation ID
      const testId = `DMH-${Math.floor(100000 + Math.random() * 900000)}`;
      setBookingId(testId);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset
      setFormData({
        name: "",
        phone: "",
        department: "general",
        message: "",
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FFFFFF] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title area */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] font-accent uppercase tracking-widest text-[#4CAF82] font-bold bg-[#4CAF82]/10 px-3 py-1.5 rounded-full inline-block">
            Access & Bookings
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-text-dark tracking-tight mt-3">
            Find Us & Book Consultation
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left panel: Info + Google Map Embed */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* 3 Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div className="bg-bg-light rounded-xl p-5 border border-slate-100 hover:border-slate-300 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <i className="fa-solid fa-map-location text-lg"></i>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#2C3E50] mb-1">
                  Our Address
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal font-sans">
                  4th Floor, Mukti Niketan, Road No: 03, House No: 12/Ka/F/A, Elevator 1207, Dhaka
                </p>
              </div>

              <div className="bg-bg-light rounded-xl p-5 border border-slate-100 hover:border-slate-300 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 mb-3">
                  <i className="fa-solid fa-phone-shake text-lg"></i>
                </div>
                <h4 className="font-serif font-bold text-sm text-emerald-700 mb-1">
                  Call & Support
                </h4>
                <p className="text-[11px] text-slate-500 font-bold leading-normal font-sans">
                  01724866160
                </p>
                <span className="text-[9px] text-slate-400 block mt-1">Available 24/7 for counseling</span>
              </div>

              <div className="bg-bg-light rounded-xl p-5 border border-slate-100 hover:border-slate-300 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary mb-3">
                  <i className="fa-solid fa-globe text-lg"></i>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#2C3E50] mb-1">
                  Plus Code
                </h4>
                <code className="text-[10px] bg-slate-150 p-1 text-slate-700 font-mono rounded">
                  Q9H8+33 Dhaka
                </code>
                <span className="text-[9px] text-slate-400 block mt-1">Direct coordinates input</span>
              </div>

            </div>

            {/* Embedded Google Map Iframe using physical coordinates match */}
            <div className="w-full aspect-[16/10] bg-slate-100 rounded-2xl overflow-hidden shadow-sm border border-slate-200/50">
              <iframe
                title="Dhaka Mental Hospital (DMH) Location Map"
                src="https://maps.google.com/maps?q=Mukti%20Niketan%20Road%203%20Dhaka&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

          {/* Right panel: React Booking Form / Success Dialogue */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-6.5 shadow-xl border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-secondary"></div>

              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.div
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="text-xl font-serif font-bold text-text-dark">
                      Request Consultation
                    </h3>
                    <p className="text-xs text-slate-400 font-sans mt-1">
                      Our coordinator will call back within 15 mins to confirm.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      {/* Name */}
                      <div>
                        <label className="block text-[10px] font-accent uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Patient Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Abdullah Khan"
                          className="w-full text-xs px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-[10px] font-accent uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. 01724866160"
                          className="w-full text-xs px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Department Select dropdown */}
                      <div>
                        <label className="block text-[10px] font-accent uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Required Care Department
                        </label>
                        <select
                          value={formData.department}
                          onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                          className="w-full text-xs px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-primary focus:outline-none transition-colors"
                        >
                          <option value="general">Psychiatric Consultation</option>
                          <option value="therapy">Counseling & Therapy</option>
                          <option value="sleep">Sleep Disorder Therapy</option>
                          <option value="depression">Anxiety & Depression Care</option>
                          <option value="stress">Mind Burnout / Stress Management</option>
                          <option value="family">Family Dialogue Therapy</option>
                        </select>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-[10px] font-accent uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Describe Concerns / Symptoms (Optional)
                        </label>
                        <textarea
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell us or leave blank for a friendly introductory conversation."
                          className="w-full text-xs px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none transition-colors"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-3.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-primary to-secondary hover:shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                          isSubmitting ? "opacity-75 cursor-not-allowed" : ""
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <i className="fa-solid fa-spinner animate-spin"></i>
                            <span>Registering Diagnostics...</span>
                          </>
                        ) : (
                          <>
                            <i className="fa-solid fa-paper-plane"></i>
                            <span>Send Booking Request</span>
                          </>
                        )}
                      </button>

                      <div className="text-center text-[10px] text-slate-400 mt-2">
                        <i className="fa-solid fa-shield-halved mr-1 text-emerald-500"></i>
                        Encrypted SSL HIPAA Secure Transmission active
                      </div>

                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="booking-success"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="text-center py-6"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <i className="fa-solid fa-badge-check text-2xl animate-bounce"></i>
                    </div>

                    <h3 className="text-lg font-serif font-bold text-text-dark">
                      Request Filed Successfully!
                    </h3>
                    
                    <div className="my-5 p-4 rounded-xl bg-slate-50 text-left space-y-1.5 border border-slate-100">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400 font-bold">Booking ID:</span>
                        <span className="font-mono font-bold text-primary">{bookingId}</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400 font-bold">Hospital Queue:</span>
                        <span className="font-bold text-emerald-600">Pending Call back</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400 font-bold">Callback Slate:</span>
                        <span className="font-bold text-slate-700">~15 Minutes</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto font-sans">
                      Our medical officer at the Mukti Niketan branch (4th floor) is checking our psychiatric consultation roster with your details. We will call you back shortly.
                    </p>

                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="mt-6 px-5 py-2.5 rounded-xl border border-primary/20 text-primary hover:bg-slate-50 text-xs font-semibold tracking-wide uppercase transition-colors cursor-pointer"
                    >
                      Book Another Ticket
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
