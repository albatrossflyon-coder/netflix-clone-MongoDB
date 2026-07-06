import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { movieAPI, userAPI } from '../services/api';

const Player = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await movieAPI.getMovieById(id);
        setMovie(res.data);
      } catch (err) {
        console.error('Failed to fetch movie:', err);
      }
    };
    fetchMovie();
  }, [id]);

  const handleSaveProgress = async () => {
    try {
      await userAPI.saveWatchHistory(id, currentTime);
      console.log('Progress saved');
    } catch (err) {
      console.error('Failed to save progress:', err);
    }
  };

  return (
    <div className="player-container" style={{ backgroundColor: '#000', height: '100vh', position: 'relative' }}>
      <button 
        onClick={() => window.history.back()} 
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          zIndex: 100,
          background: 'rgba(0,0,0,0.5)',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1.2rem'
        }}
      >
        ❮ Back
      </button>

      {movie ? (
        <div style={{ width: '100%', height: '100%' }}>
          {movie.videoUrl?.includes('youtube.com/embed') ? (
            <iframe
              width="100%"
              height="100%"
              src={`${movie.videoUrl}?autoplay=1`}
              title={movie.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <video
              controls
              autoPlay
              style={{ width: '100%', height: '100%' }}
              src={movie.videoUrl}
              onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
              onPause={handleSaveProgress}
            />
          )}
        </div>
      ) : (
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
      )}
    </div>
  );
};

export default Player;
