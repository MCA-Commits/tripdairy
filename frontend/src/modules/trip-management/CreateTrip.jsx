import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Calendar, IndianRupee, MapPin, Plane, Users } from 'lucide-react';
import { destinationAPI, tripAPI } from '../../services/api';

const TRAVEL_TYPES = [
  'Solo Travel',
  'Family Trip',
  'Friends Trip',
  'Couple Trip',
  'Adventure Trip',
  'Business Trip',
];

const TRANSPORT_TYPES = ['Flight', 'Train', 'Car / Road Trip', 'Bus', 'Cruise', 'Mixed'];
const ACCOMMODATION_TYPES = ['Hotel', 'Resort', 'Homestay', 'Hostel', 'Villa', 'Camping'];

const CreateTripPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const prefill = location.state || {};

  const [destinationsList, setDestinationsList] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    tripName: prefill.prefillDestination
      ? `My Trip to ${prefill.prefillDestination.split(',')[0]}`
      : '',
    destination: prefill.prefillDestination || '',
    destinationRef: prefill.destinationRef || '',
    startingLocation: '',
    startDate: '',
    endDate: '',
    travellersCount: 2,
    travelType: 'Family Trip',
    transportationType: 'Flight',
    accommodationPreference: 'Hotel',
    totalBudget: prefill.estimatedBudget || 25000,
    description: '',
    coverImage: prefill.coverImage || '',
  });

  useEffect(() => {
    destinationAPI
      .getAll()
      .then(({ data }) => setDestinationsList(data.destinations || []))
      .catch(() => {});
  }, []);

  const handleDestinationPick = (destId) => {
    const picked = destinationsList.find((d) => d._id === destId);
    if (!picked) return;
    setForm((prev) => ({
      ...prev,
      destination: `${picked.name}, ${picked.state}`,
      destinationRef: picked._id,
      totalBudget: picked.estimatedBudget || prev.totalBudget,
      coverImage: picked.imageUrl,
      tripName: prev.tripName || `Journey to ${picked.name.split('–')[0].trim()}`,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (new Date(form.endDate) < new Date(form.startDate)) {
      return toast.error('End date cannot be earlier than start date.');
    }

    setSubmitting(true);
    try {
      const { data } = await tripAPI.create(form);
      toast.success(data.message || 'Trip created successfully!');
      navigate(`/trips/${data.trip._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create trip.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-sky-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
            <Plane className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Plan a New Trip</h1>
            <p className="text-sm text-slate-500">
              Fill in your journey details and TripDiary will generate a starter day-wise itinerary.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Quick destination selector */}
          <div className="rounded-2xl bg-sky-50/70 p-4 border border-sky-100">
            <label className="mb-1.5 block text-xs font-bold uppercase text-sky-800">
              Quick-Fill from Curated Destinations (Optional)
            </label>
            <select
              onChange={(e) => handleDestinationPick(e.target.value)}
              defaultValue=""
              className="w-full rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:border-sky-500 focus:outline-none"
            >
              <option value="" disabled>
                Choose a destination to auto-fill budget & cover photo...
              </option>
              {destinationsList.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name} ({d.state}, {d.country}) — Est. ₹
                  {Number(d.estimatedBudget).toLocaleString('en-IN')}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Trip Name *
              </label>
              <input
                type="text"
                required
                value={form.tripName}
                onChange={(e) => setForm({ ...form, tripName: e.target.value })}
                placeholder="e.g., Winter Retreat in Ooty"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Destination *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-500" />
                <input
                  type="text"
                  required
                  value={form.destination}
                  onChange={(e) => setForm({ ...form, destination: e.target.value })}
                  placeholder="e.g., Ooty, Tamil Nadu"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Starting Location *
              </label>
              <input
                type="text"
                required
                value={form.startingLocation}
                onChange={(e) => setForm({ ...form, startingLocation: e.target.value })}
                placeholder="e.g., Chennai"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Start Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  required
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                End Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  required
                  value={form.endDate}
                  min={form.startDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Number of Travellers *
              </label>
              <div className="relative">
                <Users className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  min="1"
                  max="50"
                  required
                  value={form.travellersCount}
                  onChange={(e) => setForm({ ...form, travellersCount: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Travel Type *
              </label>
              <select
                value={form.travelType}
                onChange={(e) => setForm({ ...form, travelType: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
              >
                {TRAVEL_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Transportation Type *
              </label>
              <select
                value={form.transportationType}
                onChange={(e) => setForm({ ...form, transportationType: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
              >
                {TRANSPORT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Accommodation Preference *
              </label>
              <select
                value={form.accommodationPreference}
                onChange={(e) => setForm({ ...form, accommodationPreference: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
              >
                {ACCOMMODATION_TYPES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Total Estimated Budget (₹) *
              </label>
              <div className="relative">
                <IndianRupee className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-600" />
                <input
                  type="number"
                  min="0"
                  required
                  value={form.totalBudget}
                  onChange={(e) => setForm({ ...form, totalBudget: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm font-bold focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                Trip Description & Goals
              </label>
              <textarea
                rows="3"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Notes about must-visit cafes, special occasions, or packing reminders..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => navigate('/trips')}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-800 px-7 py-3 text-sm font-bold text-white shadow transition hover:brightness-105 disabled:opacity-60"
            >
              {submitting ? 'Saving Trip...' : 'Save Trip & Build Itinerary'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTripPage;
