import express from 'express';
import {
  getAllAdmins,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  assignInquiry,
  getAdminInquiries,
  getCalendarStats
} from '../controllers/adminController.js';
import { authenticateToken, requireSuperAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// All admin routes require authentication
router.use(authenticateToken);

// Admin management routes (superadmin only)
router.get('/', requireSuperAdmin, getAllAdmins);
router.get('/:id', requireSuperAdmin, getAdminById);
router.post('/', requireSuperAdmin, createAdmin);
router.put('/:id', requireSuperAdmin, updateAdmin);
router.delete('/:id', requireSuperAdmin, deleteAdmin);

// Inquiry assignment routes (superadmin only)
router.put('/assign/:inquiryId', requireSuperAdmin, assignInquiry);
router.get('/inquiries/:adminName', requireSuperAdmin, getAdminInquiries);
router.get('/calendar-stats', requireSuperAdmin, getCalendarStats);

export default router;
