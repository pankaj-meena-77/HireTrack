import Opportunity from "../models/Opportunity.js";

// @desc    Get all opportunities (with search & filters)
// @route   GET /api/opportunities
export const getOpportunities = async (req, res) => {
  try {
    const { search, type, mode, status } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { skillsRequired: { $in: [new RegExp(search, "i")] } },
      ];
    }

    if (type) query.type = type;
    if (mode) query.mode = mode;
    if (status) query.status = status;

    const opportunities = await Opportunity.find(query)
      .populate("postedBy", "name email companyName designation")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: opportunities.length,
      opportunities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching opportunities",
    });
  }
};

// @desc    Get single opportunity by ID
// @route   GET /api/opportunities/:id
export const getOpportunityById = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id).populate(
      "postedBy",
      "name email companyName designation"
    );

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    res.status(200).json({
      success: true,
      opportunity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching opportunity details",
    });
  }
};

// @desc    Create a new opportunity (Recruiter only)
// @route   POST /api/opportunities
export const createOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.create({
      ...req.body,
      company: req.body.company || req.user.companyName,
      postedBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      opportunity,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Error creating opportunity",
    });
  }
};

// @desc    Get opportunities posted by logged-in recruiter
// @route   GET /api/opportunities/recruiter/my-posts
export const getMyOpportunities = async (req, res) => {
  try {
    const opportunities = await Opportunity.find({
      postedBy: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: opportunities.length,
      opportunities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching your posted opportunities",
    });
  }
};

// @desc    Update an opportunity (Owner recruiter only)
// @route   PUT /api/opportunities/:id
export const updateOpportunity = async (req, res) => {
  try {
    let opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    if (opportunity.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this opportunity",
      });
    }

    opportunity = await Opportunity.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      opportunity,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Error updating opportunity",
    });
  }
};

// @desc    Delete an opportunity (Owner recruiter only)
// @route   DELETE /api/opportunities/:id
export const deleteOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: "Opportunity not found",
      });
    }

    if (opportunity.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this opportunity",
      });
    }

    await opportunity.deleteOne();

    res.status(200).json({
      success: true,
      message: "Opportunity deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error deleting opportunity",
    });
  }
};