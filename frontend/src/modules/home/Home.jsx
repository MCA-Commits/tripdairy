import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Globe2,
  HeartHandshake,
  IndianRupee,
  ListChecks,
  Mail,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { destinationAPI, miscAPI } from '../../services/api';
import SmartImage from '../../components/common/SmartImage';
import Hero from './Hero';
import FeaturedDestinations from './FeaturedDestinations';
import PopularPlaces from './PopularPlaces';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [popularDestinations, setPopularDestinations] = useState([]);
  const [trendingDestinations, setTrendingDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    const fetchHighlights = async () => {
      try {
        const [popRes, trendRes] = await Promise.all([
          destinationAPI.getAll({ popular: 'true' }),
          destinationAPI.getAll({ trending: 'true' }),
        ]);
        setPopularDestinations((popRes.data.destinations || []).slice(0, 6));
        setTrendingDestinations((trendRes.data.destinations || []).slice(0, 4));
      } catch (err) {
        console.error('Failed to load homepage destinations:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHighlights();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      toast.error('Please enter your email address.');
      return;
    }
    setSubscribing(true);
    try {
      const { data } = await miscAPI.subscribeNewsletter(newsletterEmail.trim());
      toast.success(data.message);
      setNewsletterEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Subscription failed.');
    } finally {
      setSubscribing(false);
    }
  };

  const whyChoose = [
    {
      icon: CalendarCheck,
      title: 'Day-by-Day Precision',
      desc: 'Organize every flight, hotel check-in, attraction, and meal in a clean interactive timeline.',
      color: 'bg-sky-50 text-sky-600',
    },
    {
      icon: IndianRupee,
      title: 'Smart Budget Clarity',
      desc: 'Track estimated vs. actual expenses across stay, food, and transport without spreadsheets.',
      color: 'bg-orange-50 text-orange-600',
    },
    {
      icon: BookOpen,
      title: 'Built-In Travel Diary',
      desc: 'Capture stories, highlights, moods, and travel memories tied directly to each trip.',
      color: 'bg-blue-50 text-blue-700',
    },
    {
      icon: ShieldCheck,
      title: 'Private & Always Accessible',
      desc: 'Your trips, wishlists, and printable itineraries stay safely synced in MongoDB.',
      color: 'bg-emerald-50 text-emerald-600',
    },
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Pick Your Dream Spot',
      desc: 'Browse curated Indian & international destinations filtered by budget, season, and travel style.',
    },
    {
      step: '02',
      title: 'Build Your Itinerary',
      desc: 'Set trip dates, group size, transport, and reorder day-wise activities effortlessly.',
    },
    {
      step: '03',
      title: 'Track & Save Memories',
      desc: 'Monitor your travel budget on the go, print your schedule, and write your travel diary.',
    },
  ];

  const testimonials = [
    {
      name: 'Priya Nair',
      trip: 'Kerala & Munnar Family Trip',
      quote:
        'TripDiary turned our 5-day Kerala family trip into a stress-free experience. Everyone had the printed day-wise itinerary and budget breakdown in hand!',
      avatar: 'PN',
    },
    {
      name: 'Rohan Deshmukh',
      trip: 'Bali Adventure with Friends',
      quote:
        'Reordering activities in the timeline and splitting estimated costs helped our group stay right on budget without missing a single Ubud waterfall.',
      avatar: 'RD',
    },
    {
      name: 'Ananya Krishnan',
      trip: 'Ooty & Kodaikanal Solo Escape',
      quote:
        'I adore the Travel Diary section! Being able to save my hill-station stories right alongside the exact trip plan feels magical.',
      avatar: 'AK',
    },
  ];

  return (
    <div className="home-module">
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleHeroSearch}
      />

      <FeaturedDestinations destinations={popularDestinations} loading={loading} />

      <PopularPlaces destinations={trendingDestinations} />

      {/* WHY CHOOSE TRIPDIARY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
            Built For Modern Travelers
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Why Choose TripDiary?</h2>
          <p className="mt-3 text-slate-600">
            Everything you need to plan seamlessly, travel smarter, and hold on to every story.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
              Simple 3-Step Workflow
            </span>
            <h2 className="mt-2 text-3xl font-extrabold">How TripDiary Works</h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
              >
                <span className="text-4xl font-extrabold text-sky-400/40">{item.step}</span>
                <h3 className="mt-3 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL PLANNING FEATURES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
              Complete Travel Suite
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Travel Planning Features Designed Around Real Journeys
            </h2>
            <p className="mt-3 text-slate-600">
              From solo backpacking in Himachal to multi-family coastal getaways in Goa, keep every
              detail organized in one clean workspace.
            </p>

            <div className="mt-7 space-y-4">
              {[
                {
                  icon: ListChecks,
                  title: 'Interactive Day-Wise Timeline',
                  text: 'Add attractions, timestamps, notes, and reorder activities with one click.',
                },
                {
                  icon: Globe2,
                  title: 'India & Global Destination Guides',
                  text: 'Explore 20+ detailed guides with expense breakdowns and local travel tips.',
                },
                {
                  icon: HeartHandshake,
                  title: 'Duplicate & Customize Past Trips',
                  text: 'Clone any itinerary for a new season or travel group in seconds.',
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-4 rounded-xl bg-slate-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{title}</h4>
                    <p className="mt-1 text-sm text-slate-600">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-elevated">
              <SmartImage
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
                alt="Travel planning features"
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-6 right-6 rounded-2xl bg-white p-4 shadow-elevated sm:left-8 sm:right-auto sm:w-80">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 shrink-0 text-emerald-500" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Print-Ready Itineraries</p>
                  <p className="text-xs text-slate-500">
                    Save to MongoDB & print cleanly anytime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-sky-50/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
              Traveler Stories
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Loved by Explorers</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="flex flex-col rounded-2xl border border-sky-100 bg-white p-6 shadow-card"
              >
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                  "{item.quote}"
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-blue-800 text-xs font-bold text-white">
                    {item.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.trip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-sky-500 via-blue-700 to-slate-900 p-8 text-white shadow-elevated sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <Mail className="mx-auto h-10 w-10 text-orange-300" />
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Get Weekly Destination Inspiration & Budget Guides
            </h2>
            <p className="mt-2 text-sm text-sky-100">
              Join fellow travelers receiving curated seasonal routes, hidden gems, and smart packing tips.
            </p>
            <form
              onSubmit={handleNewsletter}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:w-80"
                required
              />
              <button
                type="submit"
                disabled={subscribing}
                className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-600 disabled:opacity-60"
              >
                {subscribing ? 'Subscribing...' : 'Subscribe Free'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
