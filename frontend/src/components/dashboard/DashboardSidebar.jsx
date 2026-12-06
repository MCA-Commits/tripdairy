import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CalendarClock,
  Compass,
  Heart,
  LayoutDashboard,
  LogOut,
  Map,
  Plane,
  PlusCircle,
  ShieldCheck,
  UserCircle,
  Wallet,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardSidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Create New Trip', to: '/trips/create', icon: PlusCircle },
    { label: 'My Trips', to: '/trips', icon: Map },
    { label: 'Itinerary Planner', to: '/itinerary', icon: CalendarClock },
    { label: 'My Travel Diary', to: '/diary', icon: BookOpen },
    { label: 'Budget Manager', to: '/budget', icon: Wallet },
    { label: 'Saved Wishlist', to: '/wishlist', icon: Heart },
    { label: 'Explore Destinations', to: '/explore', icon: Compass },
    { label: 'Profile Settings', to: '/profile', icon: UserCircle },
  ];

  if (user?.role === 'admin') {
    navItems.push({ label: 'Admin Console', to: '/admin', icon: ShieldCheck });
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-900 text-slate-200 transition-transform duration-300 lg:static lg:translate-x-0 no-print ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Brand */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow">
              <Plane className="h-5 w-5 -rotate-12" />
            </div>
            <div>
              <span className="text-lg font-extrabold text-white">
                Trip<span className="text-sky-400">Diary</span>
              </span>
              <span className="block text-[10px] text-slate-400">Traveler Workspace</span>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User summary */}
        <div className="border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-3">
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt={user.name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-sky-500/40"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-bold text-white">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">{user?.name}</p>
              <p className="truncate text-xs text-slate-400">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard' || to === '/trips'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-md'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom logout */}
        <div className="border-t border-slate-800 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 py-2.5 text-sm font-semibold text-rose-400 transition hover:bg-rose-500/10 hover:text-rose-300"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
