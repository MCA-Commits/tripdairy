const express = require('express');
const router = express.Router();
const {
  addItineraryDay,
  updateItineraryDay,
  deleteItineraryDay,
  addActivity,
  updateActivity,
  deleteActivity,
  reorderActivity,
} = require('./itinerary.controller');
const { protect } = require('../../middleware/authMiddleware');

router.use(protect);

router.post('/:id/itinerary/days', addItineraryDay);
router.put('/:id/itinerary/days/:dayId', updateItineraryDay);
router.delete('/:id/itinerary/days/:dayId', deleteItineraryDay);
router.post('/:id/itinerary/days/:dayId/activities', addActivity);
router.put('/:id/itinerary/days/:dayId/activities/:activityId', updateActivity);
router.delete('/:id/itinerary/days/:dayId/activities/:activityId', deleteActivity);
router.patch('/:id/itinerary/days/:dayId/activities/:activityId/reorder', reorderActivity);

module.exports = router;
