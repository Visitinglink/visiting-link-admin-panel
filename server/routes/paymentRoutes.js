import express from 'express';
import {
  createPaymentOrder,
  verifyPayment,
  handlePaymentWebhook,
  getPaymentStatus,
  createUserPlanOrder,
  verifyUserPlanPayment,
  previewUserPlanPrice,
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create payment order for inquiry (protected - user must be authenticated)
router.post('/create-order', protect, createPaymentOrder);

// Verify payment for inquiry (protected - called after Razorpay checkout)
router.post('/verify', protect, verifyPayment);

// Create payment order for user plan (basic/pro)
router.post('/user-plan/create-order', protect, createUserPlanOrder);

// Verify user plan payment
router.post('/user-plan/verify', protect, verifyUserPlanPayment);

// Preview user plan price (no Razorpay order created)
router.post('/user-plan/preview', protect, previewUserPlanPrice);

// Get payment status for an inquiry (protected)
router.get('/status/:inquiryId', protect, getPaymentStatus);

// Webhook (public - Razorpay calls this)
// Note: Razorpay webhooks don't require authentication, but we verify the signature
router.post('/webhook', handlePaymentWebhook);

export default router;

