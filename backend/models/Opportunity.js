import mongoose from "mongoose";

const opportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Role title is required"],
      trim: true,
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["Internship", "Full-Time", "Part-Time", "Contract"],
      required: [true, "Opportunity type is required"],
    },
    mode: {
      type: String,
      enum: ["Remote", "On-Site", "Hybrid"],
      default: "On-Site",
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    stipendOrSalary: {
      type: String,
      required: [true, "Compensation details are required"],
      trim: true,
    },
    duration: {
      type: String,
      default: "Full-Time",
    },
    deadline: {
      type: Date,
      required: [true, "Application deadline is required"],
    },
    skillsRequired: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      required: [true, "Job description is required"],
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    eligibility: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["Active", "Closed"],
      default: "Active",
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Opportunity = mongoose.model("Opportunity", opportunitySchema);
export default Opportunity;