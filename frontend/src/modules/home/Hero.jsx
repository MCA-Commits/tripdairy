import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Search, Sparkles } from 'lucide-react';
import SmartImage from '../../components/common/SmartImage';

const Hero = ({ searchQuery, setSearchQuery, onSearch }) => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-slate-900">
      <SmartImage
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85"
        alt="Discover the World with TripDiary"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-blue-950/70 to-sky-900/50" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-200 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-orange-400" />
            ✈ TripDiary — Plan Better. Travel Happier. Remember Forever.
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Discover the World, <span className="text-sky-400">One Trip at a Time.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Plan your perfect journey, organize your budget and save every unforgettable memory.
          </p>

          {/* Search destination input */}
          <form
            onSubmit={onSearch}
            className="mt-8 flex flex-col gap-3 rounded-2xl bg-white/95 p-2.5 shadow-elevated backdrop-blur sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="h-5 w-5 shrink-0 text-sky-600" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destination (e.g., Ooty, Munnar, Bali, Jaipur, Paris)..."
                className="w-full bg-transparent py-2 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
            >
              Search Destination
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/trips/create"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Start Planning
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Compass className="h-4 w-4 text-orange-300" />
              Explore Destinations
            </Link>
          </div>

          {/* Quick region pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <span className="font-semibold text-slate-400">Quick Picks:</span>
            {['Tamil Nadu', 'Kerala', 'Goa', 'Rajasthan', 'Himachal Pradesh', 'International'].map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    navigate(
                      item === 'International'
                        ? '/explore?region=International'
                        : `/explore?state=${encodeURIComponent(item)}`
                    )
                  }
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-medium text-white transition hover:border-sky-400 hover:bg-sky-500/30"
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
