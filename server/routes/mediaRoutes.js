import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/authMiddleware.js';
import { uploadMedia, listMedia, deleteMedia, uploadMultipleMedia, deleteMultipleMedia } from '../controllers/mediaController.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
const uploadMultiple = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.get('/', protect, listMedia);
router.post('/upload', protect, upload.single('file'), uploadMedia);
router.post('/upload-multiple', protect, uploadMultiple.array('files', 50), uploadMultipleMedia);
router.delete('/:id', protect, deleteMedia);
router.post('/delete-multiple', protect, deleteMultipleMedia);

export default router;


