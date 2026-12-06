# ✈ TripDiary – Complete Travel Planning Web Application

> **"Plan Better. Travel Happier. Remember Forever."**  
> *Your Journey, Your Memories, Your Story.*

TripDiary is a full-stack MERN travel planning web application built with **React, Tailwind CSS, Lucide Icons, Node.js, Express.js, and MongoDB/Mongoose**.

---

## Key Features

- **Home & Discovery**: Hero search, Popular Destinations, Trending Places, Why Choose TripDiary, How It Works, Testimonials, and MongoDB-backed Newsletter & Contact forms.
- **Explore Destinations**: 23 curated Indian & International destinations across **Tamil Nadu, Kerala, Karnataka, Goa, Rajasthan, Himachal Pradesh**, and global icons (**Bali, Paris, Kyoto, Swiss Alps, Santorini, Dubai**), with filters for Country, State, Budget Range, Travel Type, and Category, plus individual destination detail pages.
- **Authentication & Role-Based Access**: Registration (with validation, duplicate email protection, password hashing via `bcryptjs`), Login (`Remember Me` + Forgot/Reset Password), JWT protected routes, and role-based Admin Console.
- **User Dashboard**: Personalized welcome banner, live stats (Total trips, Upcoming, Completed, Total budget, Saved wishlist), Quick Actions, Recent & Upcoming trips, Saved Destinations, and Budget Overview.
- **Create & Manage Trips**: Full trip CRUD, status management (`Planning`, `Upcoming`, `Ongoing`, `Completed`, `Cancelled`), and one-click Trip Duplication (cloning itineraries).
- **Day-Wise Itinerary Planner**: Interactive timeline layout supporting adding/editing/deleting days and activities, estimated expense tracking, notes, Up/Down activity reordering persisted in MongoDB, and clean print-ready styling (`Print Itinerary`).
- **My Travel Diary & Budget Manager**: Capture travel stories with moods, highlights, and photos linked to trips, plus cross-trip budget tracking.

---

## Project Structure

```text
tripdiary/
  backend/
    config/         # MongoDB connection
    controllers/    # Auth, Destinations, Trips, Itinerary, Diary, Misc, Admin
    middleware/     # JWT protection, role authorization, error handling
    models/         # Mongoose schemas (User, Destination, Trip, DiaryEntry, Misc)
    routes/         # Express REST API routes
    utils/          # JWT helper & auto-seed dataset (22 destinations + demo accounts)
    server.js       # Express entry point
  frontend/
    src/
      components/   # Navbar, Footer, DestinationCard, DashboardSidebar, ProtectedRoute
      context/      # AuthContext (JWT, Wishlist, Remember Me)
      layouts/      # PublicLayout & DashboardLayout
      pages/        # Public, Auth, and Dashboard pages
      services/     # Axios API client
      App.jsx       # React Router setup
      main.jsx
  README.md
```

---

## Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB** (Community Server running locally on `mongodb://127.0.0.1:27017` or MongoDB Atlas URI)

---

## Installation & Running Locally

### 1. Start MongoDB
Make sure MongoDB is running locally on port `27017`. On Windows (if installed in `C:\Program Files\MongoDB\Server\8.0\bin`):
```powershell
mkdir -Force .\mongodb-data
& "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath .\mongodb-data
```

### 2. Install & Start Backend
```bash
cd tripdiary/backend
npm install
npm run dev
```
> The backend runs on `http://localhost:5000` and **automatically seeds** 23 destinations, demo traveler data, and an admin user on first startup.  
> To manually re-seed at any time: `npm run seed`

### 3. Install & Start Frontend
Open a second terminal:
```bash
cd tripdiary/frontend
npm install
npm run dev
```
> The frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

---

## Demo Accounts

- **Traveler Account**: `arjun@tripdiary.com` / `Password@123`
- **Admin Account**: `admin@tripdiary.com` / `Admin@123`
