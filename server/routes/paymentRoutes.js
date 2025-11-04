import express from 'express';
import {
  createPaymentOrder,
  verifyPayment,
  handlePaymentWebhook,
  getPaymentStatus
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create payment order (protected - user must be authenticated)
router.post('/create-order', protect, createPaymentOrder);

// Verify payment (protected - called after Razorpay checkout)
router.post('/verify', protect, verifyPayment);

// Get payment status for an inquiry (protected)
router.get('/status/:inquiryId', protect, getPaymentStatus);

// Webhook (public - Razorpay calls this)
// Note: Razorpay webhooks don't require authentication, but we verify the signature
router.post('/webhook', handlePaymentWebhook);

export default router;

