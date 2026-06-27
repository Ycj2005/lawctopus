import { courseData } from "../data/courseData";

export default function AIIntegration() {
  return (
    <section id="ai-learning" className="relative overflow-hidden bg-brand-dark py-20 text-white">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-brand-amber/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-brand-red/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center rounded-full bg-brand-amber/15 px-3 py-1.5 text-xs font-bold text-brand-amber uppercase tracking-wider mb-4 border border-brand-amber/20">
            Exclusive Feature
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Building AI-Ready Legal Careers
          </h2>
          <p className="text-lg text-slate-300 mt-4 leading-relaxed">
            AI is fast becoming a core professional skill for lawyers. We teach you how to use AI responsibly, ethically, and effectively to save hours of drafting and research.
          </p>
        </div>

        {/* Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Grid: Features list */}
          <div className="lg:col-span-7 space-y-6">
            {courseData.aiFeatures.map((feat, idx) => (
              <div 
                key={idx} 
                className="flex gap-4 p-5 rounded-xl border border-slate-700/50 bg-slate-800/40 hover:bg-slate-800/80 transition-colors duration-200"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-amber/20 text-brand-amber flex-shrink-0 mt-0.5 border border-brand-amber/25">
                  <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364.364l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Grid: Console/Prompt Mockup */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl relative">
              
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                </div>
                <span className="text-xs font-mono text-slate-500">LLS_Prompt_Console.sh</span>
              </div>

              {/* Prompt Block */}
              <div className="space-y-4 font-mono text-xs text-left">
                <div className="space-y-1">
                  <p className="text-brand-amber font-bold">&gt; load prompts --area "contract-drafting"</p>
                  <p className="text-slate-400">Loading LLS Prompt Library eBook (Page 14 of 31)... Success.</p>
                </div>

                <div className="rounded-lg bg-slate-800/80 p-3 border border-slate-700/80">
                  <p className="text-brand-amber font-bold mb-1">// Ready-to-use prompt</p>
                  <p className="text-slate-200">
                    "Act as an expert Indian corporate counsel. Draft a mutual Non-Disclosure Agreement (NDA) clause for trade secrets, stating that confidentiality obligations survive for 5 years after termination. Include inline comments explaining remedies under the Indian Contract Act, 1872."
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-emerald-400 font-bold">&gt; run Indian_Kanoon_Prism_AI</p>
                  <p className="text-slate-400">Analyzing caselaw citations... 12 precedents found.</p>
                </div>

                <div className="rounded-lg bg-emerald-950/20 p-3 border border-emerald-900/30 text-emerald-300">
                  <p className="font-bold mb-1">// Generated NDA Clause Excerpt</p>
                  <p className="italic text-2xs leading-relaxed">
                    "...Each party agrees to hold the Trade Secrets in strict confidence... Such obligation shall survive the termination of this Agreement for a period of five (5) years. In the event of a breach, the disclosing party shall be entitled to seek injunctive relief under Section 38 of the Specific Relief Act..."
                  </p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-brand-amber text-slate-900 rounded-lg px-3 py-1.5 text-xs font-bold shadow-md transform rotate-2">
                31-Page eBook Included!
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
