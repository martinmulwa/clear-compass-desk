import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { label: 'Services', to: '/services' },
  { label: 'Credentials', to: '/credentials' },
  { label: 'Outcomes', to: '/outcomes' },
  { label: 'Publications', to: '/publications' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#DFDBD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#0A2342] font-serif font-semibold text-lg tracking-tight whitespace-nowrap shrink-0"
          aria-label="Clear Compass Desk Home"
        >
          <BrandMark className="w-8 h-8" tone="gold-on-light" />
          <span>Clear Compass Desk</span>
        </Link>

        {/* Zone 2: 5 single-line nav links (inline at lg: 1024px+ so tablet never clips) */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0A2342] border-[#0A2342]'
                    : 'text-[#4E5D6C] border-transparent hover:text-[#0D1B2A] hover:border-[#D2A74E]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA (desktop) + Drawer Toggle (mobile & tablet) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center gap-2 bg-[#0A2342] text-[#FAF8F3] hover:bg-[#06172C] text-sm font-medium px-4 py-2.5 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4 text-[#D2A74E]" strokeWidth={1.75} aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 border border-[#DFDBD0] rounded-md bg-white text-[#0D1B2A] hover:bg-[#F2EFE7] transition-colors"
          >
            {drawerOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Slide-down mobile & tablet drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#DFDBD0] bg-[#FAF8F3] shadow-sm"
        >
          <nav
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
            aria-label="Mobile and tablet navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `min-h-[44px] flex items-center justify-between px-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0A2342] text-[#FAF8F3]'
                      : 'text-[#0D1B2A] hover:bg-[#F2EFE7]'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-[#DFDBD0]">
              <Link
                to="/contact"
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 bg-[#0A2342] text-[#FAF8F3] hover:bg-[#06172C] text-sm font-medium px-4 py-2.5 rounded-md transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#D2A74E]" strokeWidth={1.75} aria-hidden="true" />
                <span>Book Consultation</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
