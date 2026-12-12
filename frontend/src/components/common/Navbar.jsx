import { useState } from 'react';
import { Menu, Plane, X } from 'lucide-react';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Popular', href: '#popular' },
    { label: 'Trending', href: '#trending' },
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Reviews', href: '#reviews' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 glass-nav no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-900 text-white shadow-md transition-transform group-hover:scale-105">
            <Plane className="h-5 w-5 -rotate-12" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Trip<span className="text-sky-600">Diary</span>
            </span>
            <p className="hidden text-[10px] font-medium tracking-wide text-slate-500 sm:block">
              Plan Better. Travel Happier.
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-sky-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#newsletter"
            className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:shadow-md hover:brightness-105"
          >
            Get Travel Guides
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-sky-600"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#newsletter"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl bg-sky-600 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get Travel Guides
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
