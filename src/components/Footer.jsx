import { courseData } from "../data/courseData";

export default function Footer() {
  const handleScrollToPricing = (e) => {
    e.preventDefault();
    const element = document.getElementById("pricing");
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
    <footer className="relative bg-slate-900 text-white overflow-hidden">
      {/* High-Impact Final Conversion Banner */}
      <div className="bg-brand-red py-16 text-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Abstract circles */}
        <div className="absolute top-0 left-0 h-48 w-48 bg-white/5 rounded-full pointer-events-none -translate-x-12 -translate-y-12" />
        <div className="absolute bottom-0 right-0 h-48 w-48 bg-white/5 rounded-full pointer-events-none translate-x-12 translate-y-12" />

        <div className="mx-auto max-w-4xl relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Ready to Build a High-Income Legal Career?
          </h2>
          <p className="text-sm sm:text-base text-red-100 max-w-2xl mx-auto mt-4 leading-relaxed font-medium">
            Join 20,000+ law students and professionals who have trained with Lawctopus. Master 24+ agreements, draft with expert guidance, and build your Upwork freelancing portfolio.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleScrollToPricing}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-base font-bold text-brand-red shadow-md transition duration-300 hover:bg-slate-50 cursor-pointer hover:shadow-lg active:scale-98"
            >
              Register Now (Save 58%)
            </button>
            <a
              href="https://cdn.lawctopus.com/wp-content/uploads/2025/12/CDN-Expert-Level-_-6-Months-_-Course-Outline-and-Structure.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-white/35 bg-transparent px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Download Course Outline
            </a>
          </div>

          <p className="text-2xs sm:text-xs font-bold text-red-200 mt-6 uppercase tracking-widest">
            ⚠️ Discount Expires {courseData.deadline} | Batch starts {courseData.startDate}
          </p>
        </div>
      </div>

      {/* Main Footer Info */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-800 pb-8">
          
          {/* Logo/Info */}
          <div className="md:col-span-6 space-y-4">
            <img 
              src="/Lawctopus-1.webp" 
              alt="Lawctopus Law School Logo" 
              className="h-10 w-auto object-contain brightness-0 invert" 
            />
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Lawctopus Law School provides warm, practical, and practitioner-led online courses for law students, young lawyers, and legal professionals.
            </p>
          </div>

          {/* Contacts */}
          <div className="md:col-span-6 flex flex-col md:items-end gap-3 text-xs text-slate-400 font-medium">
            <p>
              For course queries:{" "}
              <a href="mailto:courses@lawctopus.com" className="text-brand-amber font-bold hover:underline">
                courses@lawctopus.com
              </a>
            </p>
            <p>
              For support:{" "}
              <a href="mailto:support@lawctopus.com" className="text-brand-amber font-bold hover:underline">
                support@lawctopus.com
              </a>
            </p>
            <p>© {new Date().getFullYear()} Lawctopus Law School. All rights reserved.</p>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-2xs text-slate-500 leading-relaxed text-center font-medium">
          Disclaimer: Lawctopus Law School courses are skill-building and training programs designed to enhance legal execution capabilities. LLS is an independent online learning platform and is not affiliated with the Bar Council of India or any university unless explicitly stated.
        </div>
      </div>
    </footer>
  );
}
