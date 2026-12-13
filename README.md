# TripDiary

TripDiary is a full-stack travel planning and journaling application. Travelers can discover destinations, plan trips and itineraries, track trip expenses, save destinations, and record travel diary entries. An administrator can manage destinations.

## Project objectives

- Make destination discovery and trip planning available in one application.
- Help travelers organize itineraries, budgets, and trip-related memories.
- Provide account-based access to personal travel data and administrative destination management.

## Features

- Browse, search, filter, and view destination details.
- Register and sign in, manage a profile, and reset a forgotten password.
- Create, edit, view, duplicate, and delete trips.
- Organize trip itineraries by day and activity, including estimated expenses.
- Record trip expenses and travel diary entries.
- Save destinations to a personal wishlist.
- Access an administrator dashboard to manage destinations.
- Submit contact forms and subscribe to the newsletter.
- Automatically initialize destination and sample application data when the backend starts with an empty destination collection.

## Technologies

- **Frontend:** React, Vite, React Router, Axios, Tailwind CSS, Lucide React
- **Backend:** Node.js, Express, Mongoose, MongoDB
- **Authentication and middleware:** JSON Web Tokens, bcryptjs, CORS, dotenv

## Project structure

```text
TripDairy-New/
  backend/
    config/         MongoDB connection
    controllers/    API request handlers
    middleware/     Authentication and error handling
    models/         Mongoose data models
    routes/         Express API routes
    utils/          Token and seed-data helpers
    .env.example    Backend environment-variable template
    server.js       API entry point
  frontend/
    src/
      components/   Shared and dashboard components
      context/      Authentication context
      layouts/      Public and dashboard layouts
      pages/        Public, authentication, and dashboard pages
      services/     API client
    vite.config.js
  README.md
```

## Prerequisites

- Node.js and npm
- MongoDB, either a local instance or a MongoDB connection URI

## Configuration

The backend loads environment variables from `backend/.env`. From the repository root, copy the provided template and edit the values as needed:

```powershell
Copy-Item backend\.env.example backend\.env
```

| Variable | Purpose | Default or template value |
| --- | --- | --- |
| `PORT` | Backend HTTP port | `5000` |
| `MONGO_URI` | MongoDB connection URI | `mongodb://127.0.0.1:27017/tripdiary_db` |
| `JWT_SECRET` | Secret used to sign authentication tokens | Set a private value; the template contains a placeholder |
| `JWT_EXPIRE` | Token expiry duration | `7d` |
| `CLIENT_URL` | Allowed frontend origin for CORS | `http://localhost:5173` |
| `NODE_ENV` | Runtime environment; controls whether error stack traces are returned | No application-specific default |
| `VITE_API_URL` | Optional frontend API base URL | `/api` |

The backend has code-level fallbacks for `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRE`, and `CLIENT_URL`. Set a unique `JWT_SECRET` rather than relying on its development fallback, especially outside local development. `VITE_API_URL` is only needed when the API is not reached through the Vite `/api` proxy.

## Installation and running locally

Start MongoDB first and ensure the URI in `backend/.env` points to it. Then, from the repository root, install and start the backend:

```powershell
cd backend
npm install
npm run dev
```

The API listens on `http://localhost:5000` by default. Its health endpoint is `http://localhost:5000/api/health`. On startup, the backend initializes seed data if there are no destinations in the database.

In a second terminal, from the repository root, install and start the frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:5000` by default.

To create a production frontend build, run `npm run build` from `frontend`. The backend can be started with `npm start` from `backend`.

## GitHub

- **Repository:** [MCA-Commits/tripdairy](https://github.com/MCA-Commits/tripdairy)
- **Working branch:** `abi`
- **Remote:** `origin` (`https://github.com/MCA-Commits/tripdairy.git`)
