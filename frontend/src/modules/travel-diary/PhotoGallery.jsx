import { MapPin } from 'lucide-react';
import SmartImage from '../../components/common/SmartImage';

const PhotoGallery = ({ entries, onSelect }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map((entry) => (
        <button
          key={entry._id}
          type="button"
          onClick={() => onSelect(entry)}
          className="group relative h-64 overflow-hidden rounded-2xl text-left shadow-card"
        >
          <SmartImage
            src={entry.photoUrl}
            alt={entry.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur">
              {entry.mood}
            </span>
            <h3 className="mt-1.5 text-base font-bold">{entry.title}</h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-sky-100">
              <MapPin className="h-3.5 w-3.5 text-orange-400" />
              {entry.location} • {entry.date}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default PhotoGallery;
