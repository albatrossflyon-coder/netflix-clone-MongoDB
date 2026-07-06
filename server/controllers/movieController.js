const axios = require('axios');

const API_KEY = "abeee34b271c7c9bf81235438e25134e";

const fetchFromTMDB = async (endpoint) => {
  // Add ?, & and api_key properly based on if endpoint already has a ?
  const separator = endpoint.includes('?') ? '&' : '?';
  const url = `https://api.themoviedb.org/3${endpoint}${separator}api_key=${API_KEY}`;
  
  const response = await axios.get(url, {
    headers: { accept: 'application/json' }
  });
  return response.data;
};

const getGenreNames = (genreIds) => {
  if (!genreIds) return [];
  const map = {
    28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family', 14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie', 53: 'Thriller', 10752: 'War', 37: 'Western'
  };
  return genreIds.map(id => map[id]).filter(Boolean);
};

const mapMovieInfo = (tmdbMovie) => ({
  _id: tmdbMovie.id.toString(),
  title: tmdbMovie.title || tmdbMovie.name,
  description: tmdbMovie.overview,
  image: tmdbMovie.poster_path ? `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}` : null,
  backdropImage: tmdbMovie.backdrop_path ? `https://image.tmdb.org/t/p/original${tmdbMovie.backdrop_path}` : null,
  genre: tmdbMovie.genre_ids ? getGenreNames(tmdbMovie.genre_ids) : (tmdbMovie.genres ? tmdbMovie.genres.map(g => g.name) : []),
  rating: (tmdbMovie.vote_average || 0).toFixed(1),
  duration: 120, // Default duration
  maturityRating: 'PG-13', // Default maturity
  videoUrl: 'https://www.youtube.com/embed/YoHD9XEInc0' // Default fallback video
});

exports.getAllMovies = async (req, res) => {
  try {
    const data = await fetchFromTMDB('/movie/popular?language=en-US&page=1');
    res.status(200).json(data.results.map(mapMovieInfo));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch movies', error: error.message });
  }
};

exports.getFeaturedMovies = async (req, res) => {
  try {
    const data = await fetchFromTMDB('/trending/movie/week?language=en-US');
    res.status(200).json(data.results.map(mapMovieInfo));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch featured movies', error: error.message });
  }
};

exports.getMoviesByGenre = async (req, res) => {
  try {
    const genreMap = {
      'action': 28, 'comedy': 35, 'drama': 18, 'horror': 27, 'romance': 10749, 'sci-fi': 878, 'thriller': 53, 'animation': 16
    };
    const { genre } = req.params;
    const genreId = genreMap[genre.toLowerCase()] || 28;
    const data = await fetchFromTMDB(`/discover/movie?with_genres=${genreId}&language=en-US&page=1`);
    res.status(200).json(data.results.map(mapMovieInfo));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch movies by genre', error: error.message });
  }
};

exports.getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchFromTMDB(`/movie/${id}?append_to_response=videos&language=en-US`);
    const movie = mapMovieInfo(data);
    
    // Grab real Youtube trailer
    if (data.videos && data.videos.results?.length > 0) {
      const trailer = data.videos.results.find(v => v.type === 'Trailer' && v.site === 'YouTube') || data.videos.results[0];
      if (trailer?.site === 'YouTube') {
        movie.videoUrl = `https://www.youtube.com/embed/${trailer.key}`;
      }
    }
    
    movie.duration = data.runtime || 120;
    movie.genre = data.genres ? data.genres.map(g => g.name) : [];
    
    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch movie', error: error.message });
  }
};

exports.searchMovies = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(200).json([]);
    const data = await fetchFromTMDB(`/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`);
    res.status(200).json(data.results.map(mapMovieInfo));
  } catch (error) {
    res.status(500).json({ message: 'Search failed', error: error.message });
  }
};

exports.createMovie = async (req, res) => {
  res.status(403).json({ message: 'Cannot create local movies when using TMDB remote.' });
};
