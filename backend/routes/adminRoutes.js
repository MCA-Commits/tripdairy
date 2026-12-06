const express = require('express');
const router = express.Router();
const {
  getAdminOverview,
  createDestination,
  deleteDestination,
} = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect, authorizeRoles('admin'));

router.get('/overview', getAdminOverview);
router.post('/destinations', createDestination);
router.delete('/destinations/:id', deleteDestination);

module.exports = router;
