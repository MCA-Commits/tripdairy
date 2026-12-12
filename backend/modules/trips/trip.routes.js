const express = require('express');
const router = express.Router();
const {
  getMyTrips,
  getTripById,
  createTrip,
  updateTrip,
  deleteTrip,
  duplicateTrip,
} = require('./trip.controller');
const { protect } = require('../../middleware/authMiddleware');

router.use(protect);

router.route('/').get(getMyTrips).post(createTrip);
router.route('/:id').get(getTripById).put(updateTrip).delete(deleteTrip);
router.post('/:id/duplicate', duplicateTrip);

module.exports = router;
