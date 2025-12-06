import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from '../controllers/notesController.js';

const router = express.Router();

router.get('/', authenticateToken, getAllNotes);
router.get('/:id', authenticateToken, getNoteById);
router.post('/', authenticateToken, createNote);
router.put('/:id', authenticateToken, updateNote);
router.delete('/:id', authenticateToken, deleteNote);

export default router;

