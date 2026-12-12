import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, MapPin, PlusCircle } from 'lucide-react';
import { tripAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ItineraryOverviewPage = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tripAPI
      .getAll()
      .then(({ data }) => setTrips(data.trips || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading your itineraries..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Itinerary Planner</h1>
          <p className="text-sm text-slate-500">
            Select a trip to build, reorder, save, and print your day-by-day timeline.
          </p>
        </div>
        <Link
          to="/trips/create"
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white"
        >
          <PlusCircle className="h-4 w-4" />
          New Trip Itinerary
        </Link>
      </div>

      {trips.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-card">
          <CalendarClock className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-4 text-lg font-bold text-slate-800">No itineraries created yet</h3>
          <Link
            to="/trips/create"
            className="mt-4 inline-block rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white"
          >
            Create Your First Trip
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {trips.map((trip) => {
            const totalActivities = (trip.itinerary || []).reduce(
              (sum, d) => sum + (d.activities?.length || 0),
              0
            );
            return (
              <div
                key={trip._id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
                      {trip.itinerary?.length || 0} Days • {totalActivities} Activities
                    </span>
                    <h2 className="mt-2.5 text-xl font-extrabold text-slate-900">
                      {trip.tripName}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-orange-500" />
                      {trip.destination} ({trip.startDate} to {trip.endDate})
                    </p>
                  </div>
                </div>

                {/* Preview first 3 days */}
                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {(trip.itinerary || []).slice(0, 3).map((day) => (
                    <div
                      key={day._id}
                      className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2 text-xs"
                    >
                      <span className="font-bold text-slate-800">{day.title}</span>
                      <span className="text-slate-500">
                        {day.activities?.length || 0} planned items
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/trips/${trip._id}`}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-800 py-2.5 text-sm font-bold text-white transition hover:brightness-105"
                >
                  Open Timeline Planner
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ItineraryOverviewPage;
