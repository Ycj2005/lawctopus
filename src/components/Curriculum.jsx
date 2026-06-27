import { useState } from "react";
import { courseData } from "../data/courseData";

export default function Curriculum() {
  const [openMonth, setOpenMonth] = useState(0);

  const toggleMonth = (idx) => {
    setOpenMonth(openMonth === idx ? -1 : idx);
  };

  return (
    <section id="curriculum" className="py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Detailed 6-Month Course Syllabus
          </h2>
          <p className="text-lg text-slate-500 mt-4 leading-relaxed">
            From the basics of execution formalities to writing clauses for complex commercial deals and setting up Upwork portfolios. Explore month-by-month.
          </p>
          <div className="mt-6">
            <a
              href="https://cdn.lawctopus.com/wp-content/uploads/2025/12/CDN-Expert-Level-_-6-Months-_-Course-Outline-and-Structure.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <svg className="h-4.5 w-4.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF Curriculum Outline
            </a>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {courseData.curriculum.map((item, idx) => {
            const isOpen = openMonth === idx;
            return (
              <div 
                key={idx} 
                className={`overflow-hidden rounded-2xl border transition-all duration-300 bg-white ${
                  isOpen 
                    ? "border-brand-red/30 shadow-md" 
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Header */}
                <button
                  onClick={() => toggleMonth(idx)}
                  className="flex w-full items-center justify-between p-6 text-left cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="inline-flex items-center rounded-lg bg-red-50 px-3 py-1 text-xs font-bold text-brand-red uppercase tracking-wider">
                      {item.month}
                    </span>
                    <h3 className="text-xl font-bold text-brand-dark">
                      {item.title}
                    </h3>
                  </div>
                  <div className="ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-transform duration-300">
                    {isOpen ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </div>
                </button>

                {/* Body Content */}
                {isOpen && (
                  <div className="border-t border-slate-100 p-6 bg-slate-50/30 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Recorded Lectures Column */}
                      <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs">
                        <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                          <svg className="h-4.5 w-4.5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Recorded Lectures ({item.recordedLectures.length})
                        </h4>
                        <ul className="space-y-3">
                          {item.recordedLectures.map((lec, i) => (
                            <li key={i} className="flex gap-2 text-xs text-slate-600 font-medium">
                              <span className="text-slate-400 font-bold">•</span>
                              <span>{lec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Live Sessions Column */}
                      <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs">
                        <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                          <svg className="h-4.5 w-4.5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Live Training & Labs ({item.liveSessions.length})
                        </h4>
                        <ul className="space-y-3">
                          {item.liveSessions.map((live, i) => (
                            <li key={i} className="flex gap-2 text-xs text-slate-600 font-medium">
                              <span className="text-slate-400 font-bold">•</span>
                              <span>{live}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Readings Column */}
                      <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-2xs">
                        <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                          <svg className="h-4.5 w-4.5 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                          Reading Resources
                        </h4>
                        <ul className="space-y-3">
                          {item.readings.map((reading, i) => (
                            <li key={i} className="flex gap-2 text-xs text-slate-600 font-medium">
                              <span className="text-slate-400 font-bold">•</span>
                              <span>{reading}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
