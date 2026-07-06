// Using mock in-memory database for user watchlist and history

// Add to watchlist
exports.addToWatchlist = async (req, res) => {
  try {
    const { movieId } = req.body;
    let user = global.userData[req.user.userId];

    // Auto-revive user in mock DB if session exists but data was lost (e.g. server restart)
    if (!user) {
      console.log(`Auto-reviving session for user: ${req.user.username}`);
      user = {
        _id: req.user.userId,
        username: req.user.username,
        watchlist: [],
        watchHistory: []
      };
      global.userData[req.user.userId] = user;
    }

    if (!user.watchlist) {
      user.watchlist = [];
    }

    if (!user.watchlist.includes(movieId)) {
      user.watchlist.push(movieId);
      global.persistDB();
    }

    res.status(200).json({ message: 'Added to watchlist' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add to watchlist', error: error.message });
  }
};

const axios = require('axios');

const fetchFromTMDB = async (endpoint) => {
  const API_KEY = "abeee34b271c7c9bf81235438e25134e";
  const separator = endpoint.includes('?') ? '&' : '?';
  const url = `https://api.themoviedb.org/3${endpoint}${separator}api_key=${API_KEY}`;
  
  const response = await axios.get(url, { headers: { accept: 'application/json' } });
  return response.data;
};

const mapMovieInfo = (tmdbMovie) => ({
  _id: tmdbMovie.id.toString(),
  title: tmdbMovie.title || tmdbMovie.name,
  description: tmdbMovie.overview,
  image: tmdbMovie.poster_path ? `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}` : null,
  backdropImage: tmdbMovie.backdrop_path ? `https://image.tmdb.org/t/p/original${tmdbMovie.backdrop_path}` : null,
  genre: tmdbMovie.genres ? tmdbMovie.genres.map(g => g.name) : [],
  rating: (tmdbMovie.vote_average || 0).toFixed(1),
  duration: tmdbMovie.runtime || 120,
  maturityRating: 'PG-13',
  videoUrl: 'https://www.youtube.com/embed/YoHD9XEInc0'
});

const getFullMovieData = async (movieId) => {
  try {
    // Attempt TMDB fetch
    const data = await fetchFromTMDB(`/movie/${movieId}?language=en-US`);
    return mapMovieInfo(data);
  } catch (err) {
    // Fallback to local
    return global.movieData?.find(m => m._id === String(movieId)) || null;
  }
};

// Get watchlist
exports.getWatchlist = async (req, res) => {
  try {
    let user = global.userData[req.user.userId];
    if (!user) return res.status(200).json([]);
    
    const watchlistIds = user.watchlist || [];
    const populated = await Promise.all(watchlistIds.map(id => getFullMovieData(id)));
    
    res.status(200).json(populated.filter(m => m !== null));
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch watchlist', error: error.message });
  }
};

// Remove from watchlist
exports.removeFromWatchlist = async (req, res) => {
  try {
    const { movieId } = req.body;
    const user = global.userData[req.user.userId];
    if (!user) return res.status(200).json({ message: 'User data not found, nothing to remove' });

    user.watchlist = (user.watchlist || []).filter(id => String(id) !== String(movieId));
    global.persistDB();

    res.status(200).json({ message: 'Removed from watchlist' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove from watchlist', error: error.message });
  }
};

// Save watch history
exports.saveWatchHistory = async (req, res) => {
  try {
    const { movieId, progress } = req.body;
    const user = global.userData[req.user.userId];

    if (!user.watchHistory) {
      user.watchHistory = [];
    }

    const historyItem = user.watchHistory.find(item => String(item.movieId) === String(movieId));
    if (historyItem) {
      historyItem.progress = progress;
      historyItem.watchedAt = new Date();
    } else {
      user.watchHistory.push({ movieId: String(movieId), progress, watchedAt: new Date() });
    }
    global.persistDB();

    res.status(200).json({ message: 'Watch history saved' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save watch history', error: error.message });
  }
};

// Get watch history
exports.getWatchHistory = async (req, res) => {
  try {
    const user = global.userData[req.user.userId];
    const historyList = user.watchHistory || [];
    
    const populated = await Promise.all(historyList.map(async (item) => ({
      ...item,
      movie: await getFullMovieData(item.movieId)
    })));

    res.status(200).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch watch history', error: error.message });
  }
};
