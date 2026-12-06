import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Public Pages
import HomePage from './pages/public/HomePage';
import ExploreDestinationsPage from './pages/public/ExploreDestinationsPage';
import DestinationDetailPage from './pages/public/DestinationDetailPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Dashboard Pages
import DashboardPage from './pages/dashboard/DashboardPage';
import CreateTripPage from './pages/dashboard/CreateTripPage';
import EditTripPage from './pages/dashboard/EditTripPage';
import MyTripsPage from './pages/dashboard/MyTripsPage';
import TripDetailPage from './pages/dashboard/TripDetailPage';
import ItineraryOverviewPage from './pages/dashboard/ItineraryOverviewPage';
import TravelDiaryPage from './pages/dashboard/TravelDiaryPage';
import BudgetManagerPage from './pages/dashboard/BudgetManagerPage';
import WishlistPage from './pages/dashboard/WishlistPage';
import ProfilePage from './pages/dashboard/ProfilePage';
import AdminDashboardPage from './pages/dashboard/AdminDashboardPage';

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
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExploreDestinationsPage />} />
            <Route path="/destinations/:id" element={<DestinationDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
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
            <Route path="/trips" element={<MyTripsPage />} />
            <Route path="/trips/create" element={<CreateTripPage />} />
            <Route path="/trips/edit/:id" element={<EditTripPage />} />
            <Route path="/trips/:id" element={<TripDetailPage />} />
            <Route path="/itinerary" element={<ItineraryOverviewPage />} />
            <Route path="/diary" element={<TravelDiaryPage />} />
            <Route path="/budget" element={<BudgetManagerPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <AdminDashboardPage />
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
