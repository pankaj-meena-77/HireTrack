import express from "express";
import {
  getOpportunities,
  getOpportunityById,
  createOpportunity,
  getMyOpportunities,
  updateOpportunity,
  deleteOpportunity,
} from "../controllers/opportunityController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getOpportunities);
router.get(
  "/recruiter/my-posts",
  protect,
  authorize("recruiter"),
  getMyOpportunities
);
router.get("/:id", getOpportunityById);
router.post("/", protect, authorize("recruiter"), createOpportunity);
router.put("/:id", protect, authorize("recruiter"), updateOpportunity);
router.delete("/:id", protect, authorize("recruiter"), deleteOpportunity);

export default router;