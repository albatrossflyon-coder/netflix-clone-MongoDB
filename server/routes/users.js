const express = require('express');
const {
  addToWatchlist,
  getWatchlist,
  removeFromWatchlist,
  saveWatchHistory,
  getWatchHistory,
} = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/watchlist', authMiddleware, addToWatchlist);
router.get('/watchlist', authMiddleware, getWatchlist);
router.delete('/watchlist', authMiddleware, removeFromWatchlist);
router.post('/watch-history', authMiddleware, saveWatchHistory);
router.get('/watch-history', authMiddleware, getWatchHistory);

module.exports = router;
