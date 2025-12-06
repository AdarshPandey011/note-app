import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { searchNotes } from '../controllers/searchController.js';

const router = express.Router();

router.post('/', authenticateToken, searchNotes);

export default router;

