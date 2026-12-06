import { Link } from 'react-router-dom';
import { Award, Compass, Globe2, Heart, Plane, ShieldCheck } from 'lucide-react';
import SmartImage from '../../components/common/SmartImage';

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-sky-900 py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
            <Plane className="h-3.5 w-3.5 text-orange-400" />
            About TripDiary
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            Your Journey, Your Memories, Your Story.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200">
            TripDiary was crafted for travelers who love structured plans without losing the magic of
            spontaneous discovery.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl shadow-elevated">
            <SmartImage
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80"
              alt="About TripDiary"
              className="h-[380px] w-full object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
              Our Mission
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Plan Better. Travel Happier. Remember Forever.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Too many trips get scattered across sticky notes, chat threads, and messy spreadsheets.
              TripDiary unifies destination discovery, budget planning, day-wise timelines, and
              personal travel journals inside one clean platform.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              Whether you are planning a weekend escape to Ooty or Kodaikanal, a backwater cruise in
              Kerala, a heritage trail through Rajasthan, or an international adventure to Bali or
              Japan, TripDiary keeps everything organized.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/explore"
                className="rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-700"
              >
                Explore Destinations
              </Link>
              <Link
                to="/register"
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Compass,
              title: 'Curated Guides',
              desc: '20+ verified Indian & international destination profiles with real expense benchmarks.',
            },
            {
              icon: Globe2,
              title: 'Flexible Itineraries',
              desc: 'Create, duplicate, reorder, and print day-by-day plans tailored to your pace.',
            },
            {
              icon: Heart,
              title: 'Personal Travel Diary',
              desc: 'Save meaningful stories, moods, and trip highlights that outlast your flight home.',
            },
            {
              icon: ShieldCheck,
              title: 'Secure Cloud Storage',
              desc: 'Powered by MongoDB and encrypted authentication so your travel plans stay protected.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
              <Icon className="h-8 w-8 text-sky-600" />
              <h3 className="mt-3 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
