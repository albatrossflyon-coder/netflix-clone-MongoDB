const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  backdropImage: {
    type: String,
  },
  genre: [{
    type: String,
  }],
  rating: {
    type: Number,
    min: 0,
    max: 10,
  },
  duration: Number, // in minutes
  releaseDate: Date,
  director: String,
  cast: [String],
  videoUrl: {
    type: String,
    required: true,
  },
  maturityRating: {
    type: String,
    enum: ['G', 'PG', 'PG-13', 'R', 'NC-17'],
    default: 'PG-13',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Movie', movieSchema);
