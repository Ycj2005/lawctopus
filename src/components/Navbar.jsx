import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.pageYOffset / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for navbar height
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
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-all duration-300">
      {/* Scroll progress bar */}
      <div 
        className="h-1 bg-brand-red transition-all duration-100 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={(e) => handleLinkClick(e, "hero")}>
            <img 
              src="/Lawctopus-1.webp" 
              alt="Lawctopus Law School Logo" 
              className="h-9 w-auto object-contain transition-transform duration-300 hover:scale-102"
            />
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:block">
            <ul className="flex items-center space-x-8">
              <li>
                <a 
                  href="#curriculum" 
                  onClick={(e) => handleLinkClick(e, "curriculum")}
                  className="font-medium text-sm text-slate-600 hover:text-brand-red transition-colors duration-200"
                >
                  Curriculum
                </a>
              </li>
              <li>
                <a 
                  href="#ai-learning" 
                  onClick={(e) => handleLinkClick(e, "ai-learning")}
                  className="font-medium text-sm text-slate-600 hover:text-brand-red transition-colors duration-200"
                >
                  AI Training
                </a>
              </li>
              <li>
                <a 
                  href="#career-support" 
                  onClick={(e) => handleLinkClick(e, "career-support")}
                  className="font-medium text-sm text-slate-600 hover:text-brand-red transition-colors duration-200"
                >
                  Career Cell
                </a>
              </li>
              <li>
                <a 
                  href="#faculty" 
                  onClick={(e) => handleLinkClick(e, "faculty")}
                  className="font-medium text-sm text-slate-600 hover:text-brand-red transition-colors duration-200"
                >
                  Faculty
                </a>
              </li>
              <li>
                <a 
                  href="#pricing" 
                  onClick={(e) => handleLinkClick(e, "pricing")}
                  className="font-medium text-sm text-slate-600 hover:text-brand-red transition-colors duration-200"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a 
                  href="#faqs" 
                  onClick={(e) => handleLinkClick(e, "faqs")}
                  className="font-medium text-sm text-slate-600 hover:text-brand-red transition-colors duration-200"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Action Button */}
          <div className="hidden md:block">
            <button 
              onClick={(e) => handleLinkClick(e, "pricing")}
              className="inline-flex items-center justify-center rounded-lg bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-sm transition duration-300 hover:bg-brand-red-light hover:shadow-md cursor-pointer"
            >
              Enroll Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white" id="mobile-menu">
          <div className="space-y-1 px-4 py-3 pb-4">
            <a
              href="#curriculum"
              onClick={(e) => handleLinkClick(e, "curriculum")}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-red"
            >
              Curriculum
            </a>
            <a
              href="#ai-learning"
              onClick={(e) => handleLinkClick(e, "ai-learning")}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-red"
            >
              AI Training
            </a>
            <a
              href="#career-support"
              onClick={(e) => handleLinkClick(e, "career-support")}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-red"
            >
              Career Cell
            </a>
            <a
              href="#faculty"
              onClick={(e) => handleLinkClick(e, "faculty")}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-red"
            >
              Faculty
            </a>
            <a
              href="#pricing"
              onClick={(e) => handleLinkClick(e, "pricing")}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-red"
            >
              Pricing
            </a>
            <a
              href="#faqs"
              onClick={(e) => handleLinkClick(e, "faqs")}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-red"
            >
              FAQs
            </a>
            <div className="mt-4 px-3">
              <button
                onClick={(e) => handleLinkClick(e, "pricing")}
                className="w-full inline-flex items-center justify-center rounded-lg bg-brand-red py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-brand-red-light cursor-pointer"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
