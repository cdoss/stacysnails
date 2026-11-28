import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { SalonImage } from '../components/SalonImage';
import {
  EVOLUTION_COMPARISONS,
  LEGACY_SCREENSHOTS,
  SALON_CONFIG,
  SALON_PHOTOS,
} from '../data/salonConfig';
import type { LegacyScreenshot, PageRoute } from '../data/salonConfig';

interface BeforeAfterPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function BeforeAfterPage({ onNavigate }: BeforeAfterPageProps) {
  const [comparisonMode, setComparisonMode] = useState<'side-by-side' | 'slider'>(
    'side-by-side'
  );
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(
    null
  );

  const activeScreenshot: LegacyScreenshot | null =
    activeLightboxIndex !== null
      ? LEGACY_SCREENSHOTS[activeLightboxIndex] ?? null
      : null;

  useEffect(() => {
    if (activeLightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % LEGACY_SCREENSHOTS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + LEGACY_SCREENSHOTS.length) % LEGACY_SCREENSHOTS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeLightboxIndex]);

  return (
    <div className="pb-16">
      {/* Page Header */}
      <section className="border-b border-[#E6E1E3] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#7A3E4D]">
                Admin Redesign Archive · Unlisted Page
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold text-[#1C191B] sm:text-5xl">
                Before &amp; After
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#5E5459]">
                Internal reference comparing the original 2018 GoDaddy single-page site against the redesigned React application for {SALON_CONFIG.domain}. This page is not linked in the customer navigation or footer.
              </p>
            </div>

            <a
              href={SALON_CONFIG.legacyPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-[#E6E1E3] bg-[#FAFAFA] px-4 py-2.5 text-sm font-medium text-[#1C191B] transition-colors hover:border-[#7A3E4D] hover:text-[#7A3E4D] whitespace-nowrap lg:self-auto"
            >
              <span>Open Original 11-Page PDF</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 pt-12 sm:px-6 lg:px-8">
        {/* Section 1: Interactive Visual Comparison */}
        <section aria-labelledby="visual-comparison-heading">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="visual-comparison-heading"
                className="font-display text-3xl font-semibold text-[#1C191B]"
              >
                Original 2018 Site vs. Redesigned Multi-Page UI
              </h2>
              <p className="mt-1 text-sm text-[#5E5459]">
                Toggle between a side-by-side layout and an interactive curtain slider.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Comparison display mode"
              className="inline-flex rounded-lg bg-[#F3F1F2] p-1 self-start sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={comparisonMode === 'side-by-side'}
                onClick={() => setComparisonMode('side-by-side')}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  comparisonMode === 'side-by-side'
                    ? 'bg-white text-[#1C191B] shadow-sm'
                    : 'text-[#5E5459] hover:text-[#1C191B]'
                }`}
              >
                Side-by-Side
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={comparisonMode === 'slider'}
                onClick={() => setComparisonMode('slider')}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  comparisonMode === 'slider'
                    ? 'bg-white text-[#1C191B] shadow-sm'
                    : 'text-[#5E5459] hover:text-[#1C191B]'
                }`}
              >
                Interactive Slider
              </button>
            </div>
          </div>

          {comparisonMode === 'side-by-side' ? (
            <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
              {/* BEFORE Card */}
              <article className="flex flex-col overflow-hidden rounded-xl border border-[#E6E1E3] bg-white">
                <div className="flex items-center justify-between border-b border-[#E6E1E3] bg-[#F3F1F2] px-5 py-3.5">
                  <div>
                    <p className="text-xs font-semibold text-[#5E5459]">
                      Before · Original Website (2018)
                    </p>
                    <p className="text-xs text-[#5E5459]">
                      Single vertical scroll · No header navigation
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveLightboxIndex(0)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#7A3E4D] hover:underline"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zoom</span>
                  </button>
                </div>
                <div className="flex-1 bg-[#FAFAFA] p-5">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E6E1E3] bg-white">
                    <SalonImage
                      src={LEGACY_SCREENSHOTS[0].imageSrc}
                      alt="Original 2018 Stacy's Nails & Spa hero screenshot showing stacked text without navigation"
                      fallbackLabel="Original 2018 Screenshot"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[#5E5459]">
                    <li>• No menu bar—visitors had to scroll 11 screens to reach hours or location.</li>
                    <li>• Low-contrast gray &ldquo;Book An Appointment&rdquo; text link with no Square or Google visibility.</li>
                    <li>• Price list depended on a separate backend service that later went offline.</li>
                  </ul>
                </div>
              </article>

              {/* AFTER Card */}
              <article className="flex flex-col overflow-hidden rounded-xl border border-[#7A3E4D]/35 bg-white">
                <div className="flex items-center justify-between border-b border-[#E6E1E3] bg-[#F6EFF1] px-5 py-3.5">
                  <div>
                    <p className="text-xs font-semibold text-[#7A3E4D]">
                      After · Redesigned React Multi-Page Site
                    </p>
                    <p className="text-xs text-[#5E5459]">
                      6 dedicated pages · WCAG AA · Dynamic JSON menu
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#7A3E4D] hover:underline"
                  >
                    <span>Try Live Menu</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex-1 bg-[#FAFAFA] p-5">
                  {/* Live Miniature Architectural Preview of the New UI */}
                  <div className="flex aspect-[4/3] flex-col overflow-hidden rounded-lg border border-[#E6E1E3] bg-[#FAFAFA]">
                    <div className="flex items-center justify-between border-b border-[#E6E1E3] bg-white px-4 py-2.5 text-[11px]">
                      <span className="font-display text-sm font-semibold text-[#1C191B]">
                        Stacy&apos;s Nails &amp; Spa
                      </span>
                      <span className="hidden sm:flex items-center gap-3 text-[#5E5459]">
                        <span className="font-medium text-[#7A3E4D]">Home</span>
                        <span>Services</span>
                        <span>About</span>
                        <span>Contact</span>
                      </span>
                      <span className="rounded bg-[#7A3E4D] px-2.5 py-1 text-[10px] font-medium text-white">
                        Book Now
                      </span>
                    </div>
                    <div className="grid flex-1 grid-cols-12 items-center gap-3 p-4">
                      <div className="col-span-6 space-y-2">
                        <p className="font-display text-xl font-semibold leading-tight text-[#1C191B]">
                          Nail care and waxing designed around calm.
                        </p>
                        <p className="text-[11px] leading-snug text-[#5E5459]">
                          Menu-based navigation, current Square pricing, and direct Square booking.
                        </p>
                        <div className="pt-1 flex gap-2">
                          <span className="rounded bg-[#7A3E4D] px-2.5 py-1 text-[10px] font-medium text-white">
                            Book Appointment
                          </span>
                          <span className="rounded border border-[#E6E1E3] bg-white px-2.5 py-1 text-[10px] text-[#1C191B]">
                            Services
                          </span>
                        </div>
                      </div>
                      <div className="col-span-6 h-full overflow-hidden rounded-md border border-[#E6E1E3]">
                        <SalonImage
                          src={SALON_PHOTOS.manicure.src}
                          alt="Redesigned hero layout featuring Stacy's salon manicure photography"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[#5E5459]">
                    <li>• Persistent header &amp; footer with clear 6-page menu navigation and mobile drawer.</li>
                    <li>• Dynamic JSON price list with search, category tabs, and visit estimator.</li>
                    <li>• Direct booking through Square Appointments, Reserve with Google, or on-site form.</li>
                  </ul>
                </div>
              </article>
            </div>
          ) : (
            /* Interactive Curtain Comparison Slider */
            <div className="mt-8 rounded-xl border border-[#E6E1E3] bg-white p-5 sm:p-6">
              <div className="mx-auto mb-3 flex max-w-4xl items-center justify-between text-xs font-medium">
                <span className="text-[#5E5459]">
                  Left · Before (Original 2018 Site)
                </span>
                <span className="text-[#7A3E4D]">
                  Right · After (Redesigned Multi-Page UI)
                </span>
              </div>

              <div className="relative mx-auto aspect-[16/10] max-w-4xl overflow-hidden rounded-lg border border-[#E6E1E3] bg-[#FAFAFA]">
                {/* Right / Underlay Layer: After UI */}
                <div className="absolute inset-0 flex flex-col bg-[#FAFAFA]">
                  <div className="flex items-center justify-between border-b border-[#E6E1E3] bg-white px-5 py-3 text-xs">
                    <span className="font-display text-lg font-semibold text-[#1C191B]">
                      Stacy&apos;s Nails &amp; Spa
                    </span>
                    <span className="hidden sm:flex items-center gap-4 text-[#5E5459]">
                      <span className="text-[#7A3E4D] font-medium">Home</span>
                      <span>Services</span>
                      <span>About</span>
                      <span>Contact</span>
                    </span>
                    <span className="rounded bg-[#7A3E4D] px-3 py-1 text-xs font-medium text-white">
                      Book Now
                    </span>
                  </div>
                  <div className="grid flex-1 grid-cols-12 items-center gap-6 p-6 sm:p-8">
                    <div className="col-span-6 space-y-3">
                      <p className="text-xs font-medium text-[#7A3E4D]">
                        After · Multi-Page React Redesign
                      </p>
                      <p className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-[#1C191B]">
                        Nail care and waxing designed around calm.
                      </p>
                      <p className="text-xs sm:text-sm text-[#5E5459]">
                        Current Square service menu, direct Square booking, and WCAG AA accessibility.
                      </p>
                    </div>
                    <div className="col-span-6 h-full max-h-64 overflow-hidden rounded-lg border border-[#E6E1E3]">
                      <SalonImage
                        src={SALON_PHOTOS.manicure.src}
                        alt="Redesigned After layout preview"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Left / Clipped Overlay Layer: Original 2018 Screenshot */}
                <div
                  className="absolute inset-0 overflow-hidden bg-white"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <SalonImage
                    src={LEGACY_SCREENSHOTS[0].imageSrc}
                    alt="Original 2018 Stacy's Nails & Spa landing page screenshot"
                    className="h-full w-full object-contain bg-white"
                  />
                </div>

                {/* Divider Line & Handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#7A3E4D]"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#7A3E4D] bg-white text-[#7A3E4D] shadow-sm">
                    <ChevronLeft className="h-3.5 w-3.5 -mr-1" />
                    <ChevronRight className="h-3.5 w-3.5 -ml-1" />
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-5 max-w-4xl">
                <label
                  htmlFor="before-after-range"
                  className="flex items-center justify-between text-xs font-medium text-[#5E5459] tabular-nums"
                >
                  <span>Original 2018 Site ({sliderPosition}%)</span>
                  <span>Drag or use arrow keys to compare</span>
                  <span>Redesigned UI ({100 - sliderPosition}%)</span>
                </label>
                <input
                  id="before-after-range"
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="mt-2 w-full accent-[#7A3E4D] cursor-pointer"
                />
              </div>
            </div>
          )}
        </section>

        {/* Section 2: Original Website Screenshot Archive */}
        <section aria-labelledby="archive-heading" className="border-t border-[#E6E1E3] pt-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7A3E4D]">
              Original Website Archive
            </p>
            <h2
              id="archive-heading"
              className="mt-1 font-display text-3xl font-semibold text-[#1C191B]"
            >
              Screenshots from the original 2018 single-page site
            </h2>
            <p className="mt-2 text-sm text-[#5E5459]">
              Captured directly from your archived Stacy&apos;s Nails &amp; Spa website PDF. Select any screenshot to inspect it full-size.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEGACY_SCREENSHOTS.map((shot, idx) => (
              <article
                key={shot.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E6E1E3] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setActiveLightboxIndex(idx)}
                  aria-label={`Inspect ${shot.title} full size`}
                  className="group relative aspect-[4/3] w-full overflow-hidden border-b border-[#E6E1E3] bg-[#F3F1F2] text-left"
                >
                  <SalonImage
                    src={shot.imageSrc}
                    alt={`${shot.title} — page ${shot.pageNumber} of original Stacy's Nails & Spa website`}
                    fallbackLabel={shot.title}
                    className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-[#1C191B]/80 px-2.5 py-1 text-[11px] font-medium text-white">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Page {shot.pageNumber} / 11</span>
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-sans text-base font-semibold text-[#1C191B]">
                    {shot.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E5459]">
                    {shot.caption}
                  </p>
                  <p className="mt-4 border-t border-[#E6E1E3] pt-3 text-xs font-medium text-[#7A3E4D]">
                    Evolution: {shot.highlightNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: Structured 6-Dimension Comparison Matrix */}
        <section aria-labelledby="matrix-heading" className="border-t border-[#E6E1E3] pt-12">
          <div className="max-w-2xl">
            <h2
              id="matrix-heading"
              className="font-display text-3xl font-semibold text-[#1C191B]"
            >
              What Improved Across Every Dimension
            </h2>
            <p className="mt-2 text-sm text-[#5E5459]">
              A clear breakdown of navigation, dynamic data resilience, booking integration, accessibility, and zero-fee open-source licensing.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#E6E1E3] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6E1E3] bg-[#F3F1F2] text-xs font-semibold text-[#1C191B]">
                  <th scope="col" className="px-5 py-4 w-1/4">
                    Area
                  </th>
                  <th scope="col" className="px-5 py-4 w-[37.5%]">
                    Before (2018 Single-Page Site)
                  </th>
                  <th scope="col" className="px-5 py-4 w-[37.5%] text-[#7A3E4D]">
                    After (Redesigned React Site)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1E3]">
                {EVOLUTION_COMPARISONS.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <th
                      scope="row"
                      className="px-5 py-4 font-semibold text-[#1C191B]"
                    >
                      {row.dimension}
                    </th>
                    <td className="px-5 py-4 leading-relaxed text-[#5E5459]">
                      {row.before}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-[#1C191B]">
                      {row.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Accessible Lightbox Modal for Original Screenshots */}
      {activeScreenshot && activeLightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C191B]/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveLightboxIndex(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#E6E1E3] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E6E1E3] px-5 py-4">
              <div>
                <h3
                  id="lightbox-title"
                  className="font-sans text-base font-semibold text-[#1C191B]"
                >
                  {activeScreenshot.title}
                </h3>
                <p className="text-xs text-[#5E5459]">
                  Original PDF Page {activeScreenshot.pageNumber} of 11
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightboxIndex(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E6E1E3] text-[#1C191B] hover:bg-[#F3F1F2]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#F3F1F2] p-4 sm:p-6">
              <div className="mx-auto max-w-2xl overflow-hidden rounded-lg border border-[#E6E1E3] bg-white">
                <SalonImage
                  src={activeScreenshot.imageSrc}
                  alt={activeScreenshot.title}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#E6E1E3] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-[#5E5459]">
                {activeScreenshot.highlightNote}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveLightboxIndex(
                      (activeLightboxIndex - 1 + LEGACY_SCREENSHOTS.length) %
                        LEGACY_SCREENSHOTS.length
                    )
                  }
                  aria-label="Previous original screenshot"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-[#E6E1E3] px-3 py-1.5 text-xs font-medium text-[#1C191B] hover:bg-[#F3F1F2]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveLightboxIndex(
                      (activeLightboxIndex + 1) % LEGACY_SCREENSHOTS.length
                    )
                  }
                  aria-label="Next original screenshot"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-[#E6E1E3] px-3 py-1.5 text-xs font-medium text-[#1C191B] hover:bg-[#F3F1F2]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
