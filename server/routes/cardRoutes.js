import express from "express";
import { 
  getAllCards, 
  getCardById, 
  getCardBySubmissionId,
  createCard, 
  updateCard, 
  deleteCard, 
  toggleCardPublic, 
  getCardAnalytics 
} from "../controllers/cardController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes (no auth required)
router.get("/", getAllCards); // Get all public cards or filtered cards
router.get("/:id", getCardById); // Get specific card by ID
router.get("/submission/:submissionId", getCardBySubmissionId); // Get card by submission ID

// Protected routes (auth required)
router.post("/", protect, createCard); // Create new card
router.put("/:id", protect, updateCard); // Update card
router.delete("/:id", protect, deleteCard); // Delete card
router.patch("/:id/toggle-public", protect, toggleCardPublic); // Toggle public status
router.get("/:id/analytics", protect, getCardAnalytics); // Get card analytics

export default router;
