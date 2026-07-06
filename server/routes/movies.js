const express = require('express');
const {
  getAllMovies,
  getFeaturedMovies,
  getMoviesByGenre,
  getMovieById,
  searchMovies,
  createMovie,
} = require('../controllers/movieController');

const router = express.Router();

router.get('/featured', getFeaturedMovies);
router.get('/search', searchMovies);
router.get('/genre/:genre', getMoviesByGenre);
router.get('/', getAllMovies);
router.get('/:id', getMovieById);
router.post('/', createMovie);

module.exports = router;
