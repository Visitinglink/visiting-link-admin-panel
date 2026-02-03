import express from "express";
import { body } from "express-validator";
import {
  getInquiries,
  getInquiryById,
  createInquiry,
  createInquiryForUser,
  updateInquiry,
  deleteInquiry,
  bulkDeleteInquiries,
  getInquiryStats,
  updatePaymentStatus,
  pinInquiry,
  unpinInquiry,
} from "../controllers/inquiryController.js";
import {
  protect,
  requireSuperAdmin,
  requireAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Validation rules for authenticated users (name, email, phone only)
const createInquiryValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").trim().isEmail().withMessage("Please provide a valid email"),
  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Please provide a valid phone number"),
];

// Inquiry creation route (requires authentication)
router.post("/", protect, createInquiryValidation, createInquiry);

// Superadmin: create inquiry for a user (by userId)
router.post(
  "/admin/create-for-user",
  protect,
  requireSuperAdmin,
  createInquiryForUser
);

// Admin/Superadmin: bulk delete inquiries (password required)
router.post("/bulk-delete", protect, requireAdmin, bulkDeleteInquiries);

// Protected routes
router.get("/", protect, getInquiries);
router.get("/stats", protect, getInquiryStats);
router.post("/:id/pin", protect, pinInquiry);
router.post("/:id/unpin", protect, unpinInquiry);
router.get("/:id", protect, getInquiryById);
router.put("/:id", protect, updateInquiry);
router.put("/:id/payment-status", protect, updatePaymentStatus);
router.delete("/:id", protect, deleteInquiry);

export default router;
