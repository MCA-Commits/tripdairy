import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Lock, Mail, Plane, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SmartImage from '../../components/common/SmartImage';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password }, rememberMe);
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoUser = () => {
    setEmail('arjun@tripdiary.com');
    setPassword('Password@123');
    setError('');
  };

  const fillDemoAdmin = () => {
    setEmail('admin@tripdiary.com');
    setPassword('Admin@123');
    setError('');
  };

  return (
    <div className="flex min-h-[calc(100vh-72px)] bg-slate-50">
      {/* Left Visual */}
      <div className="relative hidden w-1/2 overflow-hidden bg-slate-900 lg:block">
        <SmartImage
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85"
          alt="Travel mountains"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-blue-950/50 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold backdrop-blur">
            <Plane className="h-4 w-4 text-orange-400" />
            ✈ TripDiary
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold">
            Welcome back to your travel workspace.
          </h2>
          <p className="mt-3 text-sm text-slate-200">
            Pick up right where you left off — manage your itineraries, budgets, and saved
            destinations.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex w-full items-center justify-center px-4 py-12 sm:px-8 lg:w-1/2">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-elevated">
          <h1 className="text-2xl font-extrabold text-slate-900">Sign In to TripDiary</h1>
          <p className="mt-1 text-sm text-slate-500">
            Plan Better. Travel Happier. Remember Forever.
          </p>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-11 text-sm focus:border-sky-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="font-bold text-sky-600 hover:text-sky-700">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-800 py-3 text-sm font-bold text-white shadow transition hover:brightness-105 disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : 'Login to Dashboard'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Demo Helper */}
          <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50/60 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
              Quick Demo Access
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={fillDemoUser}
                className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100"
              >
                Fill Traveler Demo
              </button>
              <button
                type="button"
                onClick={fillDemoAdmin}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Fill Admin Demo
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to TripDiary?{' '}
            <Link to="/register" className="font-bold text-orange-600 hover:text-orange-700">
              Create free account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
