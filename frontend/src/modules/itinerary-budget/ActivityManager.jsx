import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Circle,
  Clock,
  Edit3,
  IndianRupee,
  Plus,
  Trash2,
} from 'lucide-react';
import { tripAPI } from '../../services/api';

const ACTIVITY_CATEGORIES = [
  'Stay',
  'Sightseeing',
  'Food',
  'Transport',
  'Shopping',
  'Adventure',
  'Other',
];

const CATEGORY_BADGE = {
  Stay: 'bg-indigo-100 text-indigo-700',
  Sightseeing: 'bg-sky-100 text-sky-700',
  Food: 'bg-orange-100 text-orange-700',
  Transport: 'bg-slate-200 text-slate-700',
  Shopping: 'bg-pink-100 text-pink-700',
  Adventure: 'bg-emerald-100 text-emerald-700',
  Other: 'bg-amber-100 text-amber-700',
};

const ActivityManager = ({ tripId, day, onTripUpdate }) => {
  const [activityModal, setActivityModal] = useState({
    open: false,
    editingActivityId: null,
    time: '10:00 AM',
    attractionName: '',
    description: '',
    estimatedExpense: 0,
    category: 'Sightseeing',
    notes: '',
  });

  const openAddActivityModal = () => {
    setActivityModal({
      open: true,
      editingActivityId: null,
      time: '10:00 AM',
      attractionName: '',
      description: '',
      estimatedExpense: 0,
      category: 'Sightseeing',
      notes: '',
    });
  };

  const openEditActivityModal = (act) => {
    setActivityModal({
      open: true,
      editingActivityId: act._id,
      time: act.time || '10:00 AM',
      attractionName: act.attractionName || '',
      description: act.description || '',
      estimatedExpense: act.estimatedExpense || 0,
      category: act.category || 'Sightseeing',
      notes: act.notes || '',
    });
  };

  const handleSaveActivity = async (e) => {
    e.preventDefault();
    if (!activityModal.attractionName.trim()) {
      return toast.error('Attraction / activity name is required.');
    }

    const payload = {
      time: activityModal.time,
      attractionName: activityModal.attractionName.trim(),
      description: activityModal.description.trim(),
      estimatedExpense: Number(activityModal.estimatedExpense) || 0,
      category: activityModal.category,
      notes: activityModal.notes.trim(),
    };

    try {
      let res;
      if (activityModal.editingActivityId) {
        res = await tripAPI.updateActivity(
          tripId,
          day._id,
          activityModal.editingActivityId,
          payload
        );
        toast.success('Activity updated & saved!');
      } else {
        res = await tripAPI.addActivity(tripId, day._id, payload);
        toast.success('Activity added to timeline!');
      }
      onTripUpdate(res.data.trip);
      setActivityModal((prev) => ({ ...prev, open: false }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save activity.');
    }
  };

  const handleToggleCompleted = async (act) => {
    try {
      const { data } = await tripAPI.updateActivity(tripId, day._id, act._id, {
        completed: !act.completed,
      });
      onTripUpdate(data.trip);
    } catch {
      toast.error('Could not update activity.');
    }
  };

  const handleDeleteActivity = async (activityId) => {
    try {
      const { data } = await tripAPI.deleteActivity(tripId, day._id, activityId);
      onTripUpdate(data.trip);
      toast.success('Activity removed.');
    } catch {
      toast.error('Could not delete activity.');
    }
  };

  const handleReorderActivity = async (activityId, direction) => {
    try {
      const { data } = await tripAPI.reorderActivity(tripId, day._id, activityId, direction);
      onTripUpdate(data.trip);
      toast.success('Timeline order updated.');
    } catch {
      toast.error('Could not reorder activity.');
    }
  };

  return (
    <>
      <div className="mb-3 flex justify-end no-print">
        <button
          onClick={openAddActivityModal}
          className="inline-flex items-center gap-1 rounded-xl bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-700 hover:bg-sky-100"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Activity
        </button>
      </div>

      {(day.activities || []).length === 0 ? (
        <p className="rounded-xl bg-slate-50 p-4 text-center text-xs text-slate-500">
          No activities scheduled for this day yet.
        </p>
      ) : (
        <div className="relative ml-3 space-y-5 border-l-2 border-sky-200 pl-6">
          {day.activities.map((act, idx) => (
            <div
              key={act._id}
              className={`relative rounded-2xl border p-4 transition ${
                act.completed
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-slate-100 bg-slate-50/60 hover:border-sky-200'
              }`}
            >
              {/* Timeline Dot */}
              <span
                className={`absolute -left-[33px] top-5 h-4 w-4 rounded-full border-2 border-white shadow ${
                  act.completed ? 'bg-emerald-500' : 'bg-orange-500'
                }`}
              />

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleToggleCompleted(act)}
                    title="Mark completed"
                    className="mt-0.5 text-sky-600 hover:text-emerald-600 no-print"
                  >
                    {act.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-300" />
                    )}
                  </button>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-xs font-bold text-slate-700 shadow-sm">
                        <Clock className="h-3 w-3 text-sky-600" />
                        {act.time}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          CATEGORY_BADGE[act.category] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {act.category}
                      </span>
                      {act.estimatedExpense > 0 && (
                        <span className="inline-flex items-center rounded-md bg-orange-50 px-2 py-0.5 text-[11px] font-bold text-orange-700">
                          <IndianRupee className="h-3 w-3" />
                          {Number(act.estimatedExpense).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <h4
                      className={`mt-2 text-base font-bold ${
                        act.completed ? 'text-slate-500 line-through' : 'text-slate-900'
                      }`}
                    >
                      {act.attractionName}
                    </h4>
                    {act.description && (
                      <p className="mt-1 text-sm text-slate-600">{act.description}</p>
                    )}
                    {act.notes && (
                      <p className="mt-1.5 rounded-lg bg-amber-50/80 px-2.5 py-1 text-xs font-medium text-amber-800">
                        Note: {act.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Reorder + Edit + Delete */}
                <div className="flex items-center gap-1 self-end sm:self-start no-print">
                  <button
                    disabled={idx === 0}
                    onClick={() => handleReorderActivity(act._id, 'up')}
                    title="Move Up"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white disabled:opacity-30"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    disabled={idx === day.activities.length - 1}
                    onClick={() => handleReorderActivity(act._id, 'down')}
                    title="Move Down"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white disabled:opacity-30"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => openEditActivityModal(act)}
                    title="Edit Activity"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-sky-600"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteActivity(act._id)}
                    title="Delete Activity"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Activity Modal */}
      {activityModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm no-print">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-elevated">
            <h3 className="text-xl font-extrabold text-slate-900">
              {activityModal.editingActivityId ? 'Edit Activity' : 'Add Activity to Timeline'}
            </h3>
            <form onSubmit={handleSaveActivity} className="mt-4 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Time / Slot *
                  </label>
                  <input
                    type="text"
                    required
                    value={activityModal.time}
                    onChange={(e) => setActivityModal({ ...activityModal, time: e.target.value })}
                    placeholder="09:30 AM"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">Category</label>
                  <select
                    value={activityModal.category}
                    onChange={(e) =>
                      setActivityModal({ ...activityModal, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  >
                    {ACTIVITY_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Destination or Attraction Name *
                </label>
                <input
                  type="text"
                  required
                  value={activityModal.attractionName}
                  onChange={(e) =>
                    setActivityModal({ ...activityModal, attractionName: e.target.value })
                  }
                  placeholder="e.g., Doddabetta Peak / Local Spice Market"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Activity Description
                </label>
                <textarea
                  rows="2"
                  value={activityModal.description}
                  onChange={(e) =>
                    setActivityModal({ ...activityModal, description: e.target.value })
                  }
                  placeholder="What are you planning to do here?"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">
                    Estimated Expense (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={activityModal.estimatedExpense}
                    onChange={(e) =>
                      setActivityModal({ ...activityModal, estimatedExpense: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">Notes</label>
                  <input
                    type="text"
                    value={activityModal.notes}
                    onChange={(e) => setActivityModal({ ...activityModal, notes: e.target.value })}
                    placeholder="Tickets, dress code, etc."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setActivityModal((prev) => ({ ...prev, open: false }))}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-sky-600 px-5 py-2 text-xs font-bold text-white shadow hover:bg-sky-700"
                >
                  {activityModal.editingActivityId ? 'Update Activity' : 'Add to Timeline'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ActivityManager;
