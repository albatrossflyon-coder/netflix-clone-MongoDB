import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components.css';

export const Navbar = ({ user, onLogout }) => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          NETFLIX
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/search" className="nav-link">Search</Link>
          {user && <Link to="/watchlist" className="nav-link">My List</Link>}
          <div className="user-menu">
            {user ? (
              <div className="user-dropdown">
                <div className="user-name" onClick={() => setMenuOpen(!menuOpen)}>
                  <span>{user.username.charAt(0).toUpperCase()}</span>
                  <span>{user.username}</span>
                </div>
                {menuOpen && (
                  <button onClick={onLogout} className="logout-btn">Logout</button>
                )}
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="login-btn">Sign In</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

// SVG placeholder to use when TMDB or other images fail (works offline/without DNS)
const FALLBACK_IMAGE = `data:image/svg+xml;charset=UTF-8,%3Csvg width='300' height='169' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23141414'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='16' fill='%23666' text-anchor='middle' dy='.3em'%3EIMAGE PENDING%3C/text%3E%3C/svg%3E`;

export const MovieCard = ({ movie, onAddToWatchlist, onPlay }) => {
  const handleImageError = (e) => {
    e.target.onerror = null;
    // If the main image fails, use a clean SVG fallback with the title
    e.target.src = `data:image/svg+xml;charset=UTF-8,%3Csvg width='300' height='169' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23222'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='14' fill='%23eee' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(movie.title)}%3C/text%3E%3C/svg%3E`;
  };

  return (
    <div className="movie-card" onClick={() => onPlay?.(movie._id)}>
      <img 
        src={movie.image} 
        alt={movie.title} 
        className="movie-image" 
        onError={handleImageError}
        loading="lazy"
      />
      <div className="movie-overlay">
        <div className="movie-info-hover">
          <h3>{movie.title}</h3>
          <div className="hover-buttons">
            <button className="play-btn" onClick={(e) => { e.stopPropagation(); onPlay?.(movie._id); }}>▶</button>
            <button className="add-btn" onClick={(e) => { e.stopPropagation(); onAddToWatchlist?.(movie._id); }} title="Add to My List">+</button>
          </div>
          <p style={{ color: '#46d369', fontSize: '0.8rem', marginTop: '5px' }}>{movie.rating} Rating</p>
        </div>
      </div>
    </div>
  );
};

export const MovieRow = ({ title, movies, onAddToWatchlist, onPlay }) => {
  const containerRef = React.useRef(null);

  const scroll = (direction) => {
    const container = containerRef.current;
    if (!container) return;
    
    // Calculate scroll based on the visible width of the container
    const scrollAmount = container.clientWidth * 0.8;
    const targetScroll = direction === 'left' 
      ? container.scrollLeft - scrollAmount 
      : container.scrollLeft + scrollAmount;

    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="movies-scroll-container">
        <button className="scroll-btn left" onClick={() => scroll('left')} aria-label="Scroll Left">❮</button>
        <div className="movies-container" ref={containerRef}>
          {movies.length > 0 ? (
            movies.map((movie) => (
              <MovieCard 
                key={movie._id} 
                movie={movie} 
                onAddToWatchlist={onAddToWatchlist}
                onPlay={onPlay}
              />
            ))
          ) : (
            <div className="no-movies-placeholder">
              <p>No movies in this category</p>
            </div>
          )}
        </div>
        <button className="scroll-btn right" onClick={() => scroll('right')} aria-label="Scroll Right">❯</button>
      </div>
    </div>
  );
};

export const Hero = ({ movie, onAddToWatchlist }) => {
  if (!movie) return <div className="hero-placeholder" />;

  return (
    <div className="hero" style={{ 
      backgroundImage: `url(${movie.backdropImage || movie.image})` 
    }}>
      <div className="hero-content">
        <h1 className="hero-title">{movie.title}</h1>
        <div className="hero-metadata">
          <span className="rating-pill">⭐ {movie.rating || 'N/A'}</span>
          <span>{movie.duration} min</span>
          <span className="maturity-rating">{movie.maturityRating}</span>
        </div>
        <p className="hero-description">{movie.description}</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => window.location.href=`/player/${movie._id}`}>
            ▶ Play
          </button>
          <button className="btn btn-secondary" onClick={() => { console.log('Hero Add Clicked'); onAddToWatchlist?.(movie._id); }}>
            + My List
          </button>
        </div>
      </div>
    </div>
  );
};

export const LoadingSpinner = () => (
  <div className="loading-spinner">
    <div className="spinner"></div>
    <p>Loading...</p>
  </div>
);

export const ErrorMessage = ({ message, onClose }) => (
  <div className="error-message">
    <span>❌ {message}</span>
    {onClose && <button onClick={onClose} className="close-btn">×</button>}
  </div>
);

export const SuccessMessage = ({ message, onClose }) => (
  <div className="success-message">
    <span>✅ {message}</span>
    {onClose && <button onClick={onClose} className="close-btn">×</button>}
  </div>
);
