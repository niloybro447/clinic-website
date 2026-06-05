import React from "react";

export default function Footer() {
  const handleScrollToSegment = (id: string) => {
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

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#084557] text-white pt-16 pb-8 overflow-hidden">
      
      {/* Decorative Wave visual spacer at top */}
      <div className="absolute top-0 left-0 right-0 z-10 w-full overflow-hidden leading-none transform -translate-y-px rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[30px] text-white fill-current">
          <path d="M0,0 C150,90 350,120 600,100 C850,80 1050,110 1200,80 L1200,120 L0,120 Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/10">
          
          {/* Logo Column */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-4">
            <div
              onClick={() => handleScrollToSegment("home")}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white text-primary shadow-md">
                <i className="fa-solid fa-brain-circuit text-base"></i>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-extrabold text-lg md:text-xl text-white tracking-tight leading-none">
                  DMH
                </span>
                <span className="text-[9px] font-accent uppercase tracking-widest text-[#8AE3B5] font-semibold leading-none mt-1">
                  Dhaka Mental Hospital
                </span>
              </div>
            </div>

            <p className="text-xs text-white/70 max-w-sm leading-relaxed font-sans">
              Dhaka Mental Hospital (DMH) is a trusted psychiatric therapy, rehabilitation, and consultation hub offering absolute medical confidentiality and modern brain healthcare practices on the 4th Floor of Mukti Niketan, Dhaka.
            </p>

            {/* Credential Badge */}
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3.5 max-w-xs">
              <div className="text-2xl font-serif font-extrabold text-[#FBBF24]">
                4.7★
              </div>
              <div className="border-l border-white/10 pl-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-white">
                  Verified Patient Ratio
                </p>
                <span className="text-[9px] text-[#8AE3B5] font-sans">
                  Based on 13 Local Reviews
                </span>
              </div>
            </div>
          </div>

          {/* Quick links shortcut column */}
          <div className="lg:col-span-3 flex flex-col space-y-3.5">
            <h4 className="text-xs uppercase font-accent tracking-widest font-bold text-[#8AE3B5]">
              Quick Shortcuts
            </h4>
            <ul className="space-y-2 text-xs md:text-sm text-white/75 font-sans">
              {[
                { label: "Home Base", id: "home" },
                { label: "Our History / Mission", id: "about" },
                { label: "Mental Services", id: "services" },
                { label: "Why Choose Us", id: "why-us" },
                { label: "Patient Reviews", id: "reviews" },
                { label: "Contact & Booking", id: "contact" },
              ].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleScrollToSegment(item.id)}
                    className="hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-chevron-right text-[8px] opacity-40"></i>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact coordinates column */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <h4 className="text-xs uppercase font-accent tracking-widest font-bold text-[#8AE3B5]">
              Contact Coordinates
            </h4>
            <div className="space-y-3 text-xs text-white/80 font-sans">
              <div className="flex items-start gap-3">
                <i className="fa-solid fa-location-dot text-sm text-[#8AE3B5] mt-0.5"></i>
                <p className="leading-relaxed">
                  4th Floor, Mukti Niketan,<br />
                  Road No: 03, House No: 12/Ka/F/A,<br />
                  Elevator 1207, Dhaka
                </p>
              </div>

              <div className="flex items-center gap-3">
                <i className="fa-solid fa-phone text-[#8AE3B5]"></i>
                <a href="tel:01724866160" className="hover:underline">
                  01724866160
                </a>
              </div>

              <div className="flex items-center gap-3">
                <i className="fa-solid fa-compass text-[#8AE3B5]"></i>
                <span>Plus Code: Q9H8+33 Dhaka</span>
              </div>
            </div>

            {/* Social credentials */}
            <div className="flex items-center gap-3.5 pt-2">
              <a
                href="https://facebook.com"
                aria-label="Dhaka Mental Hospital Facebook"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-primary hover:border-transparent transition-all"
              >
                <i className="fa-brands fa-facebook-f text-sm"></i>
              </a>
              <a
                href="https://twitter.com"
                aria-label="Dhaka Mental Hospital Twitter"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-primary hover:border-transparent transition-all"
              >
                <i className="fa-brands fa-x-twitter text-sm"></i>
              </a>
              <a
                href="https://linkedin.com"
                aria-label="Dhaka Mental Hospital LinkedIn"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-primary hover:border-transparent transition-all"
              >
                <i className="fa-brands fa-linkedin-in text-sm"></i>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-white/50 space-y-4 md:space-y-0 font-sans">
          <p>© {currentYear} Dhaka Mental Hospital (DMH). All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer select-none">Privacy Charter</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer select-none">Surgical Disclaimers</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
