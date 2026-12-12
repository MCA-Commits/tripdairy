import { useState } from 'react';
import toast from 'react-hot-toast';
import { Trash2 } from 'lucide-react';
import { tripAPI } from '../../services/api';

const EXPENSE_CATEGORIES = [
  'Accommodation',
  'Transport',
  'Food & Dining',
  'Activities',
  'Shopping',
  'Other',
];

const ExpenseTracker = ({ trip, onTripUpdate }) => {
  const [expenseForm, setExpenseForm] = useState({
    title: '',
    category: 'Food & Dining',
    amount: '',
    date: '',
    notes: '',
  });

  const recordedExpensesTotal = (trip.expenses || []).reduce((sum, e) => sum + (e.amount || 0), 0);

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!expenseForm.title.trim() || !expenseForm.amount) {
      return toast.error('Enter expense title and amount.');
    }
    try {
      const { data } = await tripAPI.addExpense(trip._id, expenseForm);
      onTripUpdate(data.trip);
      setExpenseForm({ title: '', category: 'Food & Dining', amount: '', date: '', notes: '' });
      toast.success('Expense recorded!');
    } catch {
      toast.error('Failed to add expense.');
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    try {
      const { data } = await tripAPI.deleteExpense(trip._id, expenseId);
      onTripUpdate(data.trip);
      toast.success('Expense deleted.');
    } catch {
      toast.error('Could not remove expense.');
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h3 className="text-lg font-extrabold text-slate-900">Log Trip Expense</h3>
        <form onSubmit={handleAddExpense} className="mt-4 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600">Expense Title</label>
            <input
              type="text"
              required
              value={expenseForm.title}
              onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
              placeholder="e.g., Hotel Deposit / Cab Ride"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">Category</label>
              <select
                value={expenseForm.category}
                onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                {EXPENSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-600">Amount (₹)</label>
              <input
                type="number"
                required
                min="0"
                value={expenseForm.amount}
                onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                placeholder="1500"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600">Date</label>
            <input
              type="date"
              value={expenseForm.date}
              onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-sky-600 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
          >
            Add Expense
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-2">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">Expense Ledger</h3>
            <p className="text-xs text-slate-500">
              Remaining Budget: ₹
              {Math.max(0, trip.totalBudget - recordedExpensesTotal).toLocaleString('en-IN')}
            </p>
          </div>
          <span className="rounded-xl bg-orange-50 px-3 py-1.5 text-sm font-extrabold text-orange-700">
            Spent: ₹{recordedExpensesTotal.toLocaleString('en-IN')}
          </span>
        </div>

        {(trip.expenses || []).length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            No expenses recorded yet for this trip.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {trip.expenses.map((exp) => (
              <div key={exp._id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">{exp.title}</p>
                  <p className="text-xs text-slate-500">
                    {exp.category} • {exp.date || 'No date'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-slate-900">
                    ₹{Number(exp.amount).toLocaleString('en-IN')}
                  </span>
                  <button
                    onClick={() => handleDeleteExpense(exp._id)}
                    className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseTracker;
