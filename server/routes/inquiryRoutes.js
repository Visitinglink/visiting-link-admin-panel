import express from 'express';
import { body } from 'express-validator';
import {
  getInquiries,
  getInquiryById,
  createInquiry,
  updateInquiry,
  deleteInquiry,
  getInquiryStats
} from '../controllers/inquiryController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Validation rules for authenticated users
const createInquiryValidation = [
  body('phone')
    .isMobilePhone()
    .withMessage('Please provide a valid phone number'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 10, max: 500 })
    .withMessage('Message must be between 10 and 500 characters'),
  body('businessType')
    .isIn([
      'E-commerce',
      'Interior Designer', 
      'Makeup Artist',
      'Travel Agent',
      'Other'
    ])
    .withMessage('Please select a valid business type')
];

// Inquiry creation route (requires authentication)
router.post('/', protect, createInquiryValidation, createInquiry);

// Protected routes
router.get('/', protect, getInquiries);
router.get('/stats', protect, getInquiryStats);
router.get('/:id', protect, getInquiryById);
router.put('/:id', protect, updateInquiry);
router.delete('/:id', protect, deleteInquiry);

export default router;
