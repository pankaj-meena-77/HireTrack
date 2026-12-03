import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { apiRequest } from "../api/api";
import { useAuth } from "../context/AuthContext";

const OpportunityDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [opportunity, setOpportunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Application form states
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [resumeUrl, setResumeUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [applyError, setApplyError] = useState("");
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await apiRequest(`/opportunities/${id}`);
        setOpportunity(data.opportunity);
      } catch (err) {
        setError(err.message || "Opportunity not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleApplyClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setShowApplyForm(true);
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    setApplyError("");
    setSubmitting(true);
    try {
      await apiRequest(`/applications/${id}`, {
        method: "POST",
        body: JSON.stringify({
          resumeUrl: resumeUrl.trim(),
          coverNote: coverNote.trim(),
        }),
      });
      setApplied(true);
      setShowApplyForm(false);
    } catch (err) {
      setApplyError(err.message || "Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 animate-pulse space-y-6">
          <div className="h-6 w-1/3 bg-slate-200 rounded" />
          <div className="h-9 w-2/3 bg-slate-200 rounded" />
          <div className="h-24 bg-slate-100 rounded-xl" />
          <div className="h-40 bg-slate-100 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !opportunity) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 bg-slate-50">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Opportunity Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {error || "This listing may have closed or the link is invalid."}
          </p>
          <Link
            to="/opportunities"
            className="mt-6 inline-block px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition"
          >
            Back to All Opportunities
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          to="/opportunities"
          className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-indigo-600 mb-6 transition"
        >
          ← Back to Opportunities
        </Link>

        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Header Section */}
          <div className="p-6 sm:p-8 border-b border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                  {opportunity.type}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  100% Free Application
                </span>
              </div>
              <span className="text-xs text-slate-500">
                Posted{" "}
                {new Date(opportunity.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {opportunity.title}
            </h1>
            <p className="mt-1.5 text-base font-medium text-slate-600">
              {opportunity.company} • {opportunity.location}
            </p>

            {/* Quick Facts Grid */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <div>
                <div className="text-xs text-slate-500">Compensation</div>
                <div className="text-sm font-semibold text-slate-900 mt-0.5">
                  {opportunity.stipendOrSalary}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Work Mode</div>
                <div className="text-sm font-semibold text-slate-900 mt-0.5">
                  {opportunity.mode}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Status</div>
                <div className="text-sm font-semibold text-emerald-700 mt-0.5 capitalize">
                  {opportunity.status || "Open"}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Apply By</div>
                <div className="text-sm font-semibold text-slate-900 mt-0.5">
                  {opportunity.deadline
                    ? new Date(opportunity.deadline).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : "Open until filled"}
                </div>
              </div>
            </div>
          </div>

          {/* Body Details */}
          <div className="p-6 sm:p-8 space-y-7">
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                About the Role
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {opportunity.description}
              </p>
            </div>

            {opportunity.skillsRequired?.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-3">
                  Skills Required
                </h2>
                <div className="flex flex-wrap gap-2">
                  {opportunity.skillsRequired.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Apply Action Bar / Form */}
            <div className="pt-6 border-t border-slate-200">
              {applied ? (
                <div className="w-full p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="text-sm text-emerald-900">
                    <span className="font-semibold">Application Submitted!</span>{" "}
                    Track your status anytime in your dashboard.
                  </div>
                  <Link
                    to="/dashboard"
                    className="text-sm font-semibold text-emerald-700 hover:underline shrink-0"
                  >
                    Go to My Applications →
                  </Link>
                </div>
              ) : user?.role === "recruiter" ? (
                <div className="p-4 rounded-xl bg-slate-100 text-sm text-slate-600">
                  You are signed in as a <span className="font-semibold">Recruiter</span>. Switch to a Student account to apply for opportunities, or manage your postings in the{" "}
                  <Link to="/dashboard" className="text-indigo-600 font-semibold hover:underline">
                    Recruiter Panel
                  </Link>
                  .
                </div>
              ) : showApplyForm ? (
                <form
                  onSubmit={handleApplicationSubmit}
                  className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900">
                      Submit Your Application
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowApplyForm(false)}
                      className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  {applyError && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                      {applyError}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Resume / Portfolio URL (Google Drive, GitHub, LinkedIn)
                    </label>
                    <input
                      type="url"
                      value={resumeUrl}
                      onChange={(e) => setResumeUrl(e.target.value)}
                      placeholder="https://drive.google.com/file/d/..."
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Why are you a great fit? (Optional Cover Note)
                    </label>
                    <textarea
                      rows={3}
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      placeholder="Briefly highlight your relevant projects or skills..."
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white text-sm font-semibold transition cursor-pointer"
                  >
                    {submitting ? "Submitting..." : "Confirm & Submit Application"}
                  </button>
                </form>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    No hidden fees. Direct application tracking included free.
                  </p>
                  <button
                    type="button"
                    onClick={handleApplyClick}
                    className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition cursor-pointer shrink-0"
                  >
                    {user ? "Apply Now" : "Sign In to Apply"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpportunityDetails;