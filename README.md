# ✈ TripDiary – Complete Travel Planning Web Application

> **"Plan Better. Travel Happier. Remember Forever."**  
> *Your Journey, Your Memories, Your Story.*

TripDiary is a full-stack MERN travel planning web application built with **React, Tailwind CSS, Lucide Icons, Node.js, Express.js, and MongoDB/Mongoose**, organized into **6 modular feature teams**.

---

## Team Modules & GitHub Branches

| Member | Module | Frontend Folder | Backend Folder | GitHub Branch |
| --- | --- | --- | --- | --- |
| **Member 1** | Home Page | `frontend/src/modules/home/` (`Home.jsx`, `Home.css`, `Hero.jsx`, `FeaturedDestinations.jsx`, `PopularPlaces.jsx`) | — (consumes `/api/destinations`, `/api/newsletter`) | `feature/home-page` |
| **Member 2** | Authentication | `frontend/src/modules/authentication/` (`Login.jsx`, `Register.jsx`, `ForgotPassword.jsx`, `ResetPassword.jsx`, `Profile.jsx`, `Auth.css`) | `backend/modules/authentication/` (`auth.controller.js`, `auth.routes.js`, `auth.service.js`) | `feature/authentication` |
| **Member 3** | Destination Management | `frontend/src/modules/destinations/` (`DestinationList.jsx`, `DestinationDetails.jsx`, `DestinationSearch.jsx`, `DestinationFilter.jsx`, `Favorites.jsx`, `Destinations.css`) | `backend/modules/destinations/` (`destination.controller.js`, `destination.routes.js`, `destination.service.js`) | `feature/destinations` |
| **Member 4** | Trip Management | `frontend/src/modules/trip-management/` (`CreateTrip.jsx`, `EditTrip.jsx`, `MyTrips.jsx`, `UpcomingTrips.jsx`, `CompletedTrips.jsx`, `TripManagement.css`) | `backend/modules/trips/` (`trip.controller.js`, `trip.routes.js`, `trip.service.js`) | `feature/trip-management` |
| **Member 5** | Itinerary & Budget | `frontend/src/modules/itinerary-budget/` (`Itinerary.jsx`, `DayPlanner.jsx`, `ActivityManager.jsx`, `BudgetCalculator.jsx`, `ExpenseTracker.jsx`, `Itinerary.css`) | `backend/modules/itinerary/` (`itinerary.controller.js`, `itinerary.routes.js`) & `backend/modules/expenses/` (`expense.controller.js`, `expense.routes.js`) | `feature/itinerary-budget` |
| **Member 6** | Travel Diary & Admin | `frontend/src/modules/travel-diary/` (`TravelDiary.jsx`, `AddMemory.jsx`, `PhotoGallery.jsx`, `MemoryDetails.jsx`, `AdminDashboard.jsx`, `UserManagement.jsx`, `TravelDiary.css`) | `backend/modules/diary/` (`diary.controller.js`, `diary.routes.js`) | `feature/diary-admin` |

### Shared Files (Coordinate Before Editing)
- **Frontend**: `frontend/src/App.jsx`, `frontend/src/main.jsx`, `frontend/src/index.css`, `frontend/src/services/api.js`, `frontend/src/components/Navbar.jsx`, `frontend/src/components/Footer.jsx`, `frontend/src/components/common/`, `frontend/src/components/dashboard/`, `frontend/src/context/AuthContext.jsx`, `frontend/src/layouts/`
- **Backend**: `backend/server.js`, `backend/config/db.js`, `backend/models/`, `backend/middleware/`, `backend/controllers/adminController.js`, `backend/controllers/miscController.js`, `backend/routes/adminRoutes.js`, `backend/routes/miscRoutes.js`, `backend/utils/`

### Git Workflow for Team Members
All 6 feature branches are branched from the latest `main`:
1. Checkout your assigned branch: `git checkout <your-feature-branch>`
2. Work only inside your assigned module folders.
3. Commit only your module changes and push: `git push origin <your-feature-branch>`
4. Open a Pull Request into `main` and wait for team leader approval before merging.

---

## Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB** (Community Server running locally on `mongodb://127.0.0.1:27017` or MongoDB Atlas URI)

---

## Installation & Running Locally

### 1. Start MongoDB
Make sure MongoDB is running locally on port `27017`. On Windows:
```powershell
mkdir -Force .\mongodb-data
& "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath .\mongodb-data
```

### 2. Install & Start Backend
```powershell
cd tripdiary/backend
npm install
npm run dev
```
> Runs on `http://localhost:5000` and **automatically seeds** 23 destinations, demo traveler data, and an admin user on first startup (`npm run seed` to re-seed manually).

### 3. Install & Start Frontend
```powershell
cd tripdiary/frontend
npm install
npm run dev
```
> Runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

---

## Demo Accounts

- **Traveler Account**: `arjun@tripdiary.com` / `Password@123`
- **Admin Account**: `admin@tripdiary.com` / `Admin@123`
