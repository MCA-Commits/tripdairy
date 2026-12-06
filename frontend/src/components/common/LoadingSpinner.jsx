import { Plane } from 'lucide-react';

const LoadingSpinner = ({ text = 'Loading your journey...' }) => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 shadow-card">
      <Plane className="h-7 w-7 animate-bounce" />
    </div>
    <p className="mt-4 text-sm font-medium text-slate-500">{text}</p>
  </div>
);

export default LoadingSpinner;
