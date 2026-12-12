import { Filter, RotateCcw } from 'lucide-react';
import DestinationSearch from './DestinationSearch';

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

const DestinationFilter = ({ filters, filterMeta, onUpdate, onReset }) => {
  return (
    <>
      {/* Category Chips */}
      <div className="flex flex-wrap gap-2 pb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onUpdate('category', cat)}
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
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <DestinationSearch
            value={filters.search}
            onChange={(val) => onUpdate('search', val)}
          />

          {/* Country */}
          <select
            value={filters.country}
            onChange={(e) => onUpdate('country', e.target.value)}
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
            onChange={(e) => onUpdate('state', e.target.value)}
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
            onChange={(e) => onUpdate('maxBudget', e.target.value)}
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
            onChange={(e) => onUpdate('travelType', e.target.value)}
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
    </>
  );
};

export default DestinationFilter;
