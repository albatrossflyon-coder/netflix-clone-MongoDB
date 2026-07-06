import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { movieAPI, userAPI } from '../services/api';
import { Hero, MovieRow } from '../components';

const Home = ({ user }) => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const res = await movieAPI.getAllMovies();
        setMovies(res.data);
      } catch (err) {
        console.error('Failed to fetch movies:', err);
        setError('Unable to load movies. Make sure the server is running!');
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // Cycle featured movie every 8 seconds
  useEffect(() => {
    if (movies.length > 0) {
      const interval = setInterval(() => {
        setFeaturedIndex((prev) => (prev + 1) % Math.min(movies.length, 5));
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [movies]);

  const handleAddToWatchlist = async (movieId) => {
    if (!user) {
      setError('Please login first');
      setTimeout(() => setError(''), 3000);
      return;
    }
    try {
      console.log('Sending AddToWatchlist request for ID:', movieId);
      const res = await userAPI.addToWatchlist(movieId);
      console.log('API Response:', res.data);
      setSuccessMsg('Successfully added to My List!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      console.error('Watchlist API Error:', err.response?.data || err.message);
      setError(`Could not add to list: ${err.response?.data?.message || 'Server error'}`);
      setTimeout(() => setError(''), 5000);
    }
  };

  const handlePlayMovie = (movieId) => {
    navigate(`/player/${movieId}`);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: '1.2rem', color: '#aaa' }}>
          <div style={{ marginBottom: '1rem' }}>🎬 Loading your movies...</div>
        </div>
      </div>
    );
  }

  const featured = movies[featuredIndex];

  // Helper to categorize movies from the single list we have
  const trending = movies.slice(0, 8);
  const popular = movies.slice(8, 15);
  const actionSciFi = movies.filter(m => 
    m.genre.some(g => ['Action', 'Sci-Fi', 'Adventure'].includes(g))
  );
  const dramas = movies.filter(m => 
    m.genre.some(g => ['Drama', 'Crime'].includes(g))
  );

  return (
    <div className="home-container">
      {error && <div className="error-message">⚠️ {error}</div>}
      {successMsg && <div className="success-message">✅ {successMsg}</div>}
      
      {movies.length > 0 && featured && (
        <Hero 
          movie={featured} 
          onAddToWatchlist={(id) => {
            console.log('Hero adding movie:', id);
            handleAddToWatchlist(id);
          }} 
        />
      )}
      
      <div className="rows-container">
        {movies.length > 0 ? (
          <>
            <MovieRow title="Trending Now" movies={trending} onAddToWatchlist={handleAddToWatchlist} onPlay={handlePlayMovie} />
            <MovieRow title="Popular on Netflix" movies={popular} onAddToWatchlist={handleAddToWatchlist} onPlay={handlePlayMovie} />
            <MovieRow title="Action & Sci-Fi" movies={actionSciFi} onAddToWatchlist={handleAddToWatchlist} onPlay={handlePlayMovie} />
            <MovieRow title="Critically Acclaimed Dramas" movies={dramas} onAddToWatchlist={handleAddToWatchlist} onPlay={handlePlayMovie} />
          </>
        ) : (
          <div className="no-movies-placeholder">
            <p>No movies available. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
