import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Heart,
  IndianRupee,
  Lightbulb,
  MapPin,
  Plane,
  Star,
} from 'lucide-react';
import { destinationAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SmartImage from '../../components/common/SmartImage';

const DestinationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInWishlist, toggleWishlist } = useAuth();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState('');

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const { data } = await destinationAPI.getById(id);
        setDestination(data.destination);
        setActiveImg(data.destination.imageUrl);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDestination();
  }, [id]);

  if (loading) return <LoadingSpinner text="Loading destination guide..." />;

  if (!destination) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Destination not found</h2>
        <Link to="/explore" className="mt-4 inline-block text-sky-600 font-semibold">
          ← Back to Explore Destinations
        </Link>
      </div>
    );
  }

  const saved = isInWishlist(destination._id);
  const galleryImages = Array.from(
    new Set([destination.imageUrl, ...(destination.gallery || [])].filter(Boolean))
  );
  const expenses = destination.estimatedExpenses || {};
  const dailyTotal =
    (expenses.stayPerDay || 0) +
    (expenses.foodPerDay || 0) +
    (expenses.transportPerDay || 0) +
    (expenses.activitiesPerDay || 0);

  return (
    <div className="bg-slate-50 pb-16">
      {/* Hero Banner */}
      <div className="relative h-80 sm:h-[420px] bg-slate-900">
        <SmartImage
          src={activeImg || destination.imageUrl}
          alt={destination.name}
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent" />

        <div className="absolute inset-x-0 top-6 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-slate-800 shadow backdrop-blur transition hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Destinations
          </Link>
        </div>

        <div className="absolute inset-x-0 bottom-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-sky-500 px-3 py-1 text-xs font-bold">
                  {destination.category}
                </span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                  {destination.budgetTier}
                </span>
                <span className="flex items-center gap-1 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300 backdrop-blur">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {destination.rating?.toFixed(1)} / 5.0
                </span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
                {destination.name}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-sky-100">
                <MapPin className="h-4 w-4 text-orange-400" />
                {destination.state}, {destination.country}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => toggleWishlist(destination._id)}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow transition ${
                  saved
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-slate-800 hover:bg-orange-50'
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                {saved ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </button>
              <button
                onClick={() =>
                  navigate('/trips/create', {
                    state: {
                      prefillDestination: `${destination.name}, ${destination.state}`,
                      destinationRef: destination._id,
                      estimatedBudget: destination.estimatedBudget,
                      coverImage: destination.imageUrl,
                    },
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-700 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              >
                <Plane className="h-4 w-4" />
                Plan a Trip Here
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Gallery Thumbnails */}
        {galleryImages.length > 1 && (
          <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(img)}
                className={`h-20 w-32 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                  activeImg === img ? 'border-sky-500 ring-2 ring-sky-300' : 'border-transparent'
                }`}
              >
                <SmartImage src={img} alt="Gallery" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left 2 Columns */}
          <div className="space-y-8 lg:col-span-2">
            {/* Overview */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-xl font-extrabold text-slate-900">Destination Overview</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{destination.overview}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {(destination.travelTypes || []).map((type) => (
                  <span
                    key={type}
                    className="rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700"
                  >
                    Ideal for {type}
                  </span>
                ))}
              </div>
            </div>

            {/* Popular Attractions */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-sky-600" />
                <h2 className="text-xl font-extrabold text-slate-900">Popular Attractions</h2>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {(destination.popularAttractions || []).map((attr) => (
                  <div
                    key={attr.name}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <h3 className="font-bold text-slate-900">{attr.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{attr.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Tips */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-orange-500" />
                <h2 className="text-xl font-extrabold text-slate-900">Insider Travel Tips</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {(destination.travelTips || []).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Quick Stats & Expense Breakdown */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
              <h3 className="text-lg font-extrabold text-slate-900">Quick Trip Facts</h3>
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="flex items-center gap-2 text-slate-500">
                    <IndianRupee className="h-4 w-4 text-sky-600" />
                    Est. Total Budget
                  </span>
                  <span className="font-extrabold text-slate-900">
                    ₹{Number(destination.estimatedBudget).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Calendar className="h-4 w-4 text-orange-500" />
                    Best Time to Visit
                  </span>
                  <span className="font-bold text-slate-800">{destination.bestTimeToVisit}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Clock className="h-4 w-4 text-blue-600" />
                    Recommended Stay
                  </span>
                  <span className="font-bold text-slate-800">{destination.recommendedDays} Days</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
              <h3 className="text-lg font-extrabold text-slate-900">
                Estimated Daily Expenses
              </h3>
              <p className="mt-1 text-xs text-slate-500">Approximate per-person daily breakdown</p>

              <div className="mt-4 space-y-3 text-sm">
                {[
                  { label: 'Accommodation / Stay', amount: expenses.stayPerDay || 2500 },
                  { label: 'Food & Dining', amount: expenses.foodPerDay || 1000 },
                  { label: 'Local Transport', amount: expenses.transportPerDay || 800 },
                  { label: 'Sightseeing & Activities', amount: expenses.activitiesPerDay || 1000 },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="text-slate-600">{row.label}</span>
                    <span className="font-bold text-slate-900">
                      ₹{Number(row.amount).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
                <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="font-bold text-slate-900">Estimated Per Day</span>
                  <span className="text-base font-extrabold text-sky-600">
                    ₹{dailyTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  navigate('/trips/create', {
                    state: {
                      prefillDestination: `${destination.name}, ${destination.state}`,
                      destinationRef: destination._id,
                      estimatedBudget: destination.estimatedBudget,
                      coverImage: destination.imageUrl,
                    },
                  })
                }
                className="mt-6 w-full rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-3 text-sm font-bold text-white shadow transition hover:brightness-105"
              >
                Create Trip for {destination.name.split('–')[0].trim()}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetailPage;
