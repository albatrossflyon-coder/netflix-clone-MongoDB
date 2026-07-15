<p align="center">
  <img src="docs/banner.png" alt="Netflix Clone" width="100%"/>
</p>

# Netflix Clone - Full Stack Project

A complete Netflix clone built with React frontend and Node.js/Express backend with MongoDB database.

## Features

✅ **User Authentication** (Register, Login, JWT)
✅ **Browse Movies** (Featured, by Genre, Trending)
✅ **Search Functionality** (Full-text search)
✅ **Watchlist Management** (Add/Remove movies)
✅ **Watch History** (Track viewing progress)
✅ **Video Player** (Watch movies with progress tracking)
✅ **Responsive Design** (Mobile-friendly UI)
✅ **Modern React** (React Router, Hooks)

## Tech Stack

### Frontend
- React 18
- React Router v6
- Axios (API calls)
- Vite (Build tool)
- CSS3 (Responsive design)

### Backend
- Node.js & Express.js
- MongoDB (Database)
- JWT Authentication
- bcryptjs (Password hashing)

### Database
- MongoDB (Local or Atlas)

## Project Structure

```
netflix-clone/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── styles/        # CSS files
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── server/                 # Node.js Backend
    ├── models/            # MongoDB schemas
    ├── routes/            # API routes
    ├── controllers/       # Business logic
    ├── middleware/        # Auth middleware
    ├── index.js          # Main server file
    ├── package.json
    └── .env

```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB running locally or MongoDB Atlas URI
- Git

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd netflix-clone
```

### 2. Setup Backend

```bash
cd server

# Install dependencies
npm install

# Create .env file (already created, but update if needed)
# MONGODB_URI=mongodb://localhost:27017/netflix-clone
# JWT_SECRET=your_secret_key
# PORT=5000

# Start the server
npm run dev
# or for production
npm start
```

The backend will run on `http://localhost:5000`

### 3. Setup Frontend

```bash
cd ../client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173` (Vite default)

### 4. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB
# Start MongoDB service
mongod

# MongoDB will be at mongodb://localhost:27017
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/database`
4. Update `server/.env` with your connection string

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/featured` - Get featured movies
- `GET /api/movies/genre/:genre` - Get movies by genre
- `GET /api/movies/:id` - Get single movie
- `GET /api/movies/search?query=...` - Search movies
- `POST /api/movies` - Create movie (admin)

### User Actions
- `POST /api/users/watchlist` - Add to watchlist
- `GET /api/users/watchlist` - Get watchlist
- `DELETE /api/users/watchlist` - Remove from watchlist
- `POST /api/users/watch-history` - Save watch progress
- `GET /api/users/watch-history` - Get watch history

## Usage

### User Registration & Login
1. Click "Sign up" on the homepage
2. Create account with username, email, password
3. Login with email and password
4. JWT token is saved to localStorage

### Browse Movies
1. Home page shows featured, trending, and action movies
2. Hover over movie cards to see details
3. Click "+ Add" to add to watchlist

### Search
1. Go to Search page
2. Type movie title or description
3. View search results

### Watch Movie
1. Click on a movie to open player
2. Video plays with progress tracking
3. Progress is saved when pausing

### Watchlist
1. Go to "My List"
2. See all saved watchlist movies
3. Click remove to delete from watchlist

## Sample Data

To test the app with sample movies, run this in MongoDB CLI:

```javascript
db.movies.insertMany([
  {
    title: "Inception",
    description: "A skilled thief who steals corporate secrets...",
    image: "https://via.placeholder.com/300x450",
    backdropImage: "https://via.placeholder.com/1920x1080",
    genre: ["Sci-Fi", "Action", "Thriller"],
    rating: 8.8,
    duration: 148,
    releaseDate: new Date("2010-07-16"),
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy"],
    videoUrl: "https://example.com/inception.mp4",
    maturityRating: "PG-13",
    featured: true
  }
  // Add more movies...
])
```

## Development

### Available Scripts

**Backend:**
```bash
npm run dev     # Start with nodemon (hot reload)
npm start       # Start production server
```

**Frontend:**
```bash
npm run dev     # Start Vite dev server
npm run build   # Build for production
npm run preview # Preview production build
```

## Future Enhancements

- [ ] User profiles with avatars
- [ ] Movie ratings and reviews
- [ ] Recommendations algorithm
- [ ] Admin dashboard for movie management
- [ ] Payment integration
- [ ] Email verification
- [ ] Password reset
- [ ] Social sharing
- [ ] Viewing with friends
- [ ] Download for offline viewing

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
- Make sure MongoDB is running
- Check MongoDB URI in `.env`
- Verify network connection for Atlas

### CORS Error
- Backend CORS is configured for localhost:3000
- Update if frontend runs on different port
- In `server/index.js`, update CORS settings

### API Not Responding
- Check backend is running on port 5000
- Verify `.env` variables are set
- Check browser console for error messages

### Video Playback Issues
- Upload actual video files or use valid URLs
- Update `videoUrl` in movie data
- Check video format compatibility

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
1. Check troubleshooting section
2. Review code comments
3. Check MongoDB/Node.js documentation
4. Create an issue in the repository

---

**Made with ❤️ by Netflix Clone Team**
