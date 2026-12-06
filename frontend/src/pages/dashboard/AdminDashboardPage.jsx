import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { BookOpen, Compass, Map, ShieldCheck, Users } from 'lucide-react';
import { adminAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminDashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI
      .getOverview()
      .then((res) => setData(res.data))
      .catch(() => toast.error('Failed to load admin overview.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading admin overview..." />;
  if (!data) return null;

  const { stats, recentUsers, recentTrips } = data;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sky-400">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Admin Console</h1>
          <p className="text-sm text-slate-500">Role-protected platform analytics & activity.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Travelers', value: stats.totalUsers, icon: Users },
          { label: 'Destinations', value: stats.totalDestinations, icon: Compass },
          { label: 'Trips Planned', value: stats.totalTrips, icon: Map },
          { label: 'Diary Memories', value: stats.totalMemories, icon: BookOpen },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <Icon className="h-5 w-5 text-sky-600" />
            <p className="mt-3 text-2xl font-extrabold text-slate-900">{value}</p>
            <p className="text-xs font-semibold text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-extrabold text-slate-900">Registered Travelers</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {recentUsers.map((u) => (
              <div key={u._id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-bold text-slate-900">{u.name}</p>
                  <p className="text-xs text-slate-500">{u.email}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase text-slate-700">
                  {u.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-extrabold text-slate-900">Recent Trips Across Platform</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {recentTrips.map((t) => (
              <div key={t._id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-bold text-slate-900">{t.tripName}</p>
                  <p className="text-xs text-slate-500">
                    {t.destination} • By {t.user?.name || 'Traveler'}
                  </p>
                </div>
                <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700">
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
