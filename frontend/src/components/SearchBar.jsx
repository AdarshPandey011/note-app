import React, { useState } from 'react';
import api from '../utils/api';
import './SearchBar.css';

function SearchBar({ onSearch, onClear }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      onClear();
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await api.post('/search', { query });
      onSearch(response.data.results);
    } catch (err) {
      setError(err.response?.data?.error || 'Search failed');
      onClear();
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    onClear();
  };

  return (
    <div className="search-bar">
      <h2>AI Search</h2>
      <form onSubmit={handleSubmit}>
        <div className="search-input-group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes by meaning..."
            className="search-input"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="clear-btn"
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>
        <button type="submit" disabled={loading} className="search-btn">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
      {error && <div className="error-message">{error}</div>}
      <p className="search-hint">
        Use natural language to find notes by meaning, not just keywords.
      </p>
    </div>
  );
}

export default SearchBar;

