import { courseData } from "../data/courseData";

// Helper to get initials from name
const getInitials = (name) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .substring(0, 2);
};

// Curated colors for initials placeholders
const colors = [
  "bg-red-100 text-brand-red border-red-200",
  "bg-blue-100 text-blue-700 border-blue-200",
  "bg-amber-100 text-amber-800 border-amber-200",
  "bg-emerald-100 text-emerald-800 border-emerald-200",
  "bg-purple-100 text-purple-700 border-purple-200",
  "bg-indigo-100 text-indigo-700 border-indigo-200",
  "bg-pink-100 text-pink-700 border-pink-200",
  "bg-teal-100 text-teal-800 border-teal-200",
  "bg-orange-100 text-orange-850 border-orange-200"
];

export default function Faculty() {
  return (
    <section id="faculty" className="py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Meet Your Expert Instructors & Syllabus Developers
          </h2>
          <p className="text-lg text-slate-500 mt-4 leading-relaxed">
            Our team consists of seasoned corporate counsels, litigation specialists practicing at high courts, and top-rated global contract drafting freelancers.
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courseData.faculty.map((prof, idx) => {
            const colorClass = colors[idx % colors.length];
            return (
              <div 
                key={idx} 
                className="flex flex-col bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                {/* Header info */}
                <div className="flex items-center gap-4 border-b border-slate-100 pb-4 mb-4">
                  {/* Initials Placeholder */}
                  <div className={`h-12 w-12 rounded-full font-bold text-sm flex items-center justify-center flex-shrink-0 border uppercase tracking-wider ${colorClass}`}>
                    {getInitials(prof.name)}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-brand-dark">
                      {prof.name}
                    </h3>
                    <p className="text-xs font-semibold text-brand-red">
                      {prof.role}
                    </p>
                  </div>
                </div>

                {/* Credentials / Affiliations */}
                <div className="mb-4">
                  <span className="inline-block text-2xs font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">
                    Credentials
                  </span>
                  <p className="text-xs text-slate-700 font-bold bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                    {prof.credentials}
                  </p>
                </div>

                {/* Biography */}
                <div className="flex-1">
                  <span className="inline-block text-2xs font-extrabold text-slate-400 uppercase tracking-widest mb-1">
                    About
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {prof.bio}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
