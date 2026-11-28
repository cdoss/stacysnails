import { useMemo, useState } from 'react';
import { ArrowUpRight, RefreshCw, Search, X } from 'lucide-react';
import { SALON_CONFIG } from '../data/salonConfig';
import type { PriceListData } from '../data/salonConfig';
import { filterServiceCategories } from '../utils/salonLogic';

interface ServicesPageProps {
  priceList: PriceListData | null;
  isLoading: boolean;
  errorMessage: string | null;
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
  onRetryLoad: () => void;
}

export function ServicesPage({
  priceList,
  isLoading,
  errorMessage,
  activeCategory,
  onCategoryChange,
  onRetryLoad,
}: ServicesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    if (!priceList) return [];
    return filterServiceCategories(
      priceList.categories,
      activeCategory,
      searchQuery
    );
  }, [priceList, activeCategory, searchQuery]);

  const totalVisibleServices = useMemo(
    () => filteredCategories.reduce((acc, cat) => acc + cat.services.length, 0),
    [filteredCategories]
  );

  return (
    <div className="pb-16">
      {/* Page Header */}
      <section className="border-b border-[#E3DFEC] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#6B4C9A]">
                Current Square Service Menu
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold text-[#1A1822] sm:text-5xl">
                Services &amp; Pricing
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#565263]">
                Browse our current manicure, pedicure, combination, and nail enhancement services. Ready to schedule? Book directly on Square or walk in Monday through Saturday.
              </p>
            </div>

            {/* Accessible Search Control */}
            <div className="w-full lg:w-80">
              <label
                htmlFor="service-search-input"
                className="block text-xs font-medium text-[#565263] mb-1.5"
              >
                Search services
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#565263]"
                  aria-hidden="true"
                />
                <input
                  id="service-search-input"
                  type="text"
                  inputMode="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Try Gel, Spa Pedicure, Gel-X…"
                  className="min-h-[44px] w-full rounded-md border border-[#E3DFEC] bg-[#FAFAFC] pl-10 pr-10 text-sm text-[#1A1822] placeholder:text-[#565263]/70 focus:border-[#6B4C9A] focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear service search"
                    className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-[#565263] hover:text-[#1A1822]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          {priceList && (
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#E3DFEC] pt-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => onCategoryChange('all')}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === 'all'
                    ? 'bg-[#6B4C9A] text-white'
                    : 'bg-[#F2F0F6] text-[#1A1822] hover:bg-[#E3DFEC]'
                }`}
              >
                All Services
              </button>
              {priceList.categories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(category.id)}
                    className={`min-h-[40px] rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#6B4C9A] text-white'
                        : 'bg-[#F2F0F6] text-[#1A1822] hover:bg-[#E3DFEC]'
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Main Dynamic Menu Content */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Loading State */}
        {isLoading && (
          <div aria-busy="true" aria-live="polite" className="space-y-8">
            <p className="text-sm text-[#565263]">
              Loading current service menu…
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[1, 2, 3, 4].map((slot) => (
                <div
                  key={slot}
                  className="h-32 animate-pulse rounded-xl border border-[#E3DFEC] bg-white p-6"
                />
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {!isLoading && errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-[#6B4C9A]/30 bg-white p-8 text-center"
          >
            <h2 className="font-display text-2xl font-semibold text-[#1A1822]">
              Unable to load the price list
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#565263]">
              {errorMessage} You can retry loading the menu or view current availability directly on Square.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onRetryLoad}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#6B4C9A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#543A7D]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Retry Loading Menu</span>
              </button>
              <a
                href={SALON_CONFIG.squareBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#E3DFEC] bg-[#FAFAFC] px-5 py-2.5 text-sm font-medium text-[#1A1822] hover:border-[#6B4C9A]"
              >
                <span>Open Square Menu</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Empty Search State */}
        {!isLoading &&
          !errorMessage &&
          priceList &&
          filteredCategories.length === 0 && (
            <div className="rounded-xl border border-[#E3DFEC] bg-white p-10 text-center">
              <h2 className="font-display text-2xl font-semibold text-[#1A1822]">
                No matching services found
              </h2>
              <p className="mt-2 text-sm text-[#565263]">
                No treatments matched &ldquo;{searchQuery}&rdquo; in the selected category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onCategoryChange('all');
                }}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#E3DFEC] bg-[#FAFAFC] px-5 py-2.5 text-sm font-medium text-[#1A1822] hover:border-[#6B4C9A] hover:text-[#6B4C9A]"
              >
                Reset filters
              </button>
            </div>
          )}

        {/* Loaded Categories & Service Items */}
        {!isLoading &&
          !errorMessage &&
          priceList &&
          filteredCategories.length > 0 && (
            <div className="space-y-12">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#565263]">
                <p>
                  Showing{' '}
                  <span className="font-medium text-[#1A1822] tabular-nums">
                    {totalVisibleServices}
                  </span>{' '}
                  {totalVisibleServices === 1 ? 'service' : 'services'}
                  {activeCategory !== 'all'
                    ? ` in ${filteredCategories[0]?.name}`
                    : ' from our Square booking menu'}
                </p>
                <p>{priceList.priceDisclaimer}</p>
              </div>

              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  aria-labelledby={`category-heading-${category.id}`}
                  className="space-y-5"
                >
                  <div className="flex flex-col gap-1 border-b border-[#E3DFEC] pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h2
                        id={`category-heading-${category.id}`}
                        className="font-display text-3xl font-semibold text-[#1A1822]"
                      >
                        {category.name}
                      </h2>
                      <p className="mt-1 text-sm text-[#565263]">
                        {category.subtitle}
                      </p>
                    </div>
                    {category.note && (
                      <p className="text-xs text-[#565263]">{category.note}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {category.services.map((service) => (
                      <article
                        key={service.id}
                        className="flex flex-col justify-between rounded-xl border border-[#E3DFEC] bg-white p-5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-sans text-base font-semibold text-[#1A1822]">
                              {service.name}
                            </h3>
                            <div className="text-right shrink-0 tabular-nums">
                              <span className="text-base font-semibold text-[#1A1822]">
                                {service.priceDisplay}
                              </span>
                              {service.secondaryPrice && (
                                <p className="text-xs text-[#565263]">
                                  {service.secondaryPrice}
                                </p>
                              )}
                            </div>
                          </div>

                          <p className="mt-2 text-sm leading-relaxed text-[#565263]">
                            {service.description}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E3DFEC]/80 pt-3.5">
                          <div className="flex items-center gap-2 text-xs text-[#565263] tabular-nums">
                            {service.duration && <span>{service.duration}</span>}
                            {service.duration && service.unitNote && (
                              <span aria-hidden="true">·</span>
                            )}
                            {service.unitNote && <span>{service.unitNote}</span>}
                          </div>

                          <a
                            href={SALON_CONFIG.squareBookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Book ${service.name} on Square`}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#E3DFEC] bg-[#FAFAFC] px-3.5 py-1.5 text-xs font-medium text-[#1A1822] transition-colors hover:border-[#6B4C9A] hover:text-[#6B4C9A] whitespace-nowrap shrink-0"
                          >
                            <span>Book on Square</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}

              {/* In-Salon Waxing & Online Booking Callout */}
              <div className="flex flex-col gap-5 rounded-xl border border-[#E3DFEC] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#6B4C9A]">
                    Waxing &amp; Custom Nail Art
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[#1A1822] sm:text-3xl">
                    Professional Waxing Available In-Salon
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#565263]">
                    We also offer gentle brow, lip, face, arm, leg, and body waxing Monday through Saturday from 9:00 AM to 7:00 PM. Walk in anytime or call{' '}
                    <a
                      href={SALON_CONFIG.phoneHref}
                      className="font-medium text-[#6B4C9A] hover:underline tabular-nums"
                    >
                      {SALON_CONFIG.phoneDisplay}
                    </a>{' '}
                    for current waxing pricing.
                  </p>
                </div>

                <a
                  href={SALON_CONFIG.squareBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#6B4C9A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#543A7D] whitespace-nowrap shrink-0"
                >
                  <span>Book Online on Square</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
      </section>
    </div>
  );
}
