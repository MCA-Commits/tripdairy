const express = require('express');
const router = express.Router();
const {
  getMyTrips,
  getTripById,
  createTrip,
  updateTrip,
  deleteTrip,
  duplicateTrip,
  addTripExpense,
  deleteTripExpense,
} = require('../controllers/tripController');
const {
  addItineraryDay,
  updateItineraryDay,
  deleteItineraryDay,
  addActivity,
  updateActivity,
  deleteActivity,
  reorderActivity,
} = require('../controllers/itineraryController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/').get(getMyTrips).post(createTrip);
router.route('/:id').get(getTripById).put(updateTrip).delete(deleteTrip);
router.post('/:id/duplicate', duplicateTrip);

// Expenses
router.post('/:id/expenses', addTripExpense);
router.delete('/:id/expenses/:expenseId', deleteTripExpense);

// Itinerary Planner
router.post('/:id/itinerary/days', addItineraryDay);
router.put('/:id/itinerary/days/:dayId', updateItineraryDay);
router.delete('/:id/itinerary/days/:dayId', deleteItineraryDay);
router.post('/:id/itinerary/days/:dayId/activities', addActivity);
router.put('/:id/itinerary/days/:dayId/activities/:activityId', updateActivity);
router.delete('/:id/itinerary/days/:dayId/activities/:activityId', deleteActivity);
router.patch('/:id/itinerary/days/:dayId/activities/:activityId/reorder', reorderActivity);

module.exports = router;
