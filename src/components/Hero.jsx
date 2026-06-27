import { courseData } from "../data/courseData";

export default function Hero() {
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
    <section id="hero" className="relative overflow-hidden bg-radial from-slate-50 to-slate-100 pt-12 lg:py-12 border-b border-slate-200/60">
      <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-brand-amber/5 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-brand-red/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-amber/25 bg-brand-amber-light px-3.5 py-1.5 text-xs font-semibold text-brand-red shadow-sm animate-pulse mb-6">
              <span className="flex h-2 w-2 rounded-full bg-brand-red-light" />
              ⚡ Register by {courseData.deadline} (Batch starts {courseData.startDate}!)
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-dark leading-tight mb-6">
              Become an Expert in <span className="text-brand-red">Contract Drafting</span> & Freelancing
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
              {courseData.subHeadline} Learn what takes years of law practice in just 6 months, directly from legal tech developers and corporate experts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 w-full mb-8 max-w-2xl">
              {courseData.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <svg className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={handleScrollToPricing}
                className="inline-flex items-center justify-center rounded-xl bg-brand-red px-6 py-3.5 text-base font-bold text-white shadow-md transition duration-300 hover:bg-brand-red-light hover:shadow-lg active:scale-98 cursor-pointer"
              >
                Enroll Now (Save 58%)
              </button>
              <a
                href="https://cdn.lawctopus.com/wp-content/uploads/2025/12/CDN-Expert-Level-_-6-Months-_-Course-Outline-and-Structure.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition duration-300 hover:bg-slate-50 hover:text-slate-900 active:scale-98"
              >
                <svg className="mr-2 h-5 w-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Syllabus Outline
              </a>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200/80 w-full grid grid-cols-2 sm:grid-cols-4 gap-6">
              {courseData.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-brand-dark">{stat.value}</span>
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-slide-up">
            <div className="relative w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl lg:shadow-2xl">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-6">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs font-semibold text-slate-400">LLS_Contract_Dashboard.app</span>
              </div>

              <div className="mb-6 rounded-xl bg-slate-50 p-4 border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Upwork Freelance Earnings</span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-2xs font-extrabold text-emerald-800 uppercase tracking-wide">Top Rated</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-brand-dark">$2,450.00</span>
                  <span className="text-xs font-bold text-emerald-600">+$620.00 this month</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-slate-700">Contract Portfolio Status</span>
                  <span className="text-xs font-semibold text-brand-red bg-red-50 px-2 py-0.5 rounded-full">10 / 10 Evaluated</span>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between rounded-lg border border-slate-100 p-2.5 text-xs hover:bg-slate-50 transition-colors">
                    <span className="font-semibold text-slate-700">1. Software Licensing Agreement</span>
                    <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">Feedback Passed</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-slate-100 p-2.5 text-xs hover:bg-slate-50 transition-colors">
                    <span className="font-semibold text-slate-700">2. Shareholders Agreement (SHA)</span>
                    <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">Feedback Passed</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-slate-100 p-2.5 text-xs hover:bg-slate-50 transition-colors">
                    <span className="font-semibold text-slate-700">3. Cross-Border Service Agreement</span>
                    <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">Grading Pending</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-amber-400">
                    {"★★★★★".split("").map((star, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                  <span className="text-2xs font-bold text-slate-400">Upwork Client Review</span>
                </div>
                <p className="text-xs italic text-slate-600 leading-relaxed">
                  "Exceeded expectations! The contract drafted had zero ambiguities, especially on the IP protection clause. Will hire again!"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
