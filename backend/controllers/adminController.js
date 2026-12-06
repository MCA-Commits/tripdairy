const User = require('../models/User');
const Destination = require('../models/Destination');
const Trip = require('../models/Trip');
const DiaryEntry = require('../models/DiaryEntry');

// GET /api/admin/overview
const getAdminOverview = async (req, res, next) => {
  try {
    const [totalUsers, totalDestinations, totalTrips, totalMemories, recentUsers, allTrips] =
      await Promise.all([
        User.countDocuments(),
        Destination.countDocuments(),
        Trip.countDocuments(),
        DiaryEntry.countDocuments(),
        User.find().select('-password').sort({ createdAt: -1 }).limit(10),
        Trip.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(10),
      ]);

    res.json({
      success: true,
      stats: { totalUsers, totalDestinations, totalTrips, totalMemories },
      recentUsers,
      recentTrips: allTrips,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/admin/destinations
const createDestination = async (req, res, next) => {
  try {
    const destination = await Destination.create(req.body);
    res.status(201).json({ success: true, message: 'Destination added.', destination });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/admin/destinations/:id
const deleteDestination = async (req, res, next) => {
  try {
    const dest = await Destination.findByIdAndDelete(req.params.id);
    if (!dest) return res.status(404).json({ success: false, message: 'Destination not found.' });
    res.json({ success: true, message: 'Destination deleted.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAdminOverview, createDestination, deleteDestination };
