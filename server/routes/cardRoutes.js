import express from "express";
import {
  getAllCards,
  getCardById,
  getCardBySubmissionId,
  getCardByClientId,
  createCard,
  updateCard,
  deleteCard,
  toggleCardPublic,
  getCardAnalytics,
  updatePaymentStatus,
  updateViewCount,
  updateShareCount,
  updateDownloadCount,
  updateLikeCount,
  trackShopLinkClick,
  getCataloguePdf,
  getCataloguePdfByUrl,
} from "../controllers/cardController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes (no auth required)
router.get("/", getAllCards); // Get all public cards or filtered cards
router.get("/catalogue", getCataloguePdfByUrl); // Stream catalogue PDF by URL (preview/unsaved; Cloudinary only)
router.get("/:id/catalogue", getCataloguePdf); // Stream catalogue PDF by card ID
router.get("/:id", getCardById); // Get specific card by ID
router.get("/submission/:submissionId", getCardBySubmissionId); // Get card by submission ID
router.get("/client/:clientId", getCardByClientId); // Get card by client ID
router.post("/:id/view", updateViewCount); // Update view count for a card
router.post("/:id/share", updateShareCount); // Update share count for a card
router.post("/:id/download", updateDownloadCount); // Update download (vcf) count for a card
router.post("/:id/like", updateLikeCount); // Update like count for a card
router.post("/:id/shoplink-click", trackShopLinkClick); // Track shop link click

// Protected routes (auth required)
router.post("/", protect, createCard); // Create new card
router.put("/:id", protect, updateCard); // Update card
router.delete("/:id", protect, deleteCard); // Delete card
router.patch("/:id/toggle-public", protect, toggleCardPublic); // Toggle public status
router.patch("/:cardId/payment-status", protect, updatePaymentStatus); // Update payment status
router.get("/:id/analytics", protect, getCardAnalytics); // Get card analytics

export default router;
