import { Link } from "react-router";

const ForRecruiters = () => {
  const features = [
    {
      title: "Zero-Cost Job & Internship Posting",
      description:
        "Post unlimited internships, fresher openings, and freelance projects without listing fees or credit card requirements.",
    },
    {
      title: "Structured Applicant Pipeline",
      description:
        "Review candidate profiles, resumes, and skill tags in one place and update applicant statuses with a single click.",
    },
    {
      title: "Direct Campus & Early-Career Reach",
      description:
        "Connect directly with motivated engineering and design students actively looking for hands-on roles.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-4">
            For Startups, Teams &amp; Recruiters
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Hire motivated students and freshers—100% free
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Publish clear job listings, manage incoming applications cleanly, and
            shortlist top talent without bloated recruitment software.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
            >
              Post an Opportunity Free
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition"
            >
              Recruiter Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
            >
              <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ForRecruiters;