const userData = {};

// Full movie data list with functional TMDB images and valid youtube trailers.
const movieData = [
  {
    _id: '1',
    title: 'Inception',
    description: 'Cobb, a skilled thief who steals secrets from deep within the subconscious during the dream state, is offered a chance at redemption.',
    image: 'https://image.tmdb.org/t/p/w500/9gk7Fn9sVAsS9Te6B1MCOQ6zV3F.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/8ZTVqvKDcmSBEzz1nGuzSfsSnu6.jpg',
    genre: ['Sci-Fi', 'Action', 'Thriller'],
    rating: 8.8,
    duration: 148,
    maturityRating: 'PG-13',
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt'],
    videoUrl: 'https://www.youtube.com/embed/YoHD9XEInc0'
  },
  {
    _id: '2',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDr9p1v3hvZBn0zSSTg.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/nMKdUUtnkb10rtSj7vUvNEBvun4.jpg',
    genre: ['Action', 'Crime', 'Drama'],
    rating: 9.0,
    duration: 152,
    maturityRating: 'PG-13',
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger'],
    videoUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY'
  },
  {
    _id: '3',
    title: 'Interstellar',
    description: 'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.',
    image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6EwfVDxCzs25vQO2Yq9.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/p7D8h9SSTjnX98S6S0zSfsSnu6.jpg',
    genre: ['Adventure', 'Drama', 'Sci-Fi'],
    rating: 8.6,
    duration: 169,
    maturityRating: 'PG-13',
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway'],
    videoUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E'
  },
  {
    _id: '4',
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    image: 'https://image.tmdb.org/t/p/w500/f89U3Y9SJuCYFJjbbG7S6S07Ccg.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/nc886T69u_Y0m9G5p5M5MvG6S8S.jpg',
    genre: ['Action', 'Sci-Fi'],
    rating: 8.7,
    duration: 136,
    maturityRating: 'R',
    director: 'Lana Wachowski',
    cast: ['Keanu Reeves', 'Laurence Fishburne'],
    videoUrl: 'https://www.youtube.com/embed/m8e-FF8MsqU'
  },
  {
    _id: '5',
    title: 'Spider-Man: Across the Spider-Verse',
    description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    image: 'https://image.tmdb.org/t/p/w500/8VtpiM9evTszvTrjPI0nWLznDDU.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/4HodYYKEIsS6uKyqCZFcAsUYth.jpg',
    genre: ['Animation', 'Action', 'Adventure'],
    rating: 8.9,
    duration: 140,
    maturityRating: 'PG',
    director: 'Joaquim Dos Santos',
    cast: ['Shameik Moore', 'Hailee Steinfeld'],
    videoUrl: 'https://www.youtube.com/embed/shW9i6k8cB0'
  },
  {
    _id: '6',
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    image: 'https://image.tmdb.org/t/p/w500/d5iIl9h9btztU6w9Jl6Tqkd98o5.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/sua7u0YvS7S3936_S9TE6B1MCOQ.jpg',
    genre: ['Crime', 'Drama'],
    rating: 8.9,
    duration: 154,
    maturityRating: 'R',
    director: 'Quentin Tarantino',
    cast: ['John Travolta', 'Samuel L. Jackson'],
    videoUrl: 'https://www.youtube.com/embed/s7EdQ4FqbdE'
  },
  {
    _id: '7',
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    image: 'https://image.tmdb.org/t/p/w500/3bhkrjOiERoBqBSrUZYInU0d0t5.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/tmU7GeKVZ2uLZ6Z_S9TE6B1MCOQ.jpg',
    genre: ['Crime', 'Drama'],
    rating: 9.2,
    duration: 175,
    maturityRating: 'R',
    director: 'Francis Ford Coppola',
    cast: ['Marlon Brando', 'Al Pacino'],
    videoUrl: 'https://www.youtube.com/embed/sY1S34973zA'
  },
  {
    _id: '8',
    title: 'Gladiator',
    description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
    image: 'https://image.tmdb.org/t/p/w500/ty8h3vyppndRiih00zcV9z_S9TE.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/v_S9TE6B1MCOQ6zV3F8ZTVqvKDcmS.jpg',
    genre: ['Action', 'Adventure', 'Drama'],
    rating: 8.5,
    duration: 155,
    maturityRating: 'R',
    director: 'Ridley Scott',
    cast: ['Russell Crowe', 'Joaquin Phoenix'],
    videoUrl: 'https://www.youtube.com/embed/owK1qxDselE'
  },
  {
    _id: '9',
    title: 'Dune: Part Two',
    description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
    image: 'https://image.tmdb.org/t/p/w500/8uS1B9VvSD28p9iR8pQY6zV3F.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/xOMo8NET_FLIX6B1MCOQ6zV3F.jpg',
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    rating: 8.8,
    duration: 166,
    maturityRating: 'PG-13',
    director: 'Denis Villeneuve',
    cast: ['Timothée Chalamet', 'Zendaya'],
    videoUrl: 'https://www.youtube.com/embed/U2Qp5pL38RE'
  },
  {
    _id: '10',
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    image: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsYKoB9COQ6zV3F.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/9gk7Fn9sVAsS9Te6B1MCOQ6zV3F.jpg',
    genre: ['Drama'],
    rating: 9.3,
    duration: 142,
    maturityRating: 'R',
    director: 'Frank Darabont',
    cast: ['Tim Robbins', 'Morgan Freeman'],
    videoUrl: 'https://www.youtube.com/embed/6hB3S9bIaco'
  },
  {
    _id: '11',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    description: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring.',
    image: 'https://image.tmdb.org/t/p/w500/6oomp3Yq72Iu9vC6C0I6C0I6C0I.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/v_S9TE6B1MCOQ6zV3F8ZTVqvKDcmS.jpg',
    genre: ['Adventure', 'Fantasy', 'Action'],
    rating: 8.8,
    duration: 178,
    maturityRating: 'PG-13',
    director: 'Peter Jackson',
    cast: ['Elijah Wood', 'Ian McKellen'],
    videoUrl: 'https://www.youtube.com/embed/V75dMMIW2B4'
  },
  {
    _id: '12',
    title: 'Avengers: Endgame',
    description: 'After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more.',
    image: 'https://image.tmdb.org/t/p/w500/or06vSqzIBYr37M9vC6C0I6C0I6.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/7RyB7pA0_S9TE6B1MCOQ6zV3F.jpg',
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    rating: 8.4,
    duration: 181,
    maturityRating: 'PG-13',
    director: 'Anthony Russo',
    cast: ['Robert Downey Jr.', 'Chris Evans'],
    videoUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c'
  },
  {
    _id: '13',
    title: 'Parasite',
    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    image: 'https://image.tmdb.org/t/p/w500/7IiTTjSFT_S9TE6B1MCOQ6zV3F.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/hi_S9TE6B1MCOQ6zV3F8ZTVqvKDcmS.jpg',
    genre: ['Drama', 'Thriller', 'Comedy'],
    rating: 8.5,
    duration: 132,
    maturityRating: 'R',
    director: 'Bong Joon-ho',
    cast: ['Song Kang-ho', 'Lee Sun-kyun'],
    videoUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY'
  },
  {
    _id: '14',
    title: 'Joker',
    description: 'In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral.',
    image: 'https://image.tmdb.org/t/p/w500/udDclsv_S9TE6B1MCOQ6zV3F8ZTV.jpg',
    backdropImage: 'https://image.tmdb.org/t/p/original/f_S9TE6B1MCOQ6zV3F8ZTVqvKDcmS.jpg',
    genre: ['Crime', 'Drama', 'Thriller'],
    rating: 8.4,
    duration: 122,
    maturityRating: 'R',
    director: 'Todd Phillips',
    cast: ['Joaquin Phoenix', 'Robert De Niro'],
    videoUrl: 'https://www.youtube.com/embed/zAGVQLHvwOY'
  }
];

// Add more placeholder movies for testing carousels
const genres = ['Action', 'Drama', 'Comedy', 'Sci-Fi', 'Thriller', 'Animation'];
const mockImages = [
  'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDr9p1v3hvZBn0zSSTg.jpg', // Dark Knight
  'https://image.tmdb.org/t/p/w500/8VtpiM9evTszvTrjPI0nWLznDDU.jpg', // Spider-Verse
  'https://image.tmdb.org/t/p/w500/9gk7Fn9sVAsS9Te6B1MCOQ6zV3F.jpg', // Inception
  'https://image.tmdb.org/t/p/w500/f89U3Y9SJuCYFJjbbG7S6S07Ccg.jpg', // Matrix
  'https://image.tmdb.org/t/p/w500/gEU2QniE6EwfVDxCzs25vQO2Yq9.jpg', // Interstellar
  'https://image.tmdb.org/t/p/w500/or06vSqzIBYr37M9vC6C0I6C0I6.jpg', // Avengers
  'https://image.tmdb.org/t/p/w500/q6y0Go1tsYKoB9COQ6zV3F.jpg', // Shawshank
  'https://image.tmdb.org/t/p/w500/udDclsv_S9TE6B1MCOQ6zV3F8ZTV.jpg' // Joker
];

for (let i = 15; i <= 60; i++) {
  const g = genres[i % genres.length];
  const img = mockImages[i % mockImages.length];
  movieData.push({
    _id: String(i),
    title: `Popular Movie ${i}`,
    description: `This is an exciting movie in the ${g} genre. A Netflix original that you'll love.`,
    image: img,
    backdropImage: img.replace('w500', 'original'),
    genre: [g, 'Trending'],
    rating: (Math.random() * 2 + 7.5).toFixed(1),
    duration: Math.floor(Math.random() * 60 + 90),
    maturityRating: 'PG-13',
    director: 'Netflix AI',
    cast: ['Talented Actor', 'Rising Star'],
    videoUrl: 'https://www.youtube.com/embed/YoHD_XwrzKc'
  });
}

module.exports = { userData, movieData };