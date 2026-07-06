import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import { MovieCard } from '../components';

const Watchlist = ({ user }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchWatchlist();
  }, [user, navigate]);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      const res = await userAPI.getWatchlist();
      setWatchlist(res.data);
    } catch (err) {
      console.error('Failed to fetch watchlist:', err);
      setError('Failed to load your watchlist');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWatchlist = async (movieId) => {
    try {
      await userAPI.removeFromWatchlist(movieId);
      setWatchlist(watchlist.filter(movie => movie._id !== movieId));
    } catch (err) {
      console.error('Failed to remove from watchlist:', err);
      setError('Failed to remove from watchlist');
    }
  };

  const handlePlayMovie = (movieId) => {
    navigate(`/player/${movieId}`);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        color: '#aaa'
      }}>
        Loading your watchlist...
      </div>
    );
  }

  return (
    <div className="page-container search-page">
      <h1>📺 My Watchlist</h1>
      {error && <div className="error-message">⚠️ {error}</div>}
      
      {watchlist.length > 0 ? (
        <div className="watchlist-grid-container">
          <p style={{ color: '#aaa', marginBottom: '2rem' }}>
            You have {watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} in your list
          </p>
          <div className="movies-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
            gap: '20px',
            padding: '20px 0'
          }}>
            {watchlist.map(movie => (
              <MovieCard 
                key={movie._id} 
                movie={movie} 
                onAddToWatchlist={handleRemoveFromWatchlist}
                onPlay={handlePlayMovie}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-placeholder">
          <p>Your list is empty.</p>
          <button 
            onClick={() => navigate('/search')}
            className="login-btn"
            style={{ margin: '20px auto', display: 'block' }}
          >
            Find something to watch
          </button>
        </div>
      )}
    </div>
  );
};

export default Watchlist;
