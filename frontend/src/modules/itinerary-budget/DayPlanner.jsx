import { useState } from 'react';
import toast from 'react-hot-toast';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { tripAPI } from '../../services/api';
import ActivityManager from './ActivityManager';

const DayPlanner = ({ trip, onTripUpdate }) => {
  const [showAddDay, setShowAddDay] = useState(false);
  const [newDayTitle, setNewDayTitle] = useState('');
  const [newDayDate, setNewDayDate] = useState('');
  const [editingDayId, setEditingDayId] = useState(null);
  const [editDayForm, setEditDayForm] = useState({ title: '', date: '' });

  const handleAddDay = async (e) => {
    e.preventDefault();
    try {
      const { data } = await tripAPI.addDay(trip._id, {
        title: newDayTitle.trim() || `Day ${(trip.itinerary?.length || 0) + 1} – Exploration`,
        date: newDayDate,
      });
      onTripUpdate(data.trip);
      setNewDayTitle('');
      setNewDayDate('');
      setShowAddDay(false);
      toast.success('Day added & saved!');
    } catch {
      toast.error('Could not add day.');
    }
  };

  const handleSaveDayEdit = async (dayId) => {
    try {
      const { data } = await tripAPI.updateDay(trip._id, dayId, editDayForm);
      onTripUpdate(data.trip);
      setEditingDayId(null);
      toast.success('Day updated!');
    } catch {
      toast.error('Could not update day.');
    }
  };

  const handleDeleteDay = async (dayId, dayTitle) => {
    if (!window.confirm(`Remove "${dayTitle}" and all its activities?`)) return;
    try {
      const { data } = await tripAPI.deleteDay(trip._id, dayId);
      onTripUpdate(data.trip);
      toast.success('Day removed.');
    } catch {
      toast.error('Failed to remove day.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Day-by-Day Travel Timeline</h2>
          <p className="text-xs text-slate-500">
            Add attractions, reorder activities, track estimated costs, and print anytime.
          </p>
        </div>
        <button
          onClick={() => setShowAddDay(!showAddDay)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          Add Day
        </button>
      </div>

      {showAddDay && (
        <form
          onSubmit={handleAddDay}
          className="flex flex-col gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 sm:flex-row sm:items-end no-print"
        >
          <div className="flex-1">
            <label className="mb-1 block text-xs font-bold text-slate-700">Day Title</label>
            <input
              type="text"
              value={newDayTitle}
              onChange={(e) => setNewDayTitle(e.target.value)}
              placeholder={`e.g., Day ${(trip.itinerary?.length || 0) + 1} – Exploration`}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Date</label>
            <input
              type="date"
              value={newDayDate}
              onChange={(e) => setNewDayDate(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            Save Day
          </button>
        </form>
      )}

      {(trip.itinerary || []).length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-600">
            No itinerary days added yet. Click "Add Day" to start building your timeline!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {trip.itinerary.map((day) => {
            const dayCost = (day.activities || []).reduce(
              (s, a) => s + (a.estimatedExpense || 0),
              0
            );
            return (
              <div
                key={day._id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6"
              >
                {/* Day Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  {editingDayId === day._id ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={editDayForm.title}
                        onChange={(e) => setEditDayForm({ ...editDayForm, title: e.target.value })}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-bold"
                      />
                      <input
                        type="date"
                        value={editDayForm.date}
                        onChange={(e) => setEditDayForm({ ...editDayForm, date: e.target.value })}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      />
                      <button
                        onClick={() => handleSaveDayEdit(day._id)}
                        className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingDayId(null)}
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-800 text-sm font-extrabold text-white">
                        D{day.dayNumber}
                      </span>
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900">{day.title}</h3>
                        <p className="text-xs text-slate-500">
                          {day.date || 'Date flexible'} • Est. Day Cost: ₹
                          {dayCost.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 no-print">
                    <button
                      onClick={() => {
                        setEditingDayId(day._id);
                        setEditDayForm({ title: day.title, date: day.date || '' });
                      }}
                      title="Edit Day"
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteDay(day._id, day.title)}
                      title="Delete Day"
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Vertical Timeline */}
                <div className="mt-5">
                  <ActivityManager tripId={trip._id} day={day} onTripUpdate={onTripUpdate} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DayPlanner;
