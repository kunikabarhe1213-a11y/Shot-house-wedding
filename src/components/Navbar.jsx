import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CONTACT_INFO } from '../utils/constants';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Wedding Packages', to: '/packages' },
  { label: 'Services', to: '/services' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isBookingPage = pathname === '/book';

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="h-20 w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-gutter">
        <div className="flex items-center gap-space-sm">
          <Link
            to="/"
            className="flex items-center gap-3 transition-opacity duration-300 hover:opacity-85"
            aria-label="SHOTHOUSE Home"
          >
            <img
              src={CONTACT_INFO.logoSrc}
              alt="SHOTHOUSE Logo"
              className="h-14 w-auto object-contain"
            />
            <span className="hidden sm:inline-block font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
              {CONTACT_INFO.shortBrand}
            </span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-gutter" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-label-caps text-label-caps uppercase transition-colors duration-300 pb-1 ${
                  isActive
                    ? 'text-secondary border-b border-secondary font-semibold'
                    : 'text-on-surface-variant hover:text-secondary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-space-md">
          <Link
            to="/book"
            className={`hidden md:inline-flex items-center justify-center px-6 py-3 font-label-caps text-label-caps uppercase tracking-widest transition-colors duration-300 ${
              isBookingPage
                ? 'bg-secondary text-on-secondary'
                : 'bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary'
            }`}
          >
            Book Your Date
          </Link>

          <Link
            to="/about#founders"
            aria-label="Meet the Founders"
            title="Meet the Founders"
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-secondary transition-colors duration-300"
          >
            <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Toggle Navigation Menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden flex items-center justify-center text-on-surface hover:text-secondary transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface/98 backdrop-blur-md border-t border-outline-variant/30 shadow-lg">
          <nav
            className="max-w-[1440px] mx-auto px-margin-mobile py-6 flex flex-col gap-4"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-label-caps text-label-caps uppercase py-2 border-b border-outline-variant/20 transition-colors ${
                    isActive ? 'text-secondary font-semibold' : 'text-on-surface hover:text-secondary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/book"
              className="mt-2 inline-flex items-center justify-center px-6 py-3.5 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary transition-colors"
            >
              Book Your Date
            </Link>

            <div className="pt-3 flex flex-col gap-2 text-xs text-on-surface-variant">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-base">call</span>
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <div className="flex flex-wrap items-center gap-4">
                {CONTACT_INFO.instagramAccounts.map((insta) => (
                  <a
                    key={insta.id}
                    href={insta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-secondary transition-colors"
                  >
                    <span>
                      {insta.label}: {insta.handle}
                    </span>
                    <span className="material-symbols-outlined text-sm">arrow_outward</span>
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
