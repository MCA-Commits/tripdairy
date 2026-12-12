import { Link } from 'react-router-dom';
import { MapPin, TrendingUp } from 'lucide-react';
import SmartImage from '../../components/common/SmartImage';

const PopularPlaces = ({ destinations }) => {
  return (
    <section className="border-y border-slate-100 bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-orange-600">
              <TrendingUp className="h-4 w-4" /> Hot This Season
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-slate-900">Trending Travel Places</h2>
          </div>
          <Link
            to="/explore"
            className="text-sm font-bold text-orange-600 hover:text-orange-700"
          >
            Explore trending spots →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest) => (
            <Link
              key={dest._id}
              to={`/destinations/${dest._id}`}
              className="group relative h-72 overflow-hidden rounded-2xl shadow-card"
            >
              <SmartImage
                src={dest.imageUrl}
                alt={dest.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/20 to-transparent" />
              <div className="absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-[11px] font-bold text-white shadow">
                Trending
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-lg font-bold">{dest.name}</h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-200">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {dest.state}, {dest.country}
                </p>
                <p className="mt-2 text-xs font-semibold text-sky-300">
                  From ₹{Number(dest.estimatedBudget).toLocaleString('en-IN')} • {dest.recommendedDays} Days
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularPlaces;
