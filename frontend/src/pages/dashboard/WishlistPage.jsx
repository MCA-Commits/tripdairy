import { Link } from 'react-router-dom';
import { Compass, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import DestinationCard from '../../components/common/DestinationCard';

const WishlistPage = () => {
  const { user } = useAuth();
  const wishlist = (user?.wishlist || []).filter((d) => typeof d === 'object' && d !== null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Saved Wishlist</h1>
          <p className="text-sm text-slate-500">
            Destinations you are dreaming about visiting next.
          </p>
        </div>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white"
        >
          <Compass className="h-4 w-4" />
          Explore More
        </Link>
      </div>

      {wishlist.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-card">
          <Heart className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-4 text-lg font-bold text-slate-800">No saved destinations yet</h3>
          <p className="mt-1 text-sm text-slate-500">
            Tap the heart icon on any destination card to save it to your wishlist.
          </p>
          <Link
            to="/explore"
            className="mt-5 inline-block rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white"
          >
            Browse Destinations
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((dest) => (
            <DestinationCard key={dest._id} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
