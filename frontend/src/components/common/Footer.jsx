import { Facebook, Instagram, Mail, MapPin, Phone, Plane, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 no-print">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 text-white">
                <Plane className="h-5 w-5 -rotate-12" />
              </div>
              <span className="text-xl font-extrabold text-white">
                Trip<span className="text-sky-400">Diary</span>
              </span>
            </a>
            <p className="mt-3 text-sm font-semibold text-orange-400">
              "Plan Better. Travel Happier. Remember Forever."
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Your all-in-one travel companion to discover inspiring destinations, build day-wise
              itineraries, manage budgets, and preserve lifelong travel memories.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { Icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
                { Icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
                { Icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-300 transition hover:bg-sky-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Home Sections</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#popular" className="transition hover:text-sky-400">
                  Popular Destinations
                </a>
              </li>
              <li>
                <a href="#trending" className="transition hover:text-sky-400">
                  Trending Travel Places
                </a>
              </li>
              <li>
                <a href="#why-choose" className="transition hover:text-sky-400">
                  Why Choose TripDiary
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition hover:text-sky-400">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#features" className="transition hover:text-sky-400">
                  Planning Features
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Regions */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Top Regions</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#popular" className="transition hover:text-sky-400">
                  Tamil Nadu Hill & Temple Trails
                </a>
              </li>
              <li>
                <a href="#popular" className="transition hover:text-sky-400">
                  Kerala Backwaters & Tea Estates
                </a>
              </li>
              <li>
                <a href="#popular" className="transition hover:text-sky-400">
                  Royal Rajasthan Forts
                </a>
              </li>
              <li>
                <a href="#popular" className="transition hover:text-sky-400">
                  Himachal Himalayas
                </a>
              </li>
              <li>
                <a href="#popular" className="transition hover:text-sky-400">
                  International Getaways
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Connect</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="#reviews" className="transition hover:text-sky-400">
                  Traveler Stories
                </a>
              </li>
              <li>
                <a href="#newsletter" className="transition hover:text-sky-400">
                  Newsletter Signup
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>42 Marina Skyline Tower, Chennai & Bengaluru, India</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                <span>hello@tripdiary.com</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                <span>+91 44 2815 9090</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} TripDiary. Your Journey, Your Memories, Your Story.</p>
          <div className="flex gap-5">
            <a href="#how-it-works" className="hover:text-white">
              How It Works
            </a>
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#newsletter" className="hover:text-white">
              Subscribe
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
