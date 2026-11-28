import { Link } from "react-router";

const ForStudents = () => {
  const benefits = [
    {
      title: "100% Free Forever",
      description:
        "No paywalls, no premium tiers, and no paid boosts. Every student gets full access to all internships and fresher roles.",
    },
    {
      title: "All-in-One Application Tracker",
      description:
        "Track every role you apply to—Applied, Shortlisted, Interviewing, or Offer—in one clean dashboard instead of messy spreadsheets.",
    },
    {
      title: "Verified & Clear Listings",
      description:
        "See stipend/salary, work mode, required skills, and application deadlines upfront before you spend time applying.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 mb-4">
            Built for Students &amp; Freshers
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Land your next internship or first tech role—stress-free
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Discover verified opportunities, apply directly in seconds, and stay on
            top of every interview stage for free.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/opportunities"
              className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
            >
              Explore Opportunities
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition"
            >
              Create Free Student Account
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((item) => (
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

export default ForStudents;