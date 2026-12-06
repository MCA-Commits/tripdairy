import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Heart,
  IndianRupee,
  Map,
  MapPin,
  PlaneTakeoff,
  PlusCircle,
  Wallet,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { tripAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SmartImage from '../../components/common/SmartImage';

const DashboardPage = () => {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState({
    totalTrips: 0,
    upcomingTrips: 0,
    completedTrips: 0,
    totalBudget: 0,
    totalPlannedExpenses: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await tripAPI.getAll();
        setTrips(data.trips || []);
        if (data.stats) setStats(data.stats);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <LoadingSpinner text="Loading your TripDiary dashboard..." />;

  const savedDestinations = user?.wishlist || [];
  const recentTrips = [...trips]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);
  const upcomingTrips = trips.filter((t) => ['Upcoming', 'Planning', 'Ongoing'].includes(t.status));

  const budgetUtilization =
    stats.totalBudget > 0
      ? Math.min(100, Math.round((stats.totalPlannedExpenses / stats.totalBudget) * 100))
      : 0;

  const statCards = [
    {
      label: 'Total Trips Planned',
      value: stats.totalTrips,
      icon: Map,
      color: 'bg-sky-50 text-sky-600',
    },
    {
      label: 'Upcoming Trips',
      value: stats.upcomingTrips,
      icon: PlaneTakeoff,
      color: 'bg-orange-50 text-orange-600',
    },
    {
      label: 'Completed Trips',
      value: stats.completedTrips,
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Total Travel Budget',
      value: `₹${Number(stats.totalBudget).toLocaleString('en-IN')}`,
      icon: IndianRupee,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Destinations Saved',
      value: savedDestinations.length,
      icon: Heart,
      color: 'bg-rose-50 text-rose-600',
    },
  ];

  const quickActions = [
    {
      label: 'Create New Trip',
      desc: 'Plan routes, dates & stays',
      to: '/trips/create',
      icon: PlusCircle,
      style: 'from-sky-500 to-blue-700 text-white',
    },
    {
      label: 'Explore Destinations',
      desc: 'Browse India & global spots',
      to: '/explore',
      icon: Compass,
      style: 'from-orange-500 to-orange-600 text-white',
    },
    {
      label: 'My Travel Diary',
      desc: 'Write stories & memories',
      to: '/diary',
      icon: BookOpen,
      style: 'from-slate-800 to-slate-900 text-white',
    },
    {
      label: 'Manage Budget',
      desc: 'Track expenses & savings',
      to: '/budget',
      icon: Wallet,
      style: 'from-emerald-500 to-teal-700 text-white',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-sky-800 p-6 text-white shadow-elevated sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-sky-300">
              Traveler Dashboard
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Welcome back, {user?.name}! ✈
            </h1>
            <p className="mt-1.5 text-sm text-sky-100">
              Plan Better. Travel Happier. Remember Forever. You have {stats.upcomingTrips}{' '}
              upcoming journey{stats.upcomingTrips === 1 ? '' : 's'} waiting.
            </p>
          </div>
          <Link
            to="/trips/create"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-orange-600"
          >
            <PlusCircle className="h-4 w-4" />
            Plan New Trip
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5"
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-4 text-2xl font-extrabold text-slate-900">{value}</p>
            <p className="mt-0.5 text-xs font-semibold text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-extrabold text-slate-900">Quick Actions</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map(({ label, desc, to, icon: Icon, style }) => (
            <Link
              key={label}
              to={to}
              className={`group flex items-center justify-between rounded-2xl bg-gradient-to-br p-5 shadow-card transition hover:-translate-y-1 hover:shadow-elevated ${style}`}
            >
              <div>
                <Icon className="h-6 w-6 opacity-90" />
                <h3 className="mt-3 text-base font-bold">{label}</h3>
                <p className="mt-0.5 text-xs opacity-85">{desc}</p>
              </div>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>

      {/* Main Grid: Upcoming Travel Plans + Budget Overview */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Travel Plans */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Upcoming Travel Plans</h2>
            <Link to="/trips" className="text-xs font-bold text-sky-600 hover:underline">
              View All Trips →
            </Link>
          </div>

          {upcomingTrips.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">No upcoming trips yet.</p>
              <Link
                to="/trips/create"
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Create Your First Trip
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {upcomingTrips.slice(0, 4).map((trip) => (
                <Link
                  key={trip._id}
                  to={`/trips/${trip._id}`}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-sky-200 hover:bg-sky-50/40 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <SmartImage
                      src={trip.coverImage}
                      alt={trip.tripName}
                      className="h-16 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div>
                      <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-bold text-sky-700">
                        {trip.status} • {trip.travelType}
                      </span>
                      <h3 className="mt-1 font-bold text-slate-900">{trip.tripName}</h3>
                      <p className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-orange-500" />
                          {trip.destination}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-sky-600" />
                          {trip.startDate} to {trip.endDate}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-slate-400">Budget</p>
                    <p className="font-extrabold text-slate-900">
                      ₹{Number(trip.totalBudget).toLocaleString('en-IN')}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Budget Overview */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Budget Overview</h2>
            <Link to="/budget" className="text-xs font-bold text-sky-600 hover:underline">
              Details →
            </Link>
          </div>

          <div className="mt-5 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 p-5">
            <p className="text-xs font-bold uppercase text-sky-700">Combined Trip Budget</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">
              ₹{Number(stats.totalBudget).toLocaleString('en-IN')}
            </p>
            <div className="mt-4">
              <div className="flex justify-between text-xs font-semibold text-slate-600">
                <span>Planned / Recorded Spend</span>
                <span>{budgetUtilization}%</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-orange-500 transition-all"
                  style={{ width: `${budgetUtilization}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                ₹{Number(stats.totalPlannedExpenses).toLocaleString('en-IN')} allocated across
                itineraries & expenses
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            {trips.slice(0, 3).map((t) => (
              <div key={t._id} className="flex items-center justify-between text-xs">
                <span className="truncate font-semibold text-slate-700 max-w-[160px]">
                  {t.tripName}
                </span>
                <span className="font-bold text-slate-900">
                  ₹{Number(t.totalBudget).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Trips & Saved Destinations */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Trips */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Recent Trips</h2>
            <Link to="/trips" className="text-xs font-bold text-sky-600 hover:underline">
              Manage All
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {recentTrips.length === 0 ? (
              <p className="text-sm text-slate-500">No trips created yet.</p>
            ) : (
              recentTrips.map((trip) => (
                <Link
                  key={trip._id}
                  to={`/trips/${trip._id}`}
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5 transition hover:border-sky-200 hover:bg-slate-50"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{trip.tripName}</p>
                    <p className="text-xs text-slate-500">
                      {trip.startingLocation} → {trip.destination}
                    </p>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                    {trip.status}
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Saved Destinations */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Saved Destinations</h2>
            <Link to="/wishlist" className="text-xs font-bold text-orange-600 hover:underline">
              Open Wishlist →
            </Link>
          </div>
          {savedDestinations.length === 0 ? (
            <div className="mt-4 rounded-xl bg-slate-50 p-6 text-center">
              <p className="text-sm text-slate-500">Your wishlist is empty.</p>
              <Link to="/explore" className="mt-2 inline-block text-xs font-bold text-sky-600">
                Browse Destinations →
              </Link>
            </div>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {savedDestinations.slice(0, 4).map((dest) => (
                <Link
                  key={dest._id || dest}
                  to={`/destinations/${dest._id || dest}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5 transition hover:border-orange-200 hover:bg-orange-50/40"
                >
                  <SmartImage
                    src={dest.imageUrl}
                    alt={dest.name}
                    className="h-12 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900">
                      {dest.name || 'Saved Spot'}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {dest.state ? `${dest.state}, ${dest.country}` : 'Explore details'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
