import { courseData } from "../data/courseData";

export default function CareerSupport() {
  return (
    <section id="career-support" className="py-20 bg-white border-b border-slate-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Dedicated Career & Placement Support
          </h2>
          <p className="text-lg text-slate-500 mt-4 leading-relaxed">
            We don't just teach you how to draft; we help you monetize it. The LLS Career Advancement Cell provides support to students, young litigators, and freelancers.
          </p>
        </div>

        {/* Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Grid: The 4 Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-2xl font-bold text-brand-dark mb-6">
              Our 4-Pillar Career Framework
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {courseData.careerPillars.map((pillar, idx) => (
                <div 
                  key={idx} 
                  className="p-6 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <span className="text-2xs font-extrabold uppercase tracking-wider text-brand-red bg-red-50 px-2 py-0.5 rounded">
                    Pillar {idx + 1}
                  </span>
                  <h4 className="text-lg font-bold text-brand-dark mt-3 mb-3">
                    {pillar.title.substring(3)} {/* Strip number from title */}
                  </h4>
                  <ul className="space-y-2">
                    {pillar.details.map((detail, i) => (
                      <li key={i} className="flex gap-2 text-xs text-slate-600 font-medium">
                        <svg className="h-4.5 w-4.5 text-brand-red flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Grid: Career cell manager profile and badge */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Cell Manager Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 h-24 w-24 bg-brand-red/5 rounded-bl-full" />
              
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                Career Advancement Cell Manager
              </h3>

              <div className="flex items-start gap-4">
                {/* Manager avatar placeholder */}
                <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center text-brand-red font-bold text-xl flex-shrink-0 border border-red-200">
                  SS
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-dark">
                    {courseData.careerManager.name}
                  </h4>
                  <p className="text-xs font-semibold text-brand-red mb-3">
                    {courseData.careerManager.role}
                  </p>
                  
                  <div className="space-y-2.5 text-xs text-slate-600">
                    <p>
                      <strong>Education:</strong> {courseData.careerManager.education}
                    </p>
                    <p>
                      <strong>Work Experience:</strong> {courseData.careerManager.experience}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick alert banner */}
            <div className="rounded-2xl border border-brand-amber/20 bg-brand-amber-light p-6">
              <h4 className="flex items-center gap-2 text-sm font-bold text-brand-red uppercase tracking-wider mb-2">
                <svg className="h-5 w-5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.07 6.07 0 00-1-3.59M9 17v1a3 3 0 006 0v-1m-9 0H4m9.728-11.728L13.728 5m2.544 2.544l-1.272-1.272M6.32 17.68L3.18 14.5m10.82-10.82l-3.18 3.18" />
                </svg>
                Active Lead Sharing
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Our Career cell posts 15+ verified contract-drafting job, internship, and Upwork/Fiverr freelance leads weekly in our exclusive LLS Alumni Channels.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
