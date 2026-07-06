# Netflix Clone - Quick Reference Guide

## 🎯 Quick Start (After Installation)

### Terminal 1: Start Backend
```bash
cd server
npm run dev
```
Expected output:
```
🎬 Netflix Clone Server
🚀 Server running on port 5000
```

### Terminal 2: Add Sample Data
```bash
cd server
npm run seed
```
Expected output:
```
✅ Connected to MongoDB
✅ Added 10 sample movies to database
```

### Terminal 3: Start Frontend
```bash
cd client
npm run dev
```
Expected output:
```
VITE v4.5.14  ready in 1461 ms
➜  Local:   http://127.0.0.1:5173/
```

### Then: Open Browser
```
http://localhost:5173
```

---

## 🔑 Test Accounts

After running the seed script, you can create a test account:

**Sign Up:**
- Username: `testuser`
- Email: `test@example.com`
- Password: `password123`

Then sign in with those credentials.

---

## 📱 Features Ready to Use

| Feature | Status | How To Use |
|---------|--------|-----------|
| User Registration | ✅ | Sign Up button |
| User Login | ✅ | Sign In button |
| Browse Movies | ✅ | Home page shows movies |
| Search Movies | ✅ | Click "Search" in navbar |
| Add to Watchlist | ✅ | Hover → Click "+ Add" |
| View Watchlist | ✅ | Click "My List" in navbar |
| Movie Details | ✅ | Click on any movie |
| Video Player | ✅ | Click play button |
| Watch History | ✅ | Automatically tracked |

---

## 🐛 Common Issues & Fixes

### Issue: "No movies available yet"
**Cause:** Database hasn't been seeded
**Fix:**
```bash
cd server
npm run seed
```

### Issue: Can't login after registration
**Cause:** Token not saved properly
**Fix:**
1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Check if `token` exists
4. Try logging in again

### Issue: "Failed to connect to MongoDB"
**Cause:** MongoDB service not running
**Fix:**
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Issue: Port 5000 already in use
**Cause:** Another app is using it
**Fix:**
1. Kill the process using port 5000
2. Or change PORT in `.env` file

### Issue: Styles not loading
**Cause:** CSS file path issue
**Fix:**
1. Stop frontend (`Ctrl+C`)
2. Delete `node_modules` in client folder
3. Run `npm install` again
4. Start with `npm run dev`

---

## 📝 API Testing

Test the API with curl or Postman:

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get All Movies
```bash
curl http://localhost:5000/api/movies
```

### Search Movies
```bash
curl "http://localhost:5000/api/movies/search?query=inception"
```

### Health Check
```bash
curl http://localhost:5000/api/health
```

---

## 🎨 Customization Tips

### Change Colors
Edit `client/src/styles/components.css`:
```css
:root {
  --primary-color: #000;
  --accent-color: #e50914;  /* Netflix red */
  --text-color: #fff;
}
```

### Add More Movies
Edit `server/seed.js` and add to `sampleMovies` array:
```javascript
{
  title: "My Movie",
  description: "Movie description",
  image: "https://example.com/image.jpg",
  // ...more fields
}
```

Then run:
```bash
npm run seed
```

### Change App Title
Edit `client/index.html`:
```html
<title>Netflix Clone</title>
```

---

## 📊 Database Structure

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  watchlist: [MovieId],
  watchHistory: [{movieId, watchedAt, progress}],
  createdAt: Date
}
```

### Movies Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  image: String (URL),
  backdropImage: String (URL),
  genre: [String],
  rating: Number,
  duration: Number,
  releaseDate: Date,
  director: String,
  cast: [String],
  videoUrl: String (URL),
  maturityRating: String,
  featured: Boolean,
  createdAt: Date
}
```

---

## 🔐 Security Notes

### Current Implementation
- ✅ Passwords hashed with bcryptjs
- ✅ JWT token authentication
- ✅ CORS enabled
- ✅ Input validation

### Before Production
- ⚠️ Change `JWT_SECRET` in `.env`
- ⚠️ Use environment variables for all secrets
- ⚠️ Add rate limiting
- ⚠️ Add input sanitization
- ⚠️ Use HTTPS only
- ⚠️ Add API key validation

---

## 📦 Available Scripts

### Backend
```bash
npm run dev      # Start with hot reload (nodemon)
npm run seed     # Add 10 sample movies
npm start        # Start production server
```

### Frontend
```bash
npm run dev      # Start dev server on port 5173
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## 🚀 Next Improvements

### Phase 1 (Easy)
- [ ] Add user profile page
- [ ] Add ratings/reviews
- [ ] Add favorites feature
- [ ] Improve search filters

### Phase 2 (Medium)
- [ ] User recommendation engine
- [ ] Social sharing
- [ ] Trailer videos
- [ ] Community reviews

### Phase 3 (Hard)
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] Advanced analytics
- [ ] Multi-language support

---

## 📞 Debugging Tips

1. **Check Browser Console**
   - F12 → Console tab
   - Look for red errors

2. **Check Network Tab**
   - F12 → Network tab
   - See API requests/responses

3. **Check Terminal Output**
   - Backend errors show in server terminal
   - Frontend errors show in client terminal

4. **Enable Debug Mode**
   - Add `localStorage.setItem('debug', 'true')`
   - Check console for debug logs

5. **Test API Directly**
   - Visit: `http://localhost:5000/api/health`
   - Should return JSON with status

---

## 📚 Learn More

- **Vite Docs**: https://vitejs.dev/
- **React Docs**: https://react.dev/
- **Express Docs**: https://expressjs.com/
- **MongoDB Docs**: https://docs.mongodb.com/
- **JWT Docs**: https://jwt.io/

---

## ✨ You're All Set!

Your Netflix Clone is ready for development and customization.
Happy coding! 🎉
