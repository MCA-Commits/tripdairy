import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Compass,
  Globe2,
  HeartHandshake,
  IndianRupee,
  ListChecks,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from 'lucide-react';
import { destinationAPI, miscAPI } from '../../services/api';
import DestinationCard from '../../components/common/DestinationCard';
import SmartImage from '../../components/common/SmartImage';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState('All');
  const [popularDestinations, setPopularDestinations] = useState([]);
  const [trendingDestinations, setTrendingDestinations] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const loadDestinations = async (params = {}) => {
    setLoading(true);
    try {
      const hasFilters = Boolean(params.search || params.state || params.region);
      if (hasFilters) {
        const res = await destinationAPI.getAll(params);
        setPopularDestinations(res.data.destinations || []);
      } else {
        const [popRes, trendRes] = await Promise.all([
          destinationAPI.getAll({ popular: 'true' }),
          destinationAPI.getAll({ trending: 'true' }),
        ]);
        setPopularDestinations((popRes.data.destinations || []).slice(0, 6));
        setTrendingDestinations((trendRes.data.destinations || []).slice(0, 4));
      }
    } catch (err) {
      console.error('Failed to load homepage destinations:', err);
      toast.error('Could not load destinations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDestinations();
  }, []);

  const handleHeroSearch = async (e) => {
    e.preventDefault();
    setActiveRegion('All');
    await loadDestinations(searchQuery.trim() ? { search: searchQuery.trim() } : {});
    document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickPick = async (item) => {
    setActiveRegion(item);
    setSearchQuery('');
    if (item === 'All') {
      await loadDestinations();
    } else if (item === 'International') {
      await loadDestinations({ region: 'International' });
    } else {
      await loadDestinations({ state: item });
    }
    document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' });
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
      color: 'bg-emerald-50 text-emerald-700',
    },
    {
      icon: IndianRupee,
      title: 'Smart Budget Clarity',
      desc: 'Track estimated vs. actual expenses across stay, food, and transport without spreadsheets.',
      color: 'bg-orange-50 text-orange-700',
    },
    {
      icon: BookOpen,
      title: 'Built-In Travel Diary',
      desc: 'Capture stories, highlights, moods, and travel memories tied directly to each trip.',
      color: 'bg-amber-50 text-amber-700',
    },
    {
      icon: ShieldCheck,
      title: 'Private & Always Accessible',
      desc: 'Your trips, wishlists, and printable itineraries stay safely synced in MongoDB.',
      color: 'bg-lime-50 text-lime-700',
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
    <div id="home" className="bg-[#fbf8f1] text-stone-800">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-emerald-950">
        <SmartImage
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85"
          alt="Discover the World with TripDiary"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/90 via-emerald-950/75 to-teal-900/45" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-100/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              ✈ TripDiary — Plan Better. Travel Happier. Remember Forever.
            </span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Discover the World, <span className="text-amber-300">One Trip at a Time.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
              Plan your perfect journey, organize your budget and save every unforgettable memory.
            </p>

            {/* Search destination input */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-8 flex flex-col gap-3 rounded-2xl bg-white/95 p-2.5 shadow-elevated backdrop-blur sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-3 px-3">
                <Search className="h-5 w-5 shrink-0 text-emerald-700" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destination (e.g., Ooty, Munnar, Bali, Jaipur, Paris)..."
                  className="w-full bg-transparent py-2 text-sm font-medium text-stone-800 placeholder:text-stone-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
              >
                Search Destination
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#popular"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Start Exploring
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#trending"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Compass className="h-4 w-4 text-amber-300" />
                Trending Places
              </a>
            </div>

            {/* Quick region pills */}
            <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-stone-300">
              <span className="font-semibold text-stone-400">Quick Picks:</span>
              {[
                'All',
                'Tamil Nadu',
                'Kerala',
                'Goa',
                'Rajasthan',
                'Himachal Pradesh',
                'International',
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleQuickPick(item)}
                  className={`rounded-full border px-3 py-1 font-medium transition ${
                    activeRegion === item
                      ? 'border-emerald-300 bg-emerald-600 text-white'
                      : 'border-white/20 bg-white/10 text-white hover:border-emerald-300 hover:bg-emerald-500/30'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section id="popular" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Curated Getaways
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-stone-900">
              {searchQuery.trim()
                ? `Results for "${searchQuery.trim()}"`
                : activeRegion !== 'All'
                ? `${activeRegion} Destinations`
                : 'Popular Destinations'}
            </h2>
            <p className="mt-2 text-stone-600">
              Handpicked escapes across India and the globe with transparent budget estimates.
            </p>
          </div>
          {(activeRegion !== 'All' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => handleQuickPick('All')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-800"
            >
              Reset filter
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 animate-pulse rounded-2xl bg-stone-200" />
            ))}
          </div>
        ) : popularDestinations.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-10 text-center">
            <p className="text-base font-bold text-stone-800">No destinations matched your filter.</p>
            <button
              type="button"
              onClick={() => handleQuickPick('All')}
              className="mt-4 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white"
            >
              Show Popular Destinations
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularDestinations.map((dest) => (
              <DestinationCard
                key={dest._id}
                destination={dest}
                onSelect={setSelectedDestination}
              />
            ))}
          </div>
        )}
      </section>

      {/* TRENDING TRAVEL PLACES */}
      <section id="trending" className="border-y border-stone-200 bg-[#f3eee3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-orange-700">
                <TrendingUp className="h-4 w-4" /> Hot This Season
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-stone-900">Trending Travel Places</h2>
            </div>
            <a
              href="#popular"
              className="text-sm font-bold text-orange-700 hover:text-orange-800"
            >
              Browse popular spots →
            </a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trendingDestinations.map((dest) => (
              <button
                key={dest._id}
                type="button"
                onClick={() => setSelectedDestination(dest)}
                className="group relative h-72 overflow-hidden rounded-2xl text-left shadow-card ring-1 ring-stone-900/5"
              >
                <SmartImage
                  src={dest.imageUrl}
                  alt={dest.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-stone-900/20 to-transparent" />
                <div className="absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-[11px] font-bold text-white shadow">
                  Trending
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg font-bold">{dest.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-stone-200">
                    <MapPin className="h-3.5 w-3.5 text-amber-300" />
                    {dest.state}, {dest.country}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-emerald-200">
                    From ₹{Number(dest.estimatedBudget).toLocaleString('en-IN')} • {dest.recommendedDays} Days
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE TRIPDIARY */}
      <section id="why-choose" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Built For Modern Travelers
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-stone-900">Why Choose TripDiary?</h2>
          <p className="mt-3 text-stone-600">
            Everything you need to plan seamlessly, travel smarter, and hold on to every story.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-stone-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 py-16 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Simple 3-Step Workflow
            </span>
            <h2 className="mt-2 text-3xl font-extrabold">How TripDiary Works</h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm"
              >
                <span className="text-4xl font-extrabold text-amber-300/50">{item.step}</span>
                <h3 className="mt-3 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL PLANNING FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Complete Travel Suite
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-stone-900">
              Travel Planning Features Designed Around Real Journeys
            </h2>
            <p className="mt-3 text-stone-600">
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
                <div key={title} className="flex items-start gap-4 rounded-xl bg-[#f3eee3] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">{title}</h4>
                    <p className="mt-1 text-sm text-stone-600">{text}</p>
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
            <div className="absolute -bottom-5 left-6 right-6 rounded-2xl border border-stone-100 bg-white p-4 shadow-elevated sm:left-8 sm:right-auto sm:w-80">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 shrink-0 text-emerald-600" />
                <div>
                  <p className="text-sm font-bold text-stone-900">Print-Ready Itineraries</p>
                  <p className="text-xs text-stone-500">
                    Save to MongoDB & print cleanly anytime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" className="bg-[#f3eee3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Traveler Stories
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-stone-900">Loved by Explorers</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-card"
              >
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-stone-600">
                  "{item.quote}"
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-stone-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-800 text-xs font-bold text-white">
                    {item.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-900">{item.name}</p>
                    <p className="text-xs text-stone-500">{item.trip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="newsletter" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-700 via-emerald-900 to-teal-950 p-8 text-white shadow-elevated sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <Mail className="mx-auto h-10 w-10 text-amber-300" />
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Get Weekly Destination Inspiration & Budget Guides
            </h2>
            <p className="mt-2 text-emerald-100">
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
                className="w-full rounded-xl bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none sm:w-80"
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

      {/* DESTINATION QUICK VIEW MODAL */}
      {selectedDestination && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDestination(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <SmartImage
                src={selectedDestination.imageUrl}
                alt={selectedDestination.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedDestination(null)}
                className="absolute right-4 top-4 rounded-full bg-emerald-950/75 p-2 text-white hover:bg-emerald-950"
                aria-label="Close destination preview"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-950/90 to-transparent p-6 text-white">
                <span className="rounded-full bg-emerald-700 px-3 py-1 text-xs font-bold">
                  {selectedDestination.category}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">{selectedDestination.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-stone-200">
                  <MapPin className="h-3.5 w-3.5 text-amber-300" />
                  {selectedDestination.state === selectedDestination.country
                    ? selectedDestination.country
                    : `${selectedDestination.state}, ${selectedDestination.country}`}
                </p>
              </div>
            </div>

            <div className="space-y-4 p-6">
              <p className="text-sm leading-relaxed text-stone-600">
                {selectedDestination.description || selectedDestination.shortDescription}
              </p>

              <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#f3eee3] p-4 text-xs">
                <div>
                  <span className="text-stone-500">Est. Budget</span>
                  <p className="mt-1 font-bold text-stone-900">
                    ₹{Number(selectedDestination.estimatedBudget).toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <span className="text-stone-500">Recommended</span>
                  <p className="mt-1 font-bold text-stone-900">
                    {selectedDestination.recommendedDays} Days
                  </p>
                </div>
                <div>
                  <span className="text-stone-500">Best Time</span>
                  <p className="mt-1 flex items-center gap-1 font-bold text-stone-900">
                    <Calendar className="h-3.5 w-3.5 text-orange-600" />
                    {selectedDestination.bestTimeToVisit}
                  </p>
                </div>
              </div>

              {selectedDestination.popularAttractions?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Top Attractions
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedDestination.popularAttractions.map((attr) => (
                      <span
                        key={attr.name}
                        className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800"
                      >
                        {attr.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
