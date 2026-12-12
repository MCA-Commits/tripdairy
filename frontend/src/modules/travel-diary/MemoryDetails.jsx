import { Calendar, MapPin, Sparkles, X } from 'lucide-react';
import SmartImage from '../../components/common/SmartImage';

const MemoryDetails = ({ entry, onClose }) => {
  if (!entry) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64">
          <SmartImage
            src={entry.photoUrl}
            alt={entry.title}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-slate-900/75 p-2 text-white hover:bg-slate-900"
            aria-label="Close memory details"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-6 text-white">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-orange-400" />
              {entry.mood}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold">{entry.title}</h3>
            <p className="mt-1 flex items-center gap-3 text-xs text-sky-100">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-orange-400" />
                {entry.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-sky-300" />
                {entry.date}
              </span>
            </p>
          </div>
        </div>

        <div className="space-y-4 p-6">
          {entry.trip && (
            <p className="text-xs font-bold text-sky-600">
              Linked Trip: {entry.trip.tripName}
            </p>
          )}
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
            {entry.story}
          </p>
          {entry.highlights?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {entry.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700"
                >
                  # {h}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemoryDetails;
