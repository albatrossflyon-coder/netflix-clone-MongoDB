import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movieAPI, userAPI } from '../services/api';
import '../styles/components.css';

const MovieDetail = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const res = await movieAPI.getMovieById(id);
        setMovie(res.data);
      } catch (err) {
        setError('Failed to load movie details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  const handleAddToWatchlist = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await userAPI.addToWatchlist(id);
      setIsInWatchlist(true);
    } catch (err) {
      setError('Failed to add to watchlist');
    }
  };

  const handlePlayMovie = () => {
    navigate(`/player/${id}`);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        color: '#aaa'
      }}>
        Loading movie details...
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        color: '#ff0a16'
      }}>
        {error || 'Movie not found'}
      </div>
    );
  }

  return (
    <div className="movie-detail-container">
      {/* Hero Section */}
      <div className="hero movie-detail-hero" style={{ 
        backgroundImage: `linear-gradient(to top, var(--primary) 0%, transparent 60%), url(${movie.backdropImage})`,
        height: '70vh',
        marginBottom: '0'
      }}>
        <div className="hero-content">
          <h1 className="hero-title">{movie.title}</h1>
          <div className="hero-metadata">
            <span className="rating-pill">⭐ {movie.rating} Rating</span>
            <span>{movie.duration} min</span>
            <span className="maturity-rating">{movie.maturityRating}</span>
          </div>
          <p className="hero-description" style={{ maxWidth: '700px' }}>{movie.description}</p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={handlePlayMovie}>
               <span>▶</span> Play Now
            </button>
            <button 
              className={`btn btn-secondary ${isInWatchlist ? 'btn-success' : ''}`}
              onClick={handleAddToWatchlist}
            >
              <span>{isInWatchlist ? '✓' : '+'}</span> {isInWatchlist ? 'In My List' : 'Add to List'}
            </button>
          </div>
        </div>
      </div>

      {/* Movie Info Section */}
      <div className="container" style={{ paddingTop: '50px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 300px) 1fr', gap: '50px' }}>
          <div className="detail-poster">
            <img 
              src={movie.image} 
              alt={movie.title} 
              style={{ width: '100%', borderRadius: '8px', boxShadow: '0 0 30px rgba(0,0,0,0.5)' }} 
            />
          </div>
          
          <div className="detail-info">
            <div className="info-block">
              <h3>Cast</h3>
              <p>{movie.cast?.join(', ') || 'N/A'}</p>
            </div>
            
            <div className="info-block" style={{ marginTop: '30px' }}>
              <h3>Director</h3>
              <p>{movie.director}</p>
            </div>

            <div className="info-block" style={{ marginTop: '30px' }}>
              <h3>Genres</h3>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                {movie.genre?.map(g => (
                  <span key={g} className="genre-pill" style={{
                    background: 'var(--glass-light)',
                    padding: '5px 15px',
                    borderRadius: '20px',
                    fontSize: '0.9rem'
                  }}>{g}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
