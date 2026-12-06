const express = require('express');
const router = express.Router();
const {
  getDiaryEntries,
  createDiaryEntry,
  updateDiaryEntry,
  deleteDiaryEntry,
} = require('../controllers/diaryController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.route('/').get(getDiaryEntries).post(createDiaryEntry);
router.route('/:id').put(updateDiaryEntry).delete(deleteDiaryEntry);

module.exports = router;
