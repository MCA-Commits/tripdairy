import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import DestinationCard from '../../components/common/DestinationCard';

const FeaturedDestinations = ({ destinations, loading }) => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
            Curated Getaways
          </span>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">Popular Destinations</h2>
          <p className="mt-2 text-slate-600">
            Handpicked escapes across India and the globe with transparent budget estimates.
          </p>
        </div>
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-600 hover:text-sky-700"
        >
          View all destinations
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-96 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <DestinationCard key={dest._id} destination={dest} />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedDestinations;
