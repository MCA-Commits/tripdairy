const Trip = require('../../models/Trip');

// POST /api/trips/:id/expenses
const addTripExpense = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip || trip.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Trip not found.' });
    }

    const { title, category, amount, date, notes } = req.body;
    if (!title || amount === undefined) {
      return res.status(400).json({ success: false, message: 'Expense title and amount are required.' });
    }

    trip.expenses.push({
      title: title.trim(),
      category: category || 'Other',
      amount: Number(amount) || 0,
      date: date || new Date().toISOString().split('T')[0],
      notes: notes || '',
    });

    await trip.save();
    res.status(201).json({ success: true, message: 'Expense recorded.', trip });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/trips/:id/expenses/:expenseId
const deleteTripExpense = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip || trip.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ success: false, message: 'Trip not found.' });
    }

    trip.expenses = trip.expenses.filter((e) => e._id.toString() !== req.params.expenseId);
    await trip.save();
    res.json({ success: true, message: 'Expense removed.', trip });
  } catch (error) {
    next(error);
  }
};

module.exports = { addTripExpense, deleteTripExpense };
