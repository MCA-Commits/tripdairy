import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { destinationAPI } from '../../services/api';
import DestinationCard from '../../components/common/DestinationCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import DestinationFilter from './DestinationFilter';
import './Destinations.css';

const DestinationList = () => {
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
    <div className="destinations-module bg-slate-50 min-h-screen">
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
        <DestinationFilter
          filters={filters}
          filterMeta={filterMeta}
          onUpdate={updateFilter}
          onReset={resetFilters}
        />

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

export default DestinationList;
