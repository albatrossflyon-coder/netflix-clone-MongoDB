# Netflix Clone - Setup & Installation Guide

Welcome! This guide will help you get the Netflix Clone fullstack app up and running.

## ✅ Prerequisites

Before you start, make sure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Local or Atlas) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** (Optional but recommended)

## 📋 Installation Steps

### Step 1: Install Backend Dependencies

```bash
cd server
npm install
```

This will install all required packages:
- Express.js (web framework)
- MongoDB (database driver)
- JWT (authentication)
- bcryptjs (password encryption)
- And more...

### Step 2: Install Frontend Dependencies

```bash
cd ../client
npm install
```

This will install:
- React (UI framework)
- Vite (build tool)
- React Router (navigation)
- Axios (API calls)
- And more...

### Step 3: Setup MongoDB

**Option A: Local MongoDB**

1. Install MongoDB Community Edition from [mongodb.com/try/download](https://www.mongodb.com/try/download/community)
2. Start MongoDB server:
   ```bash
   mongod
   ```
3. The connection string is: `mongodb://localhost:27017/netflix-clone`

**Option B: MongoDB Atlas (Cloud - Recommended for production)**

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Create a database user
5. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/database`)
6. Update `server/.env` with your connection string

### Step 4: Start Backend Server

```bash
cd server
npm run dev
```

You should see:
```
[nodemon] starting `node index.js`
Server is running on port 5000
```

### Step 5: Start Frontend Server

Open a new terminal:

```bash
cd client
npm run dev
```

You should see:
```
VITE v4.5.14  ready in 1461 ms
➜  Local:   http://127.0.0.1:5173/
```

### Step 6: Seed Database with Sample Movies

Open another terminal in the `server` folder and run:

```bash
npm run seed
```

This will add 10 sample movies to your database:
- Inception
- The Shawshank Redemption
- The Dark Knight
- Pulp Fiction
- Forrest Gump
- Interstellar
- The Matrix
- Gladiator
- Avatar
- Titanic

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing movies
✅ Added 10 sample movies to database
```

### Step 7: Open in Browser

Go to: **http://localhost:5173**

## 🎬 First Time Usage

1. **Create Account**
   - Click "Sign Up"
   - Fill in username, email, password
   - Submit

2. **Browse Movies**
   - You'll see featured movies on the home page
   - Scroll through different categories

3. **Search for Movies**
   - Click "Search" in the navbar
   - Type a movie title

4. **Add to Watchlist**
   - Hover over any movie card
   - Click "+ Add" button
   - Movie appears in "My List"

5. **Watch a Movie**
   - Click the play button on a movie card
   - Video player opens (sample video URL for demo)

## 📁 Project Structure

```
netflix-clone/
├── server/                           # Backend (Node.js)
│   ├── models/
│   │   ├── User.js                 # User schema
│   │   └── Movie.js                # Movie schema
│   ├── routes/
│   │   ├── auth.js                 # Authentication routes
│   │   ├── movies.js               # Movie routes
│   │   └── users.js                # User action routes
│   ├── controllers/
│   │   ├── authController.js       # Auth logic
│   │   ├── movieController.js      # Movie logic
│   │   └── userController.js       # User logic
│   ├── middleware/
│   │   └── auth.js                 # JWT verification
│   ├── index.js                    # Main server file
│   ├── seed.js                     # Database seeding script
│   ├── package.json
│   └── .env                        # Configuration (create this)
│
└── client/                           # Frontend (React)
    ├── src/
    │   ├── components/
    │   │   └── index.js            # Reusable components
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Search.jsx
    │   │   ├── Watchlist.jsx
    │   │   ├── Player.jsx
    │   │   └── MovieDetail.jsx
    │   ├── services/
    │   │   └── api.js              # API calls
    │   ├── styles/
    │   │   └── components.css       # Styling
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    ├── vite.config.js
    └── index.html
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/me` - Get current user (requires token)

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/featured` - Get featured movies
- `GET /api/movies/:id` - Get movie details
- `GET /api/movies/search?query=...` - Search movies

### User Actions (requires login)
- `POST /api/users/watchlist` - Add to watchlist
- `GET /api/users/watchlist` - Get your watchlist
- `DELETE /api/users/watchlist` - Remove from watchlist
- `POST /api/users/watch-history` - Save watch progress
- `GET /api/users/watch-history` - Get watch history

## ⚙️ Configuration

### Backend (.env file)

Create a `server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/netflix-clone
JWT_SECRET=your_super_secret_key_change_this
NODE_ENV=development
```

**Important**: 
- Change `JWT_SECRET` to something random and secure
- Update `MONGODB_URI` if using MongoDB Atlas

### Frontend (.env file)

Create a `client/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution:**
- Make sure MongoDB is running: `mongod`
- Or check your MongoDB Atlas connection string in `.env`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
- Another app is using port 5000
- Kill the process or use a different port

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Check backend is running on http://localhost:5000
- Verify frontend is on http://localhost:5173

### Movies Not Loading
```
No movies available yet. Admin: Add movies to get started!
```
**Solution:**
- Run the seed script: `npm run seed` (in server folder)

### Can't Login
```
Invalid credentials
```
**Solution:**
- Make sure you created an account first
- Check your email and password are correct
- Verify MongoDB is running and has data

## 🚀 Next Steps

1. **Customize Themes**
   - Edit colors in `client/src/styles/components.css`
   - Change `:root` variables

2. **Add More Movies**
   - Modify `server/seed.js` with your movie data
   - Re-run: `npm run seed`

3. **Deploy to Production**
   - Frontend: Deploy to Vercel, Netlify, or GitHub Pages
   - Backend: Deploy to Heroku, Railway, or AWS

4. **Add More Features**
   - User profiles with avatars
   - Movie ratings and reviews
   - Watch list sharing
   - Email notifications

## 📞 Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Look at browser console for errors (F12)
3. Check terminal output for error messages
4. Make sure all prerequisites are installed
5. Check that both servers are running

## 📚 Useful Commands

```bash
# Backend
npm run dev         # Start with hot reload
npm run seed        # Add sample movies
npm start           # Start production server

# Frontend
npm run dev         # Start dev server
npm run build       # Build for production
npm run preview     # Preview production build
```

## 🎉 You're All Set!

Your Netflix Clone is ready to use! Enjoy building and exploring your app.

---

**Made with ❤️ by Your Netflix Clone Team**
