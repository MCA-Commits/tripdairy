import { Search } from 'lucide-react';

const DestinationSearch = ({ value, onChange }) => {
  return (
    <div className="relative lg:col-span-2">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search place, state, or country..."
        className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm focus:border-sky-500 focus:outline-none"
      />
    </div>
  );
};

export default DestinationSearch;
