# ✈ TripDiary – Home Module

> **"Plan Better. Travel Happier. Remember Forever."**

Standalone single-page **Home Module** for TripDiary built with **React, Tailwind CSS, Lucide Icons, Node.js, Express.js, and MongoDB/Mongoose**.

## Features Included
- Hero destination search and quick region filters (`Tamil Nadu`, `Kerala`, `Goa`, `Rajasthan`, `Himachal Pradesh`, `International`)
- MongoDB-backed **Popular Destinations** and **Trending Travel Places** with destination highlight modal
- **Why Choose TripDiary**, **How It Works**, **Planning Features**, and **Traveler Reviews** sections
- MongoDB-backed **Newsletter** subscription (`POST /api/newsletter`)

## Project Structure
```text
tripdiary/
  backend/
    config/db.js
    controllers/destinationController.js
    controllers/miscController.js
    middleware/errorMiddleware.js
    models/Destination.js
    models/Misc.js
    routes/destinationRoutes.js
    routes/miscRoutes.js
    utils/seed.js
    utils/seedData.js
    server.js
  frontend/
    src/
      components/common/DestinationCard.jsx
      components/common/Footer.jsx
      components/common/Navbar.jsx
      components/common/SmartImage.jsx
      layouts/PublicLayout.jsx
      pages/public/HomePage.jsx
      services/api.js
      App.jsx
      main.jsx
  README.md
```

## Running Locally
1. Ensure MongoDB is running at `mongodb://127.0.0.1:27017` (or update `backend/.env`).
2. Start backend:
   ```powershell
   cd tripdiary/backend
   npm install
   npm run dev
   ```
3. Start frontend:
   ```powershell
   cd tripdiary/frontend
   npm install
   npm run dev
   ```
