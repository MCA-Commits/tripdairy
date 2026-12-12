import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Calendar,
  Copy,
  Edit3,
  MapPin,
  Printer,
  Save,
  Users,
  Wallet,
} from 'lucide-react';
import { tripAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SmartImage from '../../components/common/SmartImage';
import DayPlanner from '../../modules/itinerary-budget/DayPlanner';
import ExpenseTracker from '../../modules/itinerary-budget/ExpenseTracker';

const TripDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('itinerary');

  useEffect(() => {
    tripAPI
      .getById(id)
      .then(({ data }) => setTrip(data.trip))
      .catch(() => {
        toast.error('Trip not found.');
        navigate('/trips');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDuplicate = async () => {
    try {
      const { data } = await tripAPI.duplicate(trip._id);
      toast.success('Trip duplicated! Redirecting to copy...');
      navigate(`/trips/${data.trip._id}`);
    } catch {
      toast.error('Failed to duplicate trip.');
    }
  };

  const handlePrintItinerary = () => {
    window.print();
  };

  if (loading || !trip) return <LoadingSpinner text="Loading trip & itinerary..." />;

  const itineraryEstimatedTotal = (trip.itinerary || []).reduce(
    (sum, d) =>
      sum + (d.activities || []).reduce((aSum, a) => aSum + (a.estimatedExpense || 0), 0),
    0
  );
  const recordedExpensesTotal = (trip.expenses || []).reduce((sum, e) => sum + (e.amount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <Link
          to="/trips"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-sky-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Trips
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
            <Save className="h-3.5 w-3.5" />
            Auto-Saved to Cloud
          </span>
          <button
            onClick={handleDuplicate}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-orange-300 hover:text-orange-600"
          >
            <Copy className="h-3.5 w-3.5" />
            Duplicate Trip
          </button>
          <Link
            to={`/trips/edit/${trip._id}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-sky-300 hover:text-sky-600"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Edit Trip
          </Link>
          <button
            onClick={handlePrintItinerary}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow hover:bg-slate-800"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Itinerary
          </button>
        </div>
      </div>

      {/* Trip Header Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
        <div className="relative h-48 sm:h-56">
          <SmartImage
            src={trip.coverImage}
            alt={trip.tripName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-sky-500 px-3 py-1 text-xs font-bold">
                {trip.status}
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                {trip.travelType}
              </span>
              <span className="rounded-full bg-orange-500/90 px-3 py-1 text-xs font-bold">
                {trip.transportationType} • {trip.accommodationPreference}
              </span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{trip.tripName}</h1>
            <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-sky-100">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-orange-400" />
                {trip.startingLocation} → {trip.destination}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-sky-300" />
                {trip.startDate} to {trip.endDate}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-emerald-300" />
                {trip.travellersCount} Travellers
              </span>
            </p>
          </div>
        </div>

        {/* Summary Bar */}
        <div className="grid grid-cols-2 divide-y divide-slate-100 bg-white p-4 text-center sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-2">
            <p className="text-[11px] font-bold uppercase text-slate-400">Trip Budget</p>
            <p className="mt-0.5 text-lg font-extrabold text-slate-900">
              ₹{Number(trip.totalBudget).toLocaleString('en-IN')}
            </p>
          </div>
          <div className="p-2">
            <p className="text-[11px] font-bold uppercase text-slate-400">Itinerary Estimate</p>
            <p className="mt-0.5 text-lg font-extrabold text-sky-600">
              ₹{itineraryEstimatedTotal.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="p-2">
            <p className="text-[11px] font-bold uppercase text-slate-400">Recorded Expenses</p>
            <p className="mt-0.5 text-lg font-extrabold text-orange-600">
              ₹{recordedExpensesTotal.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="p-2">
            <p className="text-[11px] font-bold uppercase text-slate-400">Itinerary Days</p>
            <p className="mt-0.5 text-lg font-extrabold text-slate-900">
              {trip.itinerary?.length || 0} Days
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-3 no-print">
        <button
          onClick={() => setActiveTab('itinerary')}
          className={`rounded-xl px-5 py-2.5 text-sm font-bold transition ${
            activeTab === 'itinerary'
              ? 'bg-sky-600 text-white shadow'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          Day-Wise Itinerary Timeline
        </button>
        <button
          onClick={() => setActiveTab('expenses')}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
            activeTab === 'expenses'
              ? 'bg-sky-600 text-white shadow'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Wallet className="h-4 w-4" />
          Budget & Expenses
        </button>
      </div>

      {activeTab === 'itinerary' && <DayPlanner trip={trip} onTripUpdate={setTrip} />}

      {activeTab === 'expenses' && <ExpenseTracker trip={trip} onTripUpdate={setTrip} />}
    </div>
  );
};

export default TripDetailPage;
