import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Filter, RotateCcw, Search } from 'lucide-react';
import { destinationAPI } from '../../services/api';
import DestinationCard from '../../components/common/DestinationCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const CATEGORIES = [
  'All',
  'Beaches',
  'Mountains',
  'Historical Places',
  'Adventure',
  'Nature',
  'Religious Places',
  'Family Destinations',
];

const TRAVEL_TYPES = [
  'All',
  'Solo Travel',
  'Family Trip',
  'Friends Trip',
  'Couple Trip',
  'Adventure Trip',
  'Business Trip',
];

const BUDGET_RANGES = [
  { label: 'Any Budget', value: '' },
  { label: 'Under ₹15,000', value: '15000' },
  { label: 'Under ₹25,000', value: '25000' },
  { label: 'Under ₹50,000', value: '50000' },
  { label: 'Under ₹1,00,000', value: '100000' },
  { label: 'Luxury (Up to ₹2,50,000)', value: '250000' },
];

const ExploreDestinationsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [destinations, setDestinations] = useState([]);
  const [filterMeta, setFilterMeta] = useState({ countries: [], states: [] });
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    region: searchParams.get('region') || 'All',
    country: searchParams.get('country') || 'All',
    state: searchParams.get('state') || 'All',
    category: searchParams.get('category') || 'All',
    travelType: searchParams.get('travelType') || 'All',
    maxBudget: searchParams.get('maxBudget') || '',
  });

  useEffect(() => {
    const fetchDestinations = async () => {
      setLoading(true);
      try {
        const params = {};
        if (filters.search.trim()) params.search = filters.search.trim();
        if (filters.region !== 'All') params.region = filters.region;
        if (filters.country !== 'All') params.country = filters.country;
        if (filters.state !== 'All') params.state = filters.state;
        if (filters.category !== 'All') params.category = filters.category;
        if (filters.travelType !== 'All') params.travelType = filters.travelType;
        if (filters.maxBudget) params.maxBudget = filters.maxBudget;

        const { data } = await destinationAPI.getAll(params);
        setDestinations(data.destinations || []);
        if (data.filters) setFilterMeta(data.filters);
      } catch (err) {
        console.error('Error fetching destinations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      region: 'All',
      country: 'All',
      state: 'All',
      category: 'All',
      travelType: 'All',
      maxBudget: '',
    });
    setSearchParams({});
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-sky-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300">
            <Compass className="h-4 w-4 text-orange-400" />
            Discover India & The World
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Explore Destinations
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Filter across Tamil Nadu, Kerala, Karnataka, Goa, Rajasthan, Himachal Pradesh, and iconic
            international destinations.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Category Chips */}
        <div className="flex flex-wrap gap-2 pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => updateFilter('category', cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                filters.category === cat
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:text-sky-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Filter className="h-4 w-4 text-sky-600" />
              Filter Destinations
            </div>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {/* Search */}
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
                placeholder="Search place, state, or country..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>

            {/* Country */}
            <select
              value={filters.country}
              onChange={(e) => updateFilter('country', e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-sky-500 focus:outline-none"
            >
              <option value="All">All Countries</option>
              {filterMeta.countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* State */}
            <select
              value={filters.state}
              onChange={(e) => updateFilter('state', e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-sky-500 focus:outline-none"
            >
              <option value="All">All States / Regions</option>
              {filterMeta.states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {/* Budget Range */}
            <select
              value={filters.maxBudget}
              onChange={(e) => updateFilter('maxBudget', e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-sky-500 focus:outline-none"
            >
              {BUDGET_RANGES.map((b) => (
                <option key={b.label} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>

            {/* Travel Type */}
            <select
              value={filters.travelType}
              onChange={(e) => updateFilter('travelType', e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-sky-500 focus:outline-none"
            >
              {TRAVEL_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Travel Types' : t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm font-medium text-slate-600">
            Showing <span className="font-bold text-slate-900">{destinations.length}</span>{' '}
            destinations
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Discovering destinations..." />
        ) : destinations.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-card">
            <Compass className="mx-auto h-12 w-12 text-slate-300" />
            <h3 className="mt-4 text-lg font-bold text-slate-800">No destinations matched</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your budget range, state, or category filter.
            </p>
            <button
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white"
            >
              Show All Destinations
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((dest) => (
              <DestinationCard key={dest._id} destination={dest} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExploreDestinationsPage;
