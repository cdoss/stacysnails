import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SALON_CONFIG } from '../data/salonConfig';
import type { PageRoute } from '../data/salonConfig';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, categoryParam?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E1E3] bg-[#FAFAFA]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#7A3E4D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-2xl font-semibold tracking-tight text-[#1C191B] transition-colors hover:text-[#7A3E4D] whitespace-nowrap shrink-0"
        >
          {SALON_CONFIG.name}
        </a>

        {/* Zone 2: Clean single-line customer navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.hash}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#7A3E4D]'
                    : 'text-[#5E5459] hover:text-[#1C191B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#7A3E4D]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Direct Square Online Booking CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SALON_CONFIG.squareBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-[#7A3E4D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#612F3C] whitespace-nowrap shrink-0"
          >
            <span>Book Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E6E1E3] text-[#1C191B] transition-colors hover:bg-[#F3F1F2] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E6E1E3] bg-[#FAFAFA] px-4 pb-5 pt-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#E6E1E3]">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <li key={item.route}>
                  <a
                    href={item.hash}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className={`flex min-h-[48px] items-center justify-between text-base font-medium transition-colors ${
                      isActive
                        ? 'text-[#7A3E4D]'
                        : 'text-[#1C191B] hover:text-[#7A3E4D]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-normal text-[#7A3E4D]">
                        Current page
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={SALON_CONFIG.squareBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#7A3E4D]"
              >
                <span>Book Appointment Online</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E5459]">
            <a
              href={SALON_CONFIG.phoneHref}
              className="underline hover:text-[#1C191B]"
            >
              {SALON_CONFIG.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <span>Mon–Sat 9:00 AM – 7:00 PM · Closed Sun</span>
          </div>
        </nav>
      )}
    </header>
  );
}
