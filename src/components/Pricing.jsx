import { courseData } from "../data/courseData";

const comparisonRows = [
  { label: "Goal", courseA: "Begin to master contract drafting", courseB: "Become an expert in contract drafting + start earning money as a freelancer" },
  { label: "Course Duration", courseA: "2 Months", courseB: "6 Months" },
  { label: "Total Number of Live Classes", courseA: "8 Classes", courseB: "55 Classes" },
  { label: "Price", courseA: "Rs. 7,999", courseB: "Rs. 24,999 (was Rs. 60,000)" },
  { label: "Live Lectures Schedule", courseA: "Weekly live lectures", courseB: "Weekly live lectures for first 2 months; 7-8 live sessions per month for next 4 months" },
  { label: "Compulsory Assignments", courseA: "2 Assignments", courseB: "17 Assignments (10 contract drafting + 7 freelance/CV)" },
  { label: "Faculty Feedback", courseA: "Standard grades", courseB: "Individualized line-by-line faculty redlines & commentary" },
  { label: "Reading Modules Size", courseA: "202 Pages", courseB: "800 Pages (202 Course A + 485 Course B + 113 Negotiation)" },
  { label: "Recorded Lectures", courseA: "8 Hours 38 Mins", courseB: "32 Hours 3 Mins" },
  { label: "Live Instruction Hours", courseA: "13 Hours", courseB: "85 Hours" },
  { label: "Negotiation Module", courseA: "Fundamentals", courseB: "Expert-Level" },
  { label: "Freelancing Training", courseA: "❌ No", courseB: "✔️ Yes" },
  { label: "Networking Sessions", courseA: "❌ No", courseB: "✔️ Yes" },
  { label: "Sincerity Guarantee", courseA: "✔️ Yes", courseB: "✔️ Yes" },
  { label: "Learning Manager Support", courseA: "✔️ Yes", courseB: "✔️ Yes" },
  { label: "LLS Alumni Status", courseA: "✔️ Yes", courseB: "✔️ Yes" }
];

export default function Pricing() {
  const { courseA, courseB } = courseData.pricing;

  return (
    <section id="pricing" className="py-20 bg-white border-b border-slate-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center rounded-full bg-brand-red/10 px-3 py-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-4 border border-brand-red/15">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Affordable Investment for Lifelong Expertise
          </h2>
          <p className="text-lg text-slate-500 mt-4 leading-relaxed">
            Choose the program level that fits your goals. Start with contract drafting fundamentals or master advanced commercial deals and launch your freelance business.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          
          {/* Card: Course A */}
          <div className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 hover:shadow-lg transition-all duration-300">
            <h3 className="text-xl font-bold text-slate-900">{courseA.title}</h3>
            <p className="text-xs text-slate-500 mt-2 font-medium">{courseA.subtitle}</p>
            
            <div className="flex items-baseline gap-1 mt-6">
              <span className="text-4xl font-extrabold text-slate-950">Rs. {courseA.price}</span>
              <span className="text-xs font-semibold text-slate-400">/ one-time</span>
            </div>

            <ul className="mt-8 space-y-4 flex-1">
              {courseA.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 font-medium">
                  <svg className="h-4.5 w-4.5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={courseA.link}
                target="_blank"
                rel="noreferrer noopener"
                className="w-full inline-flex items-center justify-center rounded-xl border border-slate-350 bg-white py-3 text-center text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition active:scale-98"
              >
                {courseA.cta}
              </a>
            </div>
          </div>

          {/* Card: Course B (Recommended) */}
          <div className="flex flex-col rounded-3xl border-2 border-brand-red bg-white p-8 hover:shadow-xl transition-all duration-300 relative">
            {/* Recommendation badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-red px-4 py-1 text-2xs font-extrabold text-white uppercase tracking-wider shadow-sm">
              {courseB.badge}
            </div>

            <h3 className="text-xl font-bold text-brand-dark mt-2">{courseB.title}</h3>
            <p className="text-xs text-slate-500 mt-2 font-medium">{courseB.subtitle}</p>
            
            <div className="flex flex-col mt-6">
              <span className="text-xs font-bold text-slate-400 line-through">Rs. {courseB.originalPrice}</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-4xl font-extrabold text-brand-red">Rs. {courseB.price}</span>
                <span className="text-xs font-semibold text-slate-400">/ one-time</span>
              </div>
              <span className="inline-block self-start rounded-md bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-2xs font-bold text-emerald-800 mt-2">
                ⚡ Limited discount: Save 58%
              </span>
            </div>

            <ul className="mt-8 space-y-4 flex-1">
              {courseB.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-bold">
                  <svg className="h-4.5 w-4.5 text-brand-red flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={courseB.link}
                target="_blank"
                rel="noreferrer noopener"
                className="w-full inline-flex items-center justify-center rounded-xl bg-brand-red py-3 text-center text-sm font-extrabold text-white shadow-sm hover:bg-brand-red-light transition active:scale-98"
              >
                {courseB.cta}
              </a>
            </div>
          </div>

        </div>

        {/* Detailed Comparison Table */}
        <div className="mt-20 max-w-5xl mx-auto">
          <h3 className="text-2xl font-extrabold text-brand-dark text-center mb-8">
            Complete Side-by-Side Comparison
          </h3>
          
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-4 font-bold text-slate-700 w-1/3">Feature</th>
                  <th className="p-4 font-bold text-slate-700 w-1/3">Course A (2-Month)</th>
                  <th className="p-4 font-bold text-brand-red w-1/3 bg-red-50/20">Course B (6-Month Expert)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-semibold text-slate-800">{row.label}</td>
                    <td className="p-4 text-slate-600 leading-relaxed font-medium">{row.courseA}</td>
                    <td className="p-4 text-brand-dark font-semibold bg-red-50/5 leading-relaxed">{row.courseB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
