import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router";
import { apiRequest } from "../api/api";
import { useAuth } from "../context/AuthContext";

const STATUS_STYLES = {
  Applied: "bg-slate-100 text-slate-700",
  Shortlisted: "bg-indigo-50 text-indigo-700",
  Interview: "bg-amber-50 text-amber-700",
  Selected: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-700",
};

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-slate-500">
        Loading dashboard...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return user.role === "recruiter" ? (
    <RecruiterDashboard user={user} />
  ) : (
    <StudentDashboard user={user} />
  );
};

/* ==================== STUDENT DASHBOARD ==================== */
const StudentDashboard = ({ user }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyApplications = async () => {
      try {
        const data = await apiRequest("/applications/my-applications");
        setApplications(data.applications || []);
      } catch (err) {
        setError(err.message || "Failed to load applications.");
      } finally {
        setLoading(false);
      }
    };
    fetchMyApplications();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              My Applications
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Welcome back, <span className="font-semibold">{user.name}</span>. Track all your submitted applications here.
            </p>
          </div>
          <Link
            to="/opportunities"
            className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition self-start"
          >
            + Explore More Roles
          </Link>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs text-slate-500">Total Applied</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">
              {applications.length}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs text-slate-500">Shortlisted</div>
            <div className="text-2xl font-bold text-indigo-600 mt-1">
              {applications.filter((a) => a.status === "Shortlisted").length}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs text-slate-500">Interviews</div>
            <div className="text-2xl font-bold text-amber-600 mt-1">
              {applications.filter((a) => a.status === "Interview").length}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs text-slate-500">Selected</div>
            <div className="text-2xl font-bold text-emerald-600 mt-1">
              {applications.filter((a) => a.status === "Selected").length}
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500">
            Loading your applications...
          </div>
        ) : applications.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              No applications yet
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Browse open internships and full-time roles to submit your first application.
            </p>
            <Link
              to="/opportunities"
              className="mt-5 inline-block px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
            >
              Browse Opportunities
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                    <th className="py-3.5 px-6">Role &amp; Company</th>
                    <th className="py-3.5 px-6">Type / Mode</th>
                    <th className="py-3.5 px-6">Applied On</th>
                    <th className="py-3.5 px-6">Status</th>
                    <th className="py-3.5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {applications.map((app) => (
                    <tr key={app._id} className="hover:bg-slate-50/60">
                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-900">
                          {app.opportunity?.title || "Role Unavailable"}
                        </div>
                        <div className="text-xs text-slate-500">
                          {app.opportunity?.company} • {app.opportunity?.location}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-600">
                        {app.opportunity?.type} ({app.opportunity?.mode})
                      </td>
                      <td className="py-4 px-6 text-slate-500">
                        {new Date(app.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            STATUS_STYLES[app.status] || "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        {app.opportunity?._id && (
                          <Link
                            to={`/opportunities/${app.opportunity._id}`}
                            className="text-xs font-semibold text-indigo-600 hover:underline"
                          >
                            View Role
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== RECRUITER DASHBOARD ==================== */
const RecruiterDashboard = ({ user }) => {
  const [myJobs, setMyJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPostForm, setShowPostForm] = useState(false);

  // Selected job for viewing applicants
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  // New Job Form State
  const [jobForm, setJobForm] = useState({
    title: "",
    company: user.companyName || "",
    type: "Internship",
    mode: "Remote",
    location: "",
    stipendOrSalary: "",
    skillsRequired: "",
    description: "",
  });
  const [posting, setPosting] = useState(false);
  const [formError, setFormError] = useState("");

  const fetchMyOpportunities = async () => {
    setLoading(true);
    try {
      const data = await apiRequest("/opportunities");
      const all = data.opportunities || [];
      const mine = all.filter(
        (opp) =>
          opp.postedBy?._id === user._id || opp.postedBy === user._id
      );
      setMyJobs(mine);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOpportunities();
  }, []);

  const handlePostJob = async (e) => {
    e.preventDefault();
    setFormError("");
    setPosting(true);
    try {
      await apiRequest("/opportunities", {
        method: "POST",
        body: JSON.stringify({
          ...jobForm,
          skillsRequired: jobForm.skillsRequired
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      setShowPostForm(false);
      setJobForm({
        title: "",
        company: user.companyName || "",
        type: "Internship",
        mode: "Remote",
        location: "",
        stipendOrSalary: "",
        skillsRequired: "",
        description: "",
      });
      fetchMyOpportunities();
    } catch (err) {
      setFormError(err.message || "Failed to post opportunity.");
    } finally {
      setPosting(false);
    }
  };

  const handleViewApplicants = async (jobId) => {
    if (selectedJobId === jobId) {
      setSelectedJobId(null);
      return;
    }
    setSelectedJobId(jobId);
    setLoadingApplicants(true);
    try {
      const data = await apiRequest(`/applications/opportunity/${jobId}`);
      setApplicants(data.applications || []);
    } catch (err) {
      console.error(err);
      setApplicants([]);
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      await apiRequest(`/applications/${applicationId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: newStatus }),
      });
      setApplicants((prev) =>
        prev.map((app) =>
          app._id === applicationId ? { ...app, status: newStatus } : app
        )
      );
    } catch (err) {
      alert(err.message || "Failed to update status");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Recruiter Panel
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Welcome, <span className="font-semibold">{user.name}</span>. Post new roles and manage candidate pipelines.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPostForm((prev) => !prev)}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition cursor-pointer self-start"
          >
            {showPostForm ? "Close Form" : "+ Post New Opportunity"}
          </button>
        </div>

        {/* Post Opportunity Form */}
        {showPostForm && (
          <form
            onSubmit={handlePostJob}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 mb-8 space-y-5"
          >
            <h2 className="text-lg font-bold text-slate-900">
              Create New Opportunity
            </h2>

            {formError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Job / Internship Title *
                </label>
                <input
                  type="text"
                  required
                  value={jobForm.title}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, title: e.target.value })
                  }
                  placeholder="e.g. Frontend React Intern"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  value={jobForm.company}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, company: e.target.value })
                  }
                  placeholder="e.g. TechNova Labs"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Opportunity Type *
                </label>
                <select
                  value={jobForm.type}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, type: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Internship">Internship</option>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Freelance">Freelance</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Work Mode *
                </label>
                <select
                  value={jobForm.mode}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, mode: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-Site">On-Site</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Location *
                </label>
                <input
                  type="text"
                  required
                  value={jobForm.location}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, location: e.target.value })
                  }
                  placeholder="e.g. Bengaluru / Remote"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Stipend / Salary *
                </label>
                <input
                  type="text"
                  required
                  value={jobForm.stipendOrSalary}
                  onChange={(e) =>
                    setJobForm({ ...jobForm, stipendOrSalary: e.target.value })
                  }
                  placeholder="e.g. ₹20,000 / month or ₹7 LPA"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Required Skills (comma-separated)
              </label>
              <input
                type="text"
                value={jobForm.skillsRequired}
                onChange={(e) =>
                  setJobForm({ ...jobForm, skillsRequired: e.target.value })
                }
                placeholder="React, Node.js, MongoDB, Tailwind CSS"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Role Description *
              </label>
              <textarea
                rows={4}
                required
                value={jobForm.description}
                onChange={(e) =>
                  setJobForm({ ...jobForm, description: e.target.value })
                }
                placeholder="Describe responsibilities, expectations, and perks..."
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={posting}
              className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white text-sm font-semibold cursor-pointer"
            >
              {posting ? "Publishing..." : "Publish Opportunity"}
            </button>
          </form>
        )}

        {/* Posted Opportunities List */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500">
            Loading your posted roles...
          </div>
        ) : myJobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              No opportunities posted yet
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Click &ldquo;+ Post New Opportunity&rdquo; above to publish your first listing.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {myJobs.map((job) => (
              <div
                key={job._id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-indigo-50 text-indigo-700">
                        {job.type}
                      </span>
                      <span className="text-xs text-slate-500">
                        {job.mode} • {job.stipendOrSalary}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {job.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {job.company} • {job.location}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      to={`/opportunities/${job._id}`}
                      className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Preview
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleViewApplicants(job._id)}
                      className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                    >
                      {selectedJobId === job._id
                        ? "Hide Applicants"
                        : "Manage Applicants"}
                    </button>
                  </div>
                </div>

                {/* Applicants Drawer */}
                {selectedJobId === job._id && (
                  <div className="mt-6 pt-5 border-t border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900 mb-3">
                      Applicants ({applicants.length})
                    </h4>

                    {loadingApplicants ? (
                      <p className="text-xs text-slate-500">
                        Loading applicants...
                      </p>
                    ) : applicants.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        No students have applied to this role yet.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {applicants.map((app) => (
                          <div
                            key={app._id}
                            className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                          >
                            <div>
                              <div className="font-semibold text-sm text-slate-900">
                                {app.applicant?.name || "Student"}{" "}
                                <span className="text-xs font-normal text-slate-500">
                                  ({app.applicant?.email})
                                </span>
                              </div>
                              {app.applicant?.college && (
                                <div className="text-xs text-slate-600 mt-0.5">
                                  {app.applicant.college}{" "}
                                  {app.applicant.branch
                                    ? `• ${app.applicant.branch}`
                                    : ""}
                                </div>
                              )}
                              {app.resumeUrl && (
                                <a
                                  href={app.resumeUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-block mt-1 text-xs font-medium text-indigo-600 hover:underline"
                                >
                                  View Resume / Portfolio ↗
                                </a>
                              )}
                              {app.coverNote && (
                                <p className="mt-1.5 text-xs text-slate-600 italic">
                                  &ldquo;{app.coverNote}&rdquo;
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <label className="text-xs text-slate-500">
                                Status:
                              </label>
                              <select
                                value={app.status}
                                onChange={(e) =>
                                  handleStatusChange(app._id, e.target.value)
                                }
                                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                              >
                                <option value="Applied">Applied</option>
                                <option value="Shortlisted">Shortlisted</option>
                                <option value="Interview">Interview</option>
                                <option value="Selected">Selected</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;