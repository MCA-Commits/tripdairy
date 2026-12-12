const tripService = require('./trip.service');

// GET /api/trips
const getMyTrips = async (req, res, next) => {
  try {
    const { trips, stats } = await tripService.listUserTrips(req.user._id, req.query);
    res.json({ success: true, count: trips.length, trips, stats });
  } catch (error) {
    next(error);
  }
};

// GET /api/trips/:id
const getTripById = async (req, res, next) => {
  try {
    const trip = await tripService.findTripForUser(req.params.id, req.user, 'view');
    res.json({ success: true, trip });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// POST /api/trips
const createTrip = async (req, res, next) => {
  try {
    const trip = await tripService.createUserTrip(req.user._id, req.body);
    res.status(201).json({
      success: true,
      message: 'Trip created and starter itinerary generated!',
      trip,
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// PUT /api/trips/:id
const updateTrip = async (req, res, next) => {
  try {
    const trip = await tripService.updateUserTrip(req.params.id, req.user, req.body);
    res.json({ success: true, message: 'Trip updated successfully.', trip });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// DELETE /api/trips/:id
const deleteTrip = async (req, res, next) => {
  try {
    await tripService.deleteUserTrip(req.params.id, req.user);
    res.json({ success: true, message: 'Trip deleted successfully.' });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

// POST /api/trips/:id/duplicate
const duplicateTrip = async (req, res, next) => {
  try {
    const duplicated = await tripService.cloneUserTrip(req.params.id, req.user._id);
    res.status(201).json({
      success: true,
      message: 'Trip duplicated successfully!',
      trip: duplicated,
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ success: false, message: error.message });
    }
    next(error);
  }
};

module.exports = {
  getMyTrips,
  getTripById,
  createTrip,
  updateTrip,
  deleteTrip,
  duplicateTrip,
};
