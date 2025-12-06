import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAuth, getUser } from '../utils/auth';
import api from '../utils/api';
import NoteForm from './NoteForm';
import NoteList from './NoteList';
import SearchBar from './SearchBar';
import './Dashboard.css';

function Dashboard({ onLogout }) {
  const [notes, setNotes] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    fetchNotes();
  }, [navigate]);

  const fetchNotes = async () => {
    try {
      const response = await api.get('/notes');
      setNotes(response.data);
      setSearchResults(null);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearAuth();
    onLogout();
    navigate('/login');
  };

  const handleCreateNote = () => {
    setEditingNote(null);
    setShowForm(true);
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleDeleteNote = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      await api.delete(`/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.error('Failed to delete note:', error);
      alert('Failed to delete note');
    }
  };

  const handleNoteSaved = () => {
    setShowForm(false);
    setEditingNote(null);
    fetchNotes();
  };

  const handleSearch = (results) => {
    setSearchResults(results);
  };

  const handleClearSearch = () => {
    setSearchResults(null);
  };

  const displayNotes = searchResults || notes;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>AI-Powered Notes</h1>
          {user && <p className="user-info">Welcome, {user.name || user.email}!</p>}
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-sidebar">
          <SearchBar onSearch={handleSearch} onClear={handleClearSearch} />
          <button onClick={handleCreateNote} className="create-btn">
            + Create New Note
          </button>
        </div>

        <div className="dashboard-main">
          {showForm && (
            <NoteForm
              note={editingNote}
              onSave={handleNoteSaved}
              onCancel={() => {
                setShowForm(false);
                setEditingNote(null);
              }}
            />
          )}

          {loading ? (
            <div className="loading">Loading notes...</div>
          ) : (
            <NoteList
              notes={displayNotes}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
              isSearchResults={!!searchResults}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

