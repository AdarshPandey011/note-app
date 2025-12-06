import Note from '../models/Note.js';
import { generateEmbedding, cosineSimilarity } from '../utils/embeddings.js';

export const searchNotes = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const queryEmbedding = await generateEmbedding(query);

    const notes = await Note.find({ userId: req.user.userId }).select(
      '_id title content embedding createdAt updatedAt'
    );

    const notesWithScores = notes
      .map((note) => {
        if (!note.embedding) {
          return { ...note.toObject(), score: 0 };
        }

        const noteEmbedding = JSON.parse(note.embedding);
        const score = cosineSimilarity(queryEmbedding, noteEmbedding);

        return {
          id: note._id.toString(),
          title: note.title,
          content: note.content,
          createdAt: note.createdAt,
          updatedAt: note.updatedAt,
          score,
        };
      })
      .filter((note) => note.score > 0.3)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    res.json({
      results: notesWithScores,
      query,
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

