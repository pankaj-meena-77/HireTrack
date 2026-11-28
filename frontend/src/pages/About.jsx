import { Link } from "react-router";

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 mb-4">
          About HireTrack
        </span>
        <h1 className="text-3xl font-bold text-slate-900">
          Making internship &amp; job hunting transparent and accessible
        </h1>
        <p className="mt-4 text-slate-600 leading-relaxed">
          HireTrack was built to solve a simple problem: students and early-career
          developers often juggle dozens of application links across portals,
          emails, and spreadsheets with zero visibility into their status.
        </p>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Our mission is to provide a clean, fast, and 100% free platform where
          students can discover genuine opportunities and track every step of
          their hiring journey—while recruiters get a straightforward workflow to
          post roles and review applicants.
        </p>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-4">
          <Link
            to="/opportunities"
            className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
          >
            Browse Opportunities
          </Link>
          <Link
            to="/register"
            className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold transition"
          >
            Get Started Free
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;