import React from 'react';
import './NoteList.css';

function NoteList({ notes, onEdit, onDelete, isSearchResults }) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        {isSearchResults ? (
          <p>No notes found matching your search.</p>
        ) : (
          <p>No notes yet. Create your first note to get started!</p>
        )}
      </div>
    );
  }

  return (
    <div className="note-list">
      {isSearchResults && (
        <div className="search-results-header">
          <h2>Search Results ({notes.length})</h2>
        </div>
      )}
      <div className="notes-grid">
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <div className="note-header">
              <h3>{note.title}</h3>
              {isSearchResults && note.score && (
                <span className="similarity-score">
                  {(note.score * 100).toFixed(0)}% match
                </span>
              )}
            </div>
            <div className="note-content">
              <p>{note.content}</p>
            </div>
            <div className="note-footer">
              <span className="note-date">
                {new Date(note.updatedAt).toLocaleDateString()}
              </span>
              <div className="note-actions">
                <button onClick={() => onEdit(note)} className="edit-btn">
                  Edit
                </button>
                <button onClick={() => onDelete(note.id)} className="delete-btn">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NoteList;

