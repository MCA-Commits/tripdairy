import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { BookOpen, Calendar, Heart, MapPin, Plus, Sparkles, Trash2 } from 'lucide-react';
import { diaryAPI, tripAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SmartImage from '../../components/common/SmartImage';

const MOODS = ['Amazing', 'Relaxed', 'Adventurous', 'Grateful', 'Inspired'];

const TravelDiaryPage = () => {
  const [entries, setEntries] = useState([]);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    title: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    mood: 'Amazing',
    story: '',
    highlights: '',
    photoUrl: '',
    trip: '',
  });

  useEffect(() => {
    Promise.all([diaryAPI.getAll(), tripAPI.getAll()])
      .then(([diaryRes, tripRes]) => {
        setEntries(diaryRes.data.entries || []);
        setTrips(tripRes.data.trips || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await diaryAPI.create(form);
      setEntries((prev) => [data.entry, ...prev]);
      setShowModal(false);
      setForm({
        title: '',
        location: '',
        date: new Date().toISOString().split('T')[0],
        mood: 'Amazing',
        story: '',
        highlights: '',
        photoUrl: '',
        trip: '',
      });
      toast.success(data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save memory.');
    }
  };

  const handleToggleFav = async (entry) => {
    try {
      const { data } = await diaryAPI.update(entry._id, { isFavorite: !entry.isFavorite });
      setEntries((prev) => prev.map((e) => (e._id === entry._id ? data.entry : e)));
    } catch {
      toast.error('Failed to update.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this memory from your diary?')) return;
    try {
      await diaryAPI.delete(id);
      setEntries((prev) => prev.filter((e) => e._id !== id));
      toast.success('Memory deleted.');
    } catch {
      toast.error('Failed to delete entry.');
    }
  };

  if (loading) return <LoadingSpinner text="Opening your Travel Diary..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Travel Diary</h1>
          <p className="text-sm text-slate-500">
            Capture stories, highlights, and snapshots from every journey.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          Write New Memory
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-card">
          <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-4 text-lg font-bold text-slate-800">Your diary is waiting for stories</h3>
          <p className="mt-1 text-sm text-slate-500">
            Record your favorite moments, sunsets, and discoveries here.
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-5 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            Add First Memory
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {entries.map((entry) => (
            <article
              key={entry._id}
              className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card"
            >
              <div className="relative h-56">
                <SmartImage
                  src={entry.photoUrl}
                  alt={entry.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/15 to-transparent" />
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800">
                    <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                    {entry.mood}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleFav(entry)}
                      className={`flex h-9 w-9 items-center justify-center rounded-full shadow ${
                        entry.isFavorite ? 'bg-orange-500 text-white' : 'bg-white/90 text-slate-600'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${entry.isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() => handleDelete(entry._id)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-rose-600 shadow hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h2 className="text-xl font-bold">{entry.title}</h2>
                  <p className="mt-1 flex items-center gap-3 text-xs text-sky-100">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-orange-400" />
                      {entry.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-sky-300" />
                      {entry.date}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex-1 p-6">
                {entry.trip && (
                  <p className="mb-2 text-xs font-bold text-sky-600">
                    Linked Trip: {entry.trip.tripName}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-line">
                  {entry.story}
                </p>

                {entry.highlights?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {entry.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700"
                      >
                        # {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-elevated">
            <h3 className="text-xl font-extrabold text-slate-900">Write a Travel Memory</h3>
            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Memory Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Sunset Coffee in Coorg"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">Location *</label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="Coorg, Karnataka"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">Mood</label>
                  <select
                    value={form.mood}
                    onChange={(e) => setForm({ ...form, mood: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  >
                    {MOODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Link to Trip (Optional)
                  </label>
                  <select
                    value={form.trip}
                    onChange={(e) => setForm({ ...form, trip: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  >
                    <option value="">None</option>
                    {trips.map((t) => (
                      <option key={t._id} value={t._id}>
                        {t.tripName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Your Story *</label>
                <textarea
                  rows="4"
                  required
                  value={form.story}
                  onChange={(e) => setForm({ ...form, story: e.target.value })}
                  placeholder="Describe the moments, people, and feelings..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Highlights (comma separated)
                </label>
                <input
                  type="text"
                  value={form.highlights}
                  onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                  placeholder="Sunrise Trek, Local Filter Coffee, Toy Train"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Photo URL (Optional)
                </label>
                <input
                  type="url"
                  value={form.photoUrl}
                  onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-sky-600 px-5 py-2 text-xs font-bold text-white"
                >
                  Save Memory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelDiaryPage;
