const Trip = require('../../models/Trip');

const verifyTripOwnership = async (tripId, userId) => {
  const trip = await Trip.findById(tripId);
  if (!trip) return { error: 'Trip not found.', status: 404 };
  if (trip.user.toString() !== userId.toString()) {
    return { error: 'Not authorized to modify this itinerary.', status: 403 };
  }
  return { trip };
};

// POST /api/trips/:id/itinerary/days
const addItineraryDay = async (req, res, next) => {
  try {
    const { trip, error, status } = await verifyTripOwnership(req.params.id, req.user._id);
    if (error) return res.status(status).json({ success: false, message: error });

    const nextDayNum = trip.itinerary.length + 1;
    const { title, date } = req.body;

    trip.itinerary.push({
      dayNumber: nextDayNum,
      title: title || `Day ${nextDayNum} – Exploration`,
      date: date || '',
      activities: [],
    });

    await trip.save();
    res.status(201).json({ success: true, message: 'Day added to itinerary.', trip });
  } catch (error) {
    next(error);
  }
};

// PUT /api/trips/:id/itinerary/days/:dayId
const updateItineraryDay = async (req, res, next) => {
  try {
    const { trip, error, status } = await verifyTripOwnership(req.params.id, req.user._id);
    if (error) return res.status(status).json({ success: false, message: error });

    const day = trip.itinerary.id(req.params.dayId);
    if (!day) return res.status(404).json({ success: false, message: 'Day not found.' });

    if (req.body.title !== undefined) day.title = req.body.title;
    if (req.body.date !== undefined) day.date = req.body.date;

    await trip.save();
    res.json({ success: true, message: 'Day updated.', trip });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/trips/:id/itinerary/days/:dayId
const deleteItineraryDay = async (req, res, next) => {
  try {
    const { trip, error, status } = await verifyTripOwnership(req.params.id, req.user._id);
    if (error) return res.status(status).json({ success: false, message: error });

    trip.itinerary = trip.itinerary.filter((d) => d._id.toString() !== req.params.dayId);
    trip.itinerary.forEach((d, idx) => {
      d.dayNumber = idx + 1;
    });

    await trip.save();
    res.json({ success: true, message: 'Day removed from itinerary.', trip });
  } catch (error) {
    next(error);
  }
};

// POST /api/trips/:id/itinerary/days/:dayId/activities
const addActivity = async (req, res, next) => {
  try {
    const { trip, error, status } = await verifyTripOwnership(req.params.id, req.user._id);
    if (error) return res.status(status).json({ success: false, message: error });

    const day = trip.itinerary.id(req.params.dayId);
    if (!day) return res.status(404).json({ success: false, message: 'Itinerary day not found.' });

    const { time, attractionName, description, estimatedExpense, category, notes } = req.body;
    if (!attractionName) {
      return res.status(400).json({ success: false, message: 'Attraction or activity name is required.' });
    }

    day.activities.push({
      time: time || '09:00 AM',
      attractionName: attractionName.trim(),
      description: description || '',
      estimatedExpense: Number(estimatedExpense) || 0,
      category: category || 'Sightseeing',
      notes: notes || '',
      completed: false,
    });

    await trip.save();
    res.status(201).json({ success: true, message: 'Activity added to timeline.', trip });
  } catch (error) {
    next(error);
  }
};

// PUT /api/trips/:id/itinerary/days/:dayId/activities/:activityId
const updateActivity = async (req, res, next) => {
  try {
    const { trip, error, status } = await verifyTripOwnership(req.params.id, req.user._id);
    if (error) return res.status(status).json({ success: false, message: error });

    const day = trip.itinerary.id(req.params.dayId);
    if (!day) return res.status(404).json({ success: false, message: 'Day not found.' });

    const activity = day.activities.id(req.params.activityId);
    if (!activity) return res.status(404).json({ success: false, message: 'Activity not found.' });

    const fields = ['time', 'attractionName', 'description', 'estimatedExpense', 'category', 'notes', 'completed'];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) {
        activity[f] = f === 'estimatedExpense' ? Number(req.body[f]) || 0 : req.body[f];
      }
    });

    await trip.save();
    res.json({ success: true, message: 'Activity updated.', trip });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/trips/:id/itinerary/days/:dayId/activities/:activityId
const deleteActivity = async (req, res, next) => {
  try {
    const { trip, error, status } = await verifyTripOwnership(req.params.id, req.user._id);
    if (error) return res.status(status).json({ success: false, message: error });

    const day = trip.itinerary.id(req.params.dayId);
    if (!day) return res.status(404).json({ success: false, message: 'Day not found.' });

    day.activities = day.activities.filter((a) => a._id.toString() !== req.params.activityId);
    await trip.save();
    res.json({ success: true, message: 'Activity deleted.', trip });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/trips/:id/itinerary/days/:dayId/activities/:activityId/reorder
const reorderActivity = async (req, res, next) => {
  try {
    const { direction } = req.body; // 'up' | 'down'
    const { trip, error, status } = await verifyTripOwnership(req.params.id, req.user._id);
    if (error) return res.status(status).json({ success: false, message: error });

    const day = trip.itinerary.id(req.params.dayId);
    if (!day) return res.status(404).json({ success: false, message: 'Day not found.' });

    const idx = day.activities.findIndex((a) => a._id.toString() === req.params.activityId);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Activity not found.' });

    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx >= 0 && swapIdx < day.activities.length) {
      const temp = day.activities[idx];
      day.activities[idx] = day.activities[swapIdx];
      day.activities[swapIdx] = temp;
      await trip.save();
    }

    res.json({ success: true, message: 'Itinerary order saved.', trip });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addItineraryDay,
  updateItineraryDay,
  deleteItineraryDay,
  addActivity,
  updateActivity,
  deleteActivity,
  reorderActivity,
};
