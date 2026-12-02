import Application from "../models/Application.js";
import Opportunity from "../models/Opportunity.js";

// @desc    Apply to an opportunity (Student only)
// @route   POST /api/applications/:opportunityId
export const applyToOpportunity = async (req, res) => {
  try {
    const { opportunityId } = req.params;
    const { resumeUrl, coverNote, portfolioUrl } = req.body;

    const opportunity = await Opportunity.findById(opportunityId);
    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    if (opportunity.status === "Closed") {
      return res.status(400).json({
        success: false,
        message: "Applications for this role are closed",
      });
    }

    const finalResume = resumeUrl || req.user.resumeUrl;
    if (!finalResume) {
      return res.status(400).json({
        success: false,
        message: "Please provide a resume link to apply",
      });
    }

    const alreadyApplied = await Application.findOne({
      opportunity: opportunityId,
      applicant: req.user._id,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "You have already applied to this opportunity",
      });
    }

    const application = await Application.create({
      opportunity: opportunityId,
      applicant: req.user._id,
      resumeUrl: finalResume,
      coverNote,
      portfolioUrl,
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error submitting application",
    });
  }
};

// @desc    Get all applications submitted by the logged-in student
// @route   GET /api/applications/my-applications
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate(
        "opportunity",
        "title company type mode location stipendOrSalary deadline status"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching your applications",
    });
  }
};

// @desc    Get all applicants for a specific opportunity (Recruiter owner only)
// @route   GET /api/applications/opportunity/:opportunityId
export const getOpportunityApplicants = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.opportunityId);

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    if (opportunity.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view applicants for this role",
      });
    }

    const applications = await Application.find({
      opportunity: req.params.opportunityId,
    })
      .populate("applicant", "name email college branch graduationYear skills")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching applicants",
    });
  }
};

// @desc    Update application status (Recruiter owner only)
// @route   PATCH /api/applications/:id/status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate(
      "opportunity"
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    if (
      application.opportunity.postedBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this application",
      });
    }

    application.status = status;
    await application.save();

    res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Error updating application status",
    });
  }
};