import Note from '../models/Note.js';
import { generateEmbedding } from '../utils/embeddings.js';

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.userId })
      .sort({ updatedAt: -1 })
      .select('_id title content createdAt updatedAt');

    const formattedNotes = notes.map((note) => ({
      id: note._id.toString(),
      title: note.title,
      content: note.content,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    }));

    res.json(formattedNotes);
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    }).select('_id title content createdAt updatedAt');

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.json({
      id: note._id.toString(),
      title: note.title,
      content: note.content,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    });
  } catch (error) {
    console.error('Get note error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    let embedding = null;
    try {
      embedding = await generateEmbedding(`${title} ${content}`);
      embedding = JSON.stringify(embedding);
    } catch (embeddingError) {
      console.warn('Note created without embedding:', embeddingError.message);
    }

    const note = await Note.create({
      title,
      content,
      embedding: embedding,
      userId: req.user.userId,
    });

    res.status(201).json({
      id: note._id.toString(),
      title: note.title,
      content: note.content,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message || 'Failed to create note'
    });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const existingNote = await Note.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!existingNote) {
      return res.status(404).json({ error: 'Note not found' });
    }

    let embedding = existingNote.embedding;
    try {
      const newEmbedding = await generateEmbedding(`${title} ${content}`);
      embedding = JSON.stringify(newEmbedding);
    } catch (embeddingError) {
      console.warn('Note updated without new embedding:', embeddingError.message);
    }

    const note = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
        embedding: embedding,
      },
      { new: true }
    ).select('_id title content createdAt updatedAt');

    res.json({
      id: note._id.toString(),
      title: note.title,
      content: note.content,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    });
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message || 'Failed to update note'
    });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    await Note.findByIdAndDelete(req.params.id);

    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

