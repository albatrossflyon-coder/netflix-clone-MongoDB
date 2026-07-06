import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { movieAPI, userAPI } from '../services/api';
import { MovieCard } from '../components';

const Search = ({ user }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    const searchQuery = e.target.value;
    setQuery(searchQuery);
    
    if (searchQuery.trim().length > 0) {
      try {
        setLoading(true);
        const res = await movieAPI.searchMovies(searchQuery);
        setResults(res.data);
      } catch (err) {
        console.error('Search failed:', err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    } else {
      setResults([]);
    }
  };

  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState('');

  const handleAddToWatchlist = async (movieId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await userAPI.addToWatchlist(movieId);
      setSuccessMsg('Added to My List!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      console.error('Failed to add to watchlist:', err);
      setError('Failed to add to watchlist');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handlePlayMovie = (movieId) => {
    navigate(`/player/${movieId}`);
  };

  return (
    <div className="page-container search-page">
      {successMsg && <div className="success-message">✅ {successMsg}</div>}
      {error && <div className="error-message">⚠️ {error}</div>}
      <h1>Find your next favorite</h1>
      <div className="search-input-group">
        <input
          type="text"
          placeholder="Titles, genres, actors..."
          value={query}
          onChange={handleSearch}
          autoFocus
        />
      </div>
      <div className="search-results">
        {loading && (
          <div className="loading-spinner" style={{ minHeight: 'auto', padding: '2rem' }}>
            <div className="spinner"></div>
          </div>
        )}
        {!loading && results.length > 0 ? (
          <div className="search-grid-container">
            <p className="results-count">Found {results.length} result{results.length !== 1 ? 's' : ''}</p>
            <div className="movies-grid" style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
              gap: '20px',
              padding: '20px 0'
            }}>
              {results.map(movie => (
                <MovieCard 
                  key={movie._id} 
                  movie={movie} 
                  onAddToWatchlist={handleAddToWatchlist}
                  onPlay={handlePlayMovie}
                />
              ))}
            </div>
          </div>
        ) : (
          !loading && query && <p className="no-results">No movies found for "{query}"</p>
        )}
        {!query && !loading && (
          <div className="search-placeholder">
            <p>Start typing to search for movies, genres, or actors...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
