import { Link } from 'react-router-dom';
import { Calendar, Heart, IndianRupee, MapPin, Star, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SmartImage from './SmartImage';

const DestinationCard = ({ destination }) => {
  const { isInWishlist, toggleWishlist } = useAuth();
  const saved = isInWishlist(destination._id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <SmartImage
          src={destination.imageUrl}
          alt={destination.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/15 to-transparent" />

        {/* Category & Rating */}
        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800 shadow-sm">
            {destination.category}
          </span>
          <button
            type="button"
            onClick={() => toggleWishlist(destination._id)}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md transition ${
              saved
                ? 'bg-orange-500 text-white'
                : 'bg-white/95 text-slate-600 hover:bg-orange-50 hover:text-orange-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Location overlay */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
          <div>
            <h3 className="text-lg font-bold leading-snug">{destination.name}</h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-sky-100">
              <MapPin className="h-3.5 w-3.5 text-orange-400" />
              {destination.state === destination.country
                ? destination.country
                : `${destination.state}, ${destination.country}`}
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-lg bg-slate-900/75 px-2 py-1 text-xs font-bold text-amber-300 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {destination.rating?.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
          {destination.shortDescription}
        </p>

        {/* Budget & Best time */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-slate-50 p-3 text-xs">
          <div>
            <span className="block text-slate-400">Est. Budget</span>
            <span className="mt-0.5 flex items-center font-bold text-slate-800">
              <IndianRupee className="h-3.5 w-3.5 text-sky-600" />
              {Number(destination.estimatedBudget).toLocaleString('en-IN')}
            </span>
          </div>
          <div>
            <span className="block text-slate-400">Best Time</span>
            <span className="mt-0.5 flex items-center gap-1 font-semibold text-slate-800 truncate">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-orange-500" />
              <span className="truncate">{destination.bestTimeToVisit}</span>
            </span>
          </div>
        </div>

        {/* Popular attractions chips */}
        {destination.popularAttractions?.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Top Attractions
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {destination.popularAttractions.slice(0, 3).map((attr) => (
                <span
                  key={attr.name}
                  className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700"
                >
                  {attr.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <Link
            to={`/destinations/${destination._id}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-800 py-2.5 text-sm font-semibold text-white transition hover:brightness-105"
          >
            View Details
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => toggleWishlist(destination._id)}
            className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
              saved
                ? 'border-orange-200 bg-orange-50 text-orange-600'
                : 'border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-600'
            }`}
          >
            {saved ? 'Saved' : 'Wishlist'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
