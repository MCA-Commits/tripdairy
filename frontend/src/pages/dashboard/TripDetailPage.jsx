import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  Edit3,
  IndianRupee,
  MapPin,
  Plus,
  Printer,
  Save,
  Trash2,
  Users,
  Wallet,
} from 'lucide-react';
import { tripAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import SmartImage from '../../components/common/SmartImage';

const ACTIVITY_CATEGORIES = [
  'Stay',
  'Sightseeing',
  'Food',
  'Transport',
  'Shopping',
  'Adventure',
  'Other',
];

const EXPENSE_CATEGORIES = [
  'Accommodation',
  'Transport',
  'Food & Dining',
  'Activities',
  'Shopping',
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

const TripDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('itinerary');

  // Add Day state
  const [showAddDay, setShowAddDay] = useState(false);
  const [newDayTitle, setNewDayTitle] = useState('');
  const [newDayDate, setNewDayDate] = useState('');

  // Edit Day state
  const [editingDayId, setEditingDayId] = useState(null);
  const [editDayForm, setEditDayForm] = useState({ title: '', date: '' });

  // Add / Edit Activity state
  const [activityModal, setActivityModal] = useState({
    open: false,
    dayId: null,
    editingActivityId: null,
    time: '09:30 AM',
    attractionName: '',
    description: '',
    estimatedExpense: 0,
    category: 'Sightseeing',
    notes: '',
  });

  // Extra Expense state
  const [expenseForm, setExpenseForm] = useState({
    title: '',
    category: 'Food & Dining',
    amount: '',
    date: '',
    notes: '',
  });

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

  const handleAddDay = async (e) => {
    e.preventDefault();
    try {
      const { data } = await tripAPI.addDay(trip._id, {
        title: newDayTitle.trim() || `Day ${(trip.itinerary?.length || 0) + 1} – Exploration`,
        date: newDayDate,
      });
      setTrip(data.trip);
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
      setTrip(data.trip);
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
      setTrip(data.trip);
      toast.success('Day removed.');
    } catch {
      toast.error('Failed to remove day.');
    }
  };

  const openAddActivityModal = (dayId) => {
    setActivityModal({
      open: true,
      dayId,
      editingActivityId: null,
      time: '10:00 AM',
      attractionName: '',
      description: '',
      estimatedExpense: 0,
      category: 'Sightseeing',
      notes: '',
    });
  };

  const openEditActivityModal = (dayId, act) => {
    setActivityModal({
      open: true,
      dayId,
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
          trip._id,
          activityModal.dayId,
          activityModal.editingActivityId,
          payload
        );
        toast.success('Activity updated & saved!');
      } else {
        res = await tripAPI.addActivity(trip._id, activityModal.dayId, payload);
        toast.success('Activity added to timeline!');
      }
      setTrip(res.data.trip);
      setActivityModal((prev) => ({ ...prev, open: false }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save activity.');
    }
  };

  const handleToggleCompleted = async (dayId, act) => {
    try {
      const { data } = await tripAPI.updateActivity(trip._id, dayId, act._id, {
        completed: !act.completed,
      });
      setTrip(data.trip);
    } catch {
      toast.error('Could not update activity.');
    }
  };

  const handleDeleteActivity = async (dayId, activityId) => {
    try {
      const { data } = await tripAPI.deleteActivity(trip._id, dayId, activityId);
      setTrip(data.trip);
      toast.success('Activity removed.');
    } catch {
      toast.error('Could not delete activity.');
    }
  };

  const handleReorderActivity = async (dayId, activityId, direction) => {
    try {
      const { data } = await tripAPI.reorderActivity(trip._id, dayId, activityId, direction);
      setTrip(data.trip);
      toast.success('Timeline order updated.');
    } catch {
      toast.error('Could not reorder activity.');
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!expenseForm.title.trim() || !expenseForm.amount) {
      return toast.error('Enter expense title and amount.');
    }
    try {
      const { data } = await tripAPI.addExpense(trip._id, expenseForm);
      setTrip(data.trip);
      setExpenseForm({ title: '', category: 'Food & Dining', amount: '', date: '', notes: '' });
      toast.success('Expense recorded!');
    } catch {
      toast.error('Failed to add expense.');
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    try {
      const { data } = await tripAPI.deleteExpense(trip._id, expenseId);
      setTrip(data.trip);
      toast.success('Expense deleted.');
    } catch {
      toast.error('Could not remove expense.');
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
        <div className="grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-x sm:divide-y-0 divide-slate-100 bg-white p-4 text-center">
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

      {/* TAB 1: ITINERARY TIMELINE */}
      {activeTab === 'itinerary' && (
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

          {/* Days List */}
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
                            onChange={(e) =>
                              setEditDayForm({ ...editDayForm, title: e.target.value })
                            }
                            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-bold"
                          />
                          <input
                            type="date"
                            value={editDayForm.date}
                            onChange={(e) =>
                              setEditDayForm({ ...editDayForm, date: e.target.value })
                            }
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
                          onClick={() => openAddActivityModal(day._id)}
                          className="inline-flex items-center gap-1 rounded-xl bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-700 hover:bg-sky-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add Activity
                        </button>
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
                      {(day.activities || []).length === 0 ? (
                        <p className="rounded-xl bg-slate-50 p-4 text-center text-xs text-slate-500">
                          No activities scheduled for this day yet.
                        </p>
                      ) : (
                        <div className="relative ml-3 border-l-2 border-sky-200 pl-6 space-y-5">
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
                                    onClick={() => handleToggleCompleted(day._id, act)}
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
                                          CATEGORY_BADGE[act.category] ||
                                          'bg-slate-100 text-slate-700'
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
                                        act.completed
                                          ? 'line-through text-slate-500'
                                          : 'text-slate-900'
                                      }`}
                                    >
                                      {act.attractionName}
                                    </h4>
                                    {act.description && (
                                      <p className="mt-1 text-sm text-slate-600">
                                        {act.description}
                                      </p>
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
                                    onClick={() => handleReorderActivity(day._id, act._id, 'up')}
                                    title="Move Up"
                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white disabled:opacity-30"
                                  >
                                    <ArrowUp className="h-4 w-4" />
                                  </button>
                                  <button
                                    disabled={idx === day.activities.length - 1}
                                    onClick={() => handleReorderActivity(day._id, act._id, 'down')}
                                    title="Move Down"
                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white disabled:opacity-30"
                                  >
                                    <ArrowDown className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => openEditActivityModal(day._id, act)}
                                    title="Edit Activity"
                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-sky-600"
                                  >
                                    <Edit3 className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteActivity(day._id, act._id)}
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
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BUDGET & EXPENSES */}
      {activeTab === 'expenses' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-extrabold text-slate-900">Log Trip Expense</h3>
            <form onSubmit={handleAddExpense} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Expense Title</label>
                <input
                  type="text"
                  required
                  value={expenseForm.title}
                  onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
                  placeholder="e.g., Hotel Deposit / Cab Ride"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">Category</label>
                  <select
                    value={expenseForm.category}
                    onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                  >
                    {EXPENSE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-600">Amount (₹)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={expenseForm.amount}
                    onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                    placeholder="1500"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Date</label>
                <input
                  type="date"
                  value={expenseForm.date}
                  onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-sky-600 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
              >
                Add Expense
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Expense Ledger</h3>
                <p className="text-xs text-slate-500">
                  Remaining Budget: ₹
                  {Math.max(0, trip.totalBudget - recordedExpensesTotal).toLocaleString('en-IN')}
                </p>
              </div>
              <span className="rounded-xl bg-orange-50 px-3 py-1.5 text-sm font-extrabold text-orange-700">
                Spent: ₹{recordedExpensesTotal.toLocaleString('en-IN')}
              </span>
            </div>

            {(trip.expenses || []).length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-500">
                No expenses recorded yet for this trip.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-slate-100">
                {trip.expenses.map((exp) => (
                  <div key={exp._id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{exp.title}</p>
                      <p className="text-xs text-slate-500">
                        {exp.category} • {exp.date || 'No date'}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-extrabold text-slate-900">
                        ₹{Number(exp.amount).toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => handleDeleteExpense(exp._id)}
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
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
    </div>
  );
};

export default TripDetailPage;
