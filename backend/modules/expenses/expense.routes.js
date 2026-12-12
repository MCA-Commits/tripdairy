const express = require('express');
const router = express.Router();
const { addTripExpense, deleteTripExpense } = require('./expense.controller');
const { protect } = require('../../middleware/authMiddleware');

router.use(protect);

router.post('/:id/expenses', addTripExpense);
router.delete('/:id/expenses/:expenseId', deleteTripExpense);

module.exports = router;
