import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Member 1 – Home Module
import Home from './modules/home/Home';

// Member 2 – Authentication Module
import Login from './modules/authentication/Login';
import Register from './modules/authentication/Register';
import ForgotPassword from './modules/authentication/ForgotPassword';
import ResetPassword from './modules/authentication/ResetPassword';
import Profile from './modules/authentication/Profile';

// Member 3 – Destination Management Module
import DestinationList from './modules/destinations/DestinationList';
import DestinationDetails from './modules/destinations/DestinationDetails';
import Favorites from './modules/destinations/Favorites';

// Member 4 – Trip Management Module
import CreateTrip from './modules/trip-management/CreateTrip';
import EditTrip from './modules/trip-management/EditTrip';
import MyTrips from './modules/trip-management/MyTrips';
import UpcomingTrips from './modules/trip-management/UpcomingTrips';
import CompletedTrips from './modules/trip-management/CompletedTrips';

// Member 5 – Itinerary & Budget Module
import Itinerary from './modules/itinerary-budget/Itinerary';
import BudgetCalculator from './modules/itinerary-budget/BudgetCalculator';

// Member 6 – Travel Diary & Admin Module
import TravelDiary from './modules/travel-diary/TravelDiary';
import AdminDashboard from './modules/travel-diary/AdminDashboard';

// Shared / Preserved Supporting Pages
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import TripDetailPage from './pages/dashboard/TripDetailPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: '12px',
              background: '#0f172a',
              color: '#fff',
              fontSize: '13px',
              fontWeight: 600,
            },
          }}
        />
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<DestinationList />} />
            <Route path="/destinations/:id" element={<DestinationDetails />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
          </Route>

          {/* Protected Dashboard Routes */}
          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/trips" element={<MyTrips />} />
            <Route path="/trips/upcoming" element={<UpcomingTrips />} />
            <Route path="/trips/completed" element={<CompletedTrips />} />
            <Route path="/trips/create" element={<CreateTrip />} />
            <Route path="/trips/edit/:id" element={<EditTrip />} />
            <Route path="/trips/:id" element={<TripDetailPage />} />
            <Route path="/itinerary" element={<Itinerary />} />
            <Route path="/diary" element={<TravelDiary />} />
            <Route path="/budget" element={<BudgetCalculator />} />
            <Route path="/wishlist" element={<Favorites />} />
            <Route path="/profile" element={<Profile />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
