import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (username, email, password) =>
    api.post('/auth/register', { username, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getCurrentUser: () => api.get('/auth/me'),
};

// Movie APIs
export const movieAPI = {
  getAllMovies: () => api.get('/movies'),
  getFeaturedMovies: () => api.get('/movies/featured'),
  getMovieById: (id) => api.get(`/movies/${id}`),
  getMoviesByGenre: (genre) => api.get(`/movies/genre/${genre}`),
  searchMovies: (query) => api.get('/movies/search', { params: { query } }),
};

// User APIs
export const userAPI = {
  addToWatchlist: (movieId) =>
    api.post('/users/watchlist', { movieId }),
  getWatchlist: () => api.get('/users/watchlist'),
  removeFromWatchlist: (movieId) =>
    api.delete('/users/watchlist', { data: { movieId } }),
  saveWatchHistory: (movieId, progress) =>
    api.post('/users/watch-history', { movieId, progress }),
  getWatchHistory: () => api.get('/users/watch-history'),
};

export default api;
