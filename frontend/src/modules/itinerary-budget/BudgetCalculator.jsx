import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, IndianRupee, PieChart, Wallet } from 'lucide-react';
import { tripAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const BudgetManagerPage = () => {
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState({ totalBudget: 0, totalPlannedExpenses: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tripAPI
      .getAll()
      .then(({ data }) => {
        setTrips(data.trips || []);
        if (data.stats) setStats(data.stats);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Calculating travel budgets..." />;

  const remaining = Math.max(0, stats.totalBudget - stats.totalPlannedExpenses);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Travel Budget Manager</h1>
        <p className="text-sm text-slate-500">
          Compare planned trip budgets with itinerary estimates and logged expenses.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
            <Wallet className="h-4 w-4 text-sky-600" />
            Total Allocated Budget
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            ₹{Number(stats.totalBudget).toLocaleString('en-IN')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
            <PieChart className="h-4 w-4 text-orange-500" />
            Planned / Logged Spend
          </div>
          <p className="mt-2 text-3xl font-extrabold text-orange-600">
            ₹{Number(stats.totalPlannedExpenses).toLocaleString('en-IN')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
            <IndianRupee className="h-4 w-4 text-emerald-600" />
            Remaining Buffer
          </div>
          <p className="mt-2 text-3xl font-extrabold text-emerald-600">
            ₹{remaining.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Per Trip Breakdown */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-lg font-extrabold text-slate-900">Trip-by-Trip Budget Breakdown</h2>

        {trips.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No trips yet. Create a trip to start managing its budget.
          </p>
        ) : (
          <div className="mt-5 space-y-4">
            {trips.map((trip) => {
              const itinSpend = (trip.itinerary || []).reduce(
                (sum, d) =>
                  sum + (d.activities || []).reduce((aS, a) => aS + (a.estimatedExpense || 0), 0),
                0
              );
              const extraSpend = (trip.expenses || []).reduce((s, e) => s + (e.amount || 0), 0);
              const used = Math.max(itinSpend, extraSpend);
              const pct =
                trip.totalBudget > 0 ? Math.min(100, Math.round((used / trip.totalBudget) * 100)) : 0;

              return (
                <div
                  key={trip._id}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900">{trip.tripName}</h3>
                      <p className="text-xs text-slate-500">
                        {trip.destination} • {trip.travellersCount} Travellers
                      </p>
                    </div>
                    <Link
                      to={`/trips/${trip._id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:underline"
                    >
                      Manage Expenses
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs font-semibold text-slate-600">
                    <span>
                      Used: ₹{used.toLocaleString('en-IN')} / Budget: ₹
                      {Number(trip.totalBudget).toLocaleString('en-IN')}
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className={`h-full rounded-full ${
                        pct > 90
                          ? 'bg-rose-500'
                          : 'bg-gradient-to-r from-sky-500 to-orange-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetManagerPage;
