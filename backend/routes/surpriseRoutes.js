import express from 'express';
import {
  createSurprise,
  getSurpriseById,
  uploadImages,
} from '../controllers/surpriseController.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.post('/upload', upload.array('images', 8), uploadImages);
router.post('/', createSurprise);
router.get('/:id', getSurpriseById);

export default router;

