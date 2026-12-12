import { useState } from 'react';
import toast from 'react-hot-toast';
import { diaryAPI } from '../../services/api';

const MOODS = ['Amazing', 'Relaxed', 'Adventurous', 'Grateful', 'Inspired'];

const AddMemory = ({ open, trips, onClose, onCreated }) => {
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

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await diaryAPI.create(form);
      onCreated(data.entry);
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
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save memory.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-elevated">
        <h3 className="text-xl font-extrabold text-slate-900">Write a Travel Memory</h3>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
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
              onClick={onClose}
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
  );
};

export default AddMemory;
