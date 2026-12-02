import express from "express";
import {
  applyToOpportunity,
  getMyApplications,
  getOpportunityApplicants,
  updateApplicationStatus,
} from "../controllers/applicationController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/:opportunityId",
  protect,
  authorize("student"),
  applyToOpportunity
);
router.get(
  "/my-applications",
  protect,
  authorize("student"),
  getMyApplications
);
router.get(
  "/opportunity/:opportunityId",
  protect,
  authorize("recruiter"),
  getOpportunityApplicants
);
router.patch(
  "/:id/status",
  protect,
  authorize("recruiter"),
  updateApplicationStatus
);

export default router;