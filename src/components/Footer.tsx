import { ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SALON_CONFIG } from '../data/salonConfig';
import type { PageRoute } from '../data/salonConfig';
import { SocialIcons } from './SocialIcons';

interface FooterProps {
  onNavigate: (route: PageRoute, categoryParam?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <footer
      aria-label="Salon location, hours, and booking details"
      className="border-t border-[#E6E1E3] bg-[#F3F1F2] text-[#1C191B]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Central Address, Phone & Directions */}
          <div className="space-y-3">
            <a
              href="#/"
              onClick={(e) => handleNav(e, 'home')}
              className="font-display text-2xl font-semibold text-[#1C191B] hover:text-[#7A3E4D]"
            >
              {SALON_CONFIG.name}
            </a>
            <address className="not-italic text-sm text-[#1C191B] space-y-1.5 pt-1">
              <p>{SALON_CONFIG.fullAddress}</p>
              <p>
                <a
                  href={SALON_CONFIG.phoneHref}
                  className="font-medium text-[#7A3E4D] hover:underline tabular-nums"
                >
                  {SALON_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={SALON_CONFIG.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#5E5459] hover:text-[#7A3E4D]"
                >
                  <span>Directions on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </address>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h2 className="font-sans text-sm font-semibold text-[#1C191B]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5E5459]">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.hash}
                    onClick={(e) => handleNav(e, item.route)}
                    className="transition-colors hover:text-[#7A3E4D]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Central Salon Hours */}
          <div>
            <h2 className="font-sans text-sm font-semibold text-[#1C191B]">
              Salon Hours
            </h2>
            <dl className="mt-4 space-y-2 text-sm text-[#5E5459]">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="whitespace-nowrap">Mon – Sat</dt>
                <dd className="tabular-nums text-[#1C191B] whitespace-nowrap">
                  9:00 AM – 7:00 PM
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="whitespace-nowrap">Sunday</dt>
                <dd className="font-medium text-[#5E5459] whitespace-nowrap">
                  Closed
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-[#5E5459]">
              Walk-ins welcome during all open hours.
            </p>
          </div>

          {/* Column 4: Central Online Booking & Social Icons */}
          <div>
            <h2 className="font-sans text-sm font-semibold text-[#1C191B]">
              Online Booking &amp; Social
            </h2>
            <div className="mt-4">
              <a
                href={SALON_CONFIG.squareBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-[#7A3E4D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#612F3C] whitespace-nowrap"
              >
                <span>Book Online via Square</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-5">
              <SocialIcons size="sm" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E6E1E3] pt-6 text-xs text-[#5E5459] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SALON_CONFIG.name}. All rights reserved.
          </p>
          <p>{SALON_CONFIG.domain}</p>
        </div>
      </div>
    </footer>
  );
}
