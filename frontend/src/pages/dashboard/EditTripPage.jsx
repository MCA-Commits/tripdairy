import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Save } from 'lucide-react';
import { tripAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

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
const STATUS_OPTIONS = ['Planning', 'Upcoming', 'Ongoing', 'Completed', 'Cancelled'];

const EditTripPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(null);

  useEffect(() => {
    tripAPI
      .getById(id)
      .then(({ data }) => {
        setForm(data.trip);
      })
      .catch(() => {
        toast.error('Could not load trip details.');
        navigate('/trips');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await tripAPI.update(id, form);
      toast.success('Trip updated successfully!');
      navigate(`/trips/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update trip.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <LoadingSpinner text="Loading trip details..." />;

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
        <h1 className="text-2xl font-extrabold text-slate-900">Edit Trip</h1>
        <p className="mt-1 text-sm text-slate-500">Update trip details, status, or budget.</p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Trip Name
            </label>
            <input
              type="text"
              required
              value={form.tripName}
              onChange={(e) => setForm({ ...form, tripName: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Destination
            </label>
            <input
              type="text"
              required
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Starting Location
            </label>
            <input
              type="text"
              required
              value={form.startingLocation}
              onChange={(e) => setForm({ ...form, startingLocation: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Start Date
            </label>
            <input
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              End Date
            </label>
            <input
              type="date"
              required
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Travellers Count
            </label>
            <input
              type="number"
              min="1"
              required
              value={form.travellersCount}
              onChange={(e) => setForm({ ...form, travellersCount: Number(e.target.value) })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Trip Status
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold focus:border-sky-500 focus:outline-none"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Travel Type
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
              Transportation Type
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
              Accommodation Preference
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

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Total Estimated Budget (₹)
            </label>
            <input
              type="number"
              min="0"
              required
              value={form.totalBudget}
              onChange={(e) => setForm({ ...form, totalBudget: Number(e.target.value) })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
              Description
            </label>
            <textarea
              rows="3"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => navigate(`/trips/${id}`)}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-sky-700"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Updating...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTripPage;
