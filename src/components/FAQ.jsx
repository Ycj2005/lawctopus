import { useState } from "react";
import { courseData } from "../data/courseData";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faqs" className="py-20 bg-white border-b border-slate-200/60">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center rounded-full bg-brand-red/10 px-3 py-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-4 border border-brand-red/15">
            Help & FAQs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-500 mt-4 leading-relaxed">
            Have questions about the syllabus, assignments, freelance training, or refund policy? Find quick answers below.
          </p>
        </div>

        {/* FAQs List */}
        <div className="space-y-4">
          {courseData.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen 
                    ? "border-brand-red/30 bg-slate-50/40 shadow-xs" 
                    : "border-slate-200 hover:border-slate-350 bg-white"
                }`}
              >
                {/* FAQ Header button */}
                <button
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between p-6 text-left cursor-pointer focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold text-brand-dark pr-4">
                    {faq.question}
                  </span>
                  
                  {/* Chevron / Toggle Icon */}
                  <span className={`flex-shrink-0 h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 transition-transform duration-300 ${
                    isOpen ? "transform rotate-185 bg-brand-red/10 text-brand-red" : ""
                  }`}>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {/* FAQ Answer panel */}
                {isOpen && (
                  <div className="px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed font-medium animate-fade-in">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct support note */}
        <div className="mt-12 text-center rounded-2xl border border-slate-100 bg-slate-50 p-6">
          <p className="text-sm font-semibold text-slate-600">
            Still have questions? Email us directly at{" "}
            <a 
              href="mailto:courses@lawctopus.com" 
              className="text-brand-red hover:underline font-bold"
            >
              courses@lawctopus.com
            </a>{" "}
            and we'll respond within 24 hours.
          </p>
        </div>

      </div>
    </section>
  );
}
