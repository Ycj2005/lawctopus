import { courseData } from "../data/courseData";

export default function Guarantee() {
  const { guarantee } = courseData;

  return (
    <section id="guarantee" className="py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Container box */}
        <div className="rounded-3xl border border-brand-amber/25 bg-brand-amber-light/35 p-8 sm:p-12 shadow-sm relative overflow-hidden">
          {/* Decorative badge */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-brand-amber/5 rounded-bl-full pointer-events-none" />

          {/* Section Header */}
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-amber text-white shadow-md mb-6">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            
            <span className="text-2xs font-extrabold uppercase tracking-widest text-brand-red bg-red-50 border border-red-100 rounded-md px-3 py-1 mb-3">
              {guarantee.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              {guarantee.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-medium mt-4 leading-relaxed">
              {guarantee.description}
            </p>
          </div>

          {/* Details split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start relative z-10">
            
            {/* Sincerity Conditions */}
            <div className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-2xs">
              <h3 className="text-lg font-bold text-brand-dark mb-4 pb-2 border-b border-slate-100">
                {guarantee.conditionsTitle}
              </h3>
              <ul className="space-y-4">
                {guarantee.conditions.map((cond, idx) => (
                  <li key={idx} className="flex gap-3 text-xs sm:text-sm text-slate-600 font-medium">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-amber/15 text-brand-red font-bold text-xs flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Claims process */}
            <div className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-2xs">
              <h3 className="text-lg font-bold text-brand-dark mb-4 pb-2 border-b border-slate-100">
                How to claim your refund?
              </h3>
              <div className="relative border-l border-slate-200 ml-2.5 pl-5 space-y-6">
                {guarantee.timeline.map((step, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle marker */}
                    <span className="absolute -left-7.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-2xs font-extrabold text-slate-500">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Closing guarantee note */}
          <p className="text-center text-xs text-slate-500 font-bold uppercase tracking-wider mt-10">
            Our promise is simple: Put in the effort, and we promise results. Or your money back.
          </p>

        </div>
      </div>
    </section>
  );
}
