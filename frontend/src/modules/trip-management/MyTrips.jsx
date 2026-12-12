import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Calendar,
  Copy,
  Edit3,
  Eye,
  IndianRupee,
  MapPin,
  PlusCircle,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { tripAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SmartImage from '../../components/common/SmartImage';
import './TripManagement.css';

const STATUS_TABS = ['All', 'Planning', 'Upcoming', 'Ongoing', 'Completed', 'Cancelled'];

const STATUS_STYLES = {
  Planning: 'bg-amber-100 text-amber-800',
  Upcoming: 'bg-sky-100 text-sky-800',
  Ongoing: 'bg-indigo-100 text-indigo-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-rose-100 text-rose-800',
};

const MyTrips = ({
  initialStatus = 'All',
  allowedStatuses = null,
  pageTitle = 'My Trips',
  pageSubtitle = 'Create, edit, duplicate, track status, and open day-wise itineraries.',
  hideTabs = false,
}) => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState(initialStatus);
  const [search, setSearch] = useState('');

  const fetchTrips = async () => {
    setLoading(true);
    try {
      const params = {};
      if (!allowedStatuses && activeStatus !== 'All') params.status = activeStatus;
      if (search.trim()) params.search = search.trim();
      const { data } = await tripAPI.getAll(params);
      const list = data.trips || [];
      setTrips(
        allowedStatuses ? list.filter((t) => allowedStatuses.includes(t.status)) : list
      );
    } catch {
      toast.error('Failed to fetch trips.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, [activeStatus, search]);

  const handleStatusChange = async (tripId, newStatus) => {
    try {
      const { data } = await tripAPI.update(tripId, { status: newStatus });
      setTrips((prev) => prev.map((t) => (t._id === tripId ? data.trip : t)));
      toast.success(`Trip status changed to ${newStatus}`);
    } catch {
      toast.error('Could not update status.');
    }
  };

  const handleDuplicate = async (tripId) => {
    try {
      const { data } = await tripAPI.duplicate(tripId);
      setTrips((prev) => [data.trip, ...prev]);
      toast.success(data.message);
    } catch {
      toast.error('Failed to duplicate trip.');
    }
  };

  const handleDelete = async (tripId, tripName) => {
    if (!window.confirm(`Delete "${tripName}" and its itinerary permanently?`)) return;
    try {
      await tripAPI.delete(tripId);
      setTrips((prev) => prev.filter((t) => t._id !== tripId));
      toast.success('Trip deleted.');
    } catch {
      toast.error('Failed to delete trip.');
    }
  };

  return (
    <div className="trip-management-module space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{pageTitle}</h1>
          <p className="text-sm text-slate-500">{pageSubtitle}</p>
        </div>
        <Link
          to="/trips/create"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-800 px-5 py-2.5 text-sm font-bold text-white shadow transition hover:brightness-105"
        >
          <PlusCircle className="h-4 w-4" />
          Create New Trip
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-card lg:flex-row lg:items-center">
        {!hideTabs && (
          <div className="flex flex-wrap gap-2">
            {STATUS_TABS.map((status) => (
              <button
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  activeStatus === status
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        )}

        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trip or destination..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-sky-500 focus:outline-none"
          />
        </div>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading your trips..." />
      ) : trips.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-card">
          <h3 className="text-lg font-bold text-slate-900">No trips found</h3>
          <p className="mt-1 text-sm text-slate-500">
            Start planning your next unforgettable journey now!
          </p>
          <Link
            to="/trips/create"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white"
          >
            <PlusCircle className="h-4 w-4" />
            Plan a Trip
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {trips.map((trip) => (
            <div
              key={trip._id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:shadow-elevated"
            >
              <div className="relative h-44">
                <SmartImage
                  src={trip.coverImage}
                  alt={trip.tripName}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      STATUS_STYLES[trip.status] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {trip.status}
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800">
                    {trip.travelType}
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold">{trip.tripName}</h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-sky-100">
                    <MapPin className="h-3.5 w-3.5 text-orange-400" />
                    {trip.startingLocation} → {trip.destination}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                  <div>
                    <span className="block text-slate-400">Dates</span>
                    <span className="mt-0.5 flex items-center gap-1 font-semibold text-slate-800">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                      <span className="truncate">{trip.startDate}</span>
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-400">Travellers</span>
                    <span className="mt-0.5 flex items-center gap-1 font-semibold text-slate-800">
                      <Users className="h-3.5 w-3.5 text-orange-500" />
                      {trip.travellersCount} People
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-400">Budget</span>
                    <span className="mt-0.5 flex items-center font-bold text-slate-900">
                      <IndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                      {Number(trip.totalBudget).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-slate-500">Change Status:</label>
                  <select
                    value={trip.status}
                    onChange={(e) => handleStatusChange(trip._id, e.target.value)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:border-sky-500 focus:outline-none"
                  >
                    {STATUS_TABS.filter((s) => s !== 'All').map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                  <Link
                    to={`/trips/${trip._id}`}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-sky-700"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Details & Itinerary
                  </Link>
                  <Link
                    to={`/trips/edit/${trip._id}`}
                    title="Edit Trip"
                    className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:border-sky-300 hover:text-sky-600"
                  >
                    <Edit3 className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={() => handleDuplicate(trip._id)}
                    title="Duplicate Trip"
                    className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:border-orange-300 hover:text-orange-600"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(trip._id, trip.tripName)}
                    title="Delete Trip"
                    className="rounded-xl border border-slate-200 p-2 text-rose-500 hover:border-rose-300 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTrips;
