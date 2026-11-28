import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { SalonImage } from '../components/SalonImage';
import {
  ARCHIVE_SCREENSHOTS,
  EVOLUTION_COMPARISONS,
  SALON_CONFIG,
  SALON_PHOTOS,
  V2_PALETTE_SWATCHES,
} from '../data/salonConfig';
import type { ArchiveScreenshot, PageRoute } from '../data/salonConfig';
import {
  COMPARISON_PAIR_OPTIONS,
  filterArchiveScreenshots,
  getComparisonPairMeta,
} from '../utils/salonLogic';
import type {
  ArchiveVersionFilter,
  ComparisonPairId,
  ComparisonVersion,
} from '../utils/salonLogic';

interface BeforeAfterPageProps {
  onNavigate: (route: PageRoute) => void;
}

function V3MiniaturePreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#FAFAFC]">
      <div
        className={`flex items-center justify-between border-b border-[#E3DFEC] bg-white ${
          compact ? 'px-3 py-2 text-[10px]' : 'px-5 py-3 text-xs'
        }`}
      >
        <span
          className={`font-display font-semibold text-[#1A1822] whitespace-nowrap ${
            compact ? 'text-xs' : 'text-lg'
          }`}
        >
          Stacy&apos;s Nails &amp; Spa
        </span>
        {!compact && (
          <span className="hidden sm:flex items-center gap-4 text-[#565263]">
            <span className="font-medium text-[#6B4C9A]">Home</span>
            <span>Services</span>
            <span>About</span>
            <span>Contact</span>
          </span>
        )}
        <span
          className={`rounded bg-[#6B4C9A] font-medium text-white whitespace-nowrap ${
            compact ? 'px-2 py-0.5 text-[9px]' : 'px-3 py-1 text-xs'
          }`}
        >
          Book Now
        </span>
      </div>
      <div
        className={`grid flex-1 grid-cols-12 items-center ${
          compact ? 'gap-2.5 p-3' : 'gap-6 p-6 sm:p-8'
        }`}
      >
        <div className={`col-span-6 ${compact ? 'space-y-1.5' : 'space-y-3'}`}>
          {!compact && (
            <p className="text-xs font-medium text-[#6B4C9A]">
              v3 · Editorial React + Tailwind UI
            </p>
          )}
          <p
            className={`font-display font-semibold leading-tight text-[#1A1822] ${
              compact ? 'text-base' : 'text-2xl sm:text-3xl'
            }`}
          >
            Nail care and waxing designed around calm.
          </p>
          <p
            className={`leading-snug text-[#565263] ${
              compact ? 'text-[10px]' : 'text-xs sm:text-sm'
            }`}
          >
            Current Square pricing, direct booking, and WCAG AA accessibility.
          </p>
          {compact && (
            <div className="flex gap-1.5 pt-0.5">
              <span className="rounded bg-[#6B4C9A] px-2 py-0.5 text-[9px] font-medium text-white whitespace-nowrap">
                Book Now
              </span>
              <span className="rounded border border-[#E3DFEC] bg-white px-2 py-0.5 text-[9px] text-[#1A1822] whitespace-nowrap">
                Services
              </span>
            </div>
          )}
        </div>
        <div
          className={`col-span-6 h-full overflow-hidden rounded-md border border-[#E3DFEC] ${
            compact ? '' : 'max-h-64'
          }`}
        >
          <SalonImage
            src={SALON_PHOTOS.manicure.src}
            alt="v3 redesigned hero layout featuring Stacy's salon manicure photography"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function renderSliderLayer(
  version: ComparisonVersion,
  v1HeroSrc: string,
  v2HomeSrc: string
) {
  if (version === 'v1') {
    return (
      <SalonImage
        src={v1HeroSrc}
        alt="v1 original GoDaddy single-page Stacy's Nails & Spa website"
        fallbackLabel="v1 Original GoDaddy Site"
        className="h-full w-full object-contain bg-white"
      />
    );
  }
  if (version === 'v2') {
    return (
      <SalonImage
        src={v2HomeSrc}
        alt="v2 first React build of Stacy's Nails & Spa with silver, indigo, and orchid theme"
        fallbackLabel="v2 First React Build"
        className="h-full w-full object-cover object-top bg-[#C4BBB8]"
      />
    );
  }
  return <V3MiniaturePreview />;
}

export function BeforeAfterPage({ onNavigate }: BeforeAfterPageProps) {
  const [comparisonMode, setComparisonMode] = useState<'three-column' | 'slider'>(
    'three-column'
  );
  const [sliderPair, setSliderPair] = useState<ComparisonPairId>('v2-v3');
  const [sliderPosition, setSliderPosition] = useState(50);
  const [archiveFilter, setArchiveFilter] = useState<ArchiveVersionFilter>('all');
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);

  const v1HeroShot = useMemo(
    () =>
      ARCHIVE_SCREENSHOTS.find((s) => s.id === 'v1-hero') ??
      ARCHIVE_SCREENSHOTS[0],
    []
  );
  const v2HomeShot = useMemo(
    () =>
      ARCHIVE_SCREENSHOTS.find((s) => s.id === 'v2-home') ??
      ARCHIVE_SCREENSHOTS[0],
    []
  );

  const v1Count = useMemo(
    () => filterArchiveScreenshots(ARCHIVE_SCREENSHOTS, 'v1').length,
    []
  );
  const v2Count = useMemo(
    () => filterArchiveScreenshots(ARCHIVE_SCREENSHOTS, 'v2').length,
    []
  );

  const filteredScreenshots = useMemo(
    () => filterArchiveScreenshots(ARCHIVE_SCREENSHOTS, archiveFilter),
    [archiveFilter]
  );

  const activeLightboxList = useMemo(() => {
    if (!activeLightboxId) return filteredScreenshots;
    const inFiltered = filteredScreenshots.some((s) => s.id === activeLightboxId);
    return inFiltered ? filteredScreenshots : ARCHIVE_SCREENSHOTS;
  }, [activeLightboxId, filteredScreenshots]);

  const activeLightboxIndex = useMemo(() => {
    if (!activeLightboxId) return -1;
    return activeLightboxList.findIndex((s) => s.id === activeLightboxId);
  }, [activeLightboxId, activeLightboxList]);

  const activeScreenshot: ArchiveScreenshot | null =
    activeLightboxIndex >= 0
      ? activeLightboxList[activeLightboxIndex] ?? null
      : null;

  const pairMeta = useMemo(() => getComparisonPairMeta(sliderPair), [sliderPair]);

  useEffect(() => {
    if (!activeScreenshot || activeLightboxIndex < 0) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLightboxId(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeLightboxIndex + 1) % activeLightboxList.length;
        setActiveLightboxId(activeLightboxList[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activeLightboxIndex - 1 + activeLightboxList.length) %
          activeLightboxList.length;
        setActiveLightboxId(activeLightboxList[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeScreenshot, activeLightboxIndex, activeLightboxList]);

  const navigateLightbox = (delta: number) => {
    if (activeLightboxIndex < 0 || activeLightboxList.length === 0) return;
    const targetIdx =
      (activeLightboxIndex + delta + activeLightboxList.length) %
      activeLightboxList.length;
    setActiveLightboxId(activeLightboxList[targetIdx].id);
  };

  return (
    <div className="pb-16">
      {/* Page Header */}
      <section className="border-b border-[#E3DFEC] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#6B4C9A]">
                Admin Redesign Archive · Unlisted Page
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold text-[#1A1822] sm:text-5xl">
                Website Evolution: v1 → v2 → v3
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#565263]">
                Internal three-generation archive for {SALON_CONFIG.domain},
                tracing the original GoDaddy single-page site (v1), the first
                React build captured in full color from GitHub Pages (v2), and
                the redesigned editorial site (v3).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <a
                href={SALON_CONFIG.legacyPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E3DFEC] bg-[#FAFAFC] px-4 py-2.5 text-sm font-medium text-[#1A1822] transition-colors hover:border-[#6B4C9A] hover:text-[#6B4C9A] whitespace-nowrap shrink-0"
              >
                <span>Open v1 PDF</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SALON_CONFIG.v2ColorPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#6B4C9A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#543A7D] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>v2 Full-Color PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 pt-12 sm:px-6 lg:px-8">
        {/* Section 1: Three-Generation Visual Comparison */}
        <section aria-labelledby="visual-comparison-heading">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="visual-comparison-heading"
                className="font-display text-3xl font-semibold text-[#1A1822]"
              >
                Three-Version Visual Comparison
              </h2>
              <p className="mt-1 text-sm text-[#565263]">
                Compare all three generations side by side or inspect any two
                eras with the interactive curtain slider.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Comparison display mode"
              className="inline-flex self-start rounded-lg bg-[#F2F0F6] p-1 sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={comparisonMode === 'three-column'}
                onClick={() => setComparisonMode('three-column')}
                className={`min-h-[40px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  comparisonMode === 'three-column'
                    ? 'bg-white text-[#1A1822] shadow-sm'
                    : 'text-[#565263] hover:text-[#1A1822]'
                }`}
              >
                3-Column Evolution
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={comparisonMode === 'slider'}
                onClick={() => setComparisonMode('slider')}
                className={`min-h-[40px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  comparisonMode === 'slider'
                    ? 'bg-white text-[#1A1822] shadow-sm'
                    : 'text-[#565263] hover:text-[#1A1822]'
                }`}
              >
                Pairwise Slider
              </button>
            </div>
          </div>

          {comparisonMode === 'three-column' ? (
            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
              {/* v1 Card */}
              <article className="flex flex-col overflow-hidden rounded-xl border border-[#E3DFEC] bg-white">
                <div className="flex items-center justify-between gap-2 border-b border-[#E3DFEC] bg-[#F2F0F6] px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1A1822]">
                      v1 · Original GoDaddy Site
                    </p>
                    <p className="text-xs text-[#565263]">
                      Single 11-page scroll · No top nav
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveLightboxId(v1HeroShot.id)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#6B4C9A] hover:underline whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zoom</span>
                  </button>
                </div>
                <div className="flex flex-1 flex-col bg-[#FAFAFC] p-5">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E3DFEC] bg-white">
                    <SalonImage
                      src={v1HeroShot.imageSrc}
                      alt="v1 original GoDaddy Stacy's Nails & Spa hero screenshot showing stacked text without navigation"
                      fallbackLabel="v1 Original GoDaddy Site"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#565263]">
                    <li>
                      • No navigation bar—clients scrolled 11 screens to locate
                      hours or contact details.
                    </li>
                    <li>
                      • Plain low-contrast gray booking link with discontinued
                      lash services still listed.
                    </li>
                    <li>
                      • Static GoDaddy Airo layout without search, category
                      tabs, or GitHub control.
                    </li>
                  </ul>
                </div>
              </article>

              {/* v2 Card */}
              <article className="flex flex-col overflow-hidden rounded-xl border border-[#E3DFEC] bg-white">
                <div className="flex items-center justify-between gap-2 border-b border-[#E3DFEC] bg-[#F2F0F6] px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1A1822]">
                      v2 · First React Build
                    </p>
                    <p className="text-xs text-[#565263]">
                      4 React pages · Custom orchid/indigo CSS
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveLightboxId(v2HomeShot.id)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#6B4C9A] hover:underline whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zoom</span>
                  </button>
                </div>
                <div className="flex flex-1 flex-col bg-[#FAFAFC] p-5">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E3DFEC] bg-[#C4BBB8]">
                    <SalonImage
                      src={v2HomeShot.imageSrc}
                      alt="v2 live React homepage captured in full color showing silver-taupe background, dark indigo header, and orchid accent cards"
                      fallbackLabel="v2 Live Homepage Capture"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  {/* Factual v2 Browser Color Scheme Swatch Row */}
                  <div className="mt-3.5 flex items-center justify-between gap-2 border-b border-[#E3DFEC] pb-3 text-[11px] text-[#565263]">
                    <span>v2 palette</span>
                    <div
                      className="flex items-center gap-1.5"
                      aria-label="v2 CSS color palette: Silver, Space Cadet, Ultra Violet, Orchid, Lavender Pink"
                    >
                      {V2_PALETTE_SWATCHES.map((swatch) => (
                        <span
                          key={swatch.hex}
                          title={`${swatch.name} (${swatch.hex})`}
                          className="inline-block h-3.5 w-3.5 rounded-xs border border-[#1A1822]/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#565263]">
                    <li>
                      • Introduced multi-page React routing (Home, About,
                      Services, Contact) and a Square button.
                    </li>
                    <li>
                      • Services page stayed stuck on &ldquo;Loading
                      services...&rdquo; after the external API went offline.
                    </li>
                    <li>
                      • Contact page showed Sunday open while footer showed
                      Sunday closed, with low-contrast orchid phone text.
                    </li>
                  </ul>
                </div>
              </article>

              {/* v3 Card */}
              <article className="flex flex-col overflow-hidden rounded-xl border border-[#6B4C9A]/35 bg-white">
                <div className="flex items-center justify-between gap-2 border-b border-[#E3DFEC] bg-[#F4F0FA] px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#6B4C9A]">
                      v3 · Redesigned Editorial UI
                    </p>
                    <p className="text-xs text-[#565263]">
                      MIT Tailwind · Live JSON · WCAG AA
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#6B4C9A] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Live Menu</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-1 flex-col bg-[#FAFAFC] p-5">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E3DFEC] bg-[#FAFAFC]">
                    <V3MiniaturePreview compact />
                  </div>
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#565263]">
                    <li>
                      • Calm luxury editorial system with WCAG AA contrast,
                      responsive drawer, and persistent Book Now CTA.
                    </li>
                    <li>
                      • Resilient GitHub-hosted JSON service catalog synced to
                      live Square nail services plus in-salon waxing.
                    </li>
                    <li>
                      • Centralized footer location/hours (Sunday closed) and
                      updated icon-based Facebook, Instagram, Yelp &amp; Google
                      links.
                    </li>
                  </ul>
                </div>
              </article>
            </div>
          ) : (
            /* Pairwise Interactive Curtain Slider */
            <div className="mt-8 rounded-xl border border-[#E3DFEC] bg-white p-5 sm:p-6">
              <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div
                  role="tablist"
                  aria-label="Select two website versions to compare"
                  className="inline-flex self-start rounded-lg bg-[#F2F0F6] p-1"
                >
                  {COMPARISON_PAIR_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={sliderPair === option.id}
                      onClick={() => setSliderPair(option.id)}
                      className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        sliderPair === option.id
                          ? 'bg-white text-[#1A1822] shadow-sm'
                          : 'text-[#565263] hover:text-[#1A1822]'
                      }`}
                    >
                      {option.shortLabel}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs font-medium">
                  <span className="text-[#565263]">
                    Left · {pairMeta.leftLabel}
                  </span>
                  <span aria-hidden="true" className="text-[#E3DFEC]">
                    /
                  </span>
                  <span className="text-[#6B4C9A]">
                    Right · {pairMeta.rightLabel}
                  </span>
                </div>
              </div>

              <div className="relative mx-auto mt-4 aspect-[16/10] max-w-4xl overflow-hidden rounded-lg border border-[#E3DFEC] bg-[#FAFAFC]">
                {/* Right / Underlay Layer */}
                <div className="absolute inset-0">
                  {renderSliderLayer(
                    pairMeta.rightVersion,
                    v1HeroShot.imageSrc,
                    v2HomeShot.imageSrc
                  )}
                </div>

                {/* Left / Clipped Overlay Layer */}
                <div
                  className="absolute inset-0 overflow-hidden bg-white"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  {renderSliderLayer(
                    pairMeta.leftVersion,
                    v1HeroShot.imageSrc,
                    v2HomeShot.imageSrc
                  )}
                </div>

                {/* Divider Line & Handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#6B4C9A]"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#6B4C9A] bg-white text-[#6B4C9A] shadow-sm">
                    <ChevronLeft className="h-3.5 w-3.5 -mr-1" />
                    <ChevronRight className="h-3.5 w-3.5 -ml-1" />
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-5 max-w-4xl">
                <label
                  htmlFor="before-after-range"
                  className="flex items-center justify-between gap-2 text-xs font-medium text-[#565263] tabular-nums"
                >
                  <span>
                    {pairMeta.leftVersion.toUpperCase()} ({sliderPosition}%)
                  </span>
                  <span className="hidden sm:inline">
                    Drag or use arrow keys to compare
                  </span>
                  <span>
                    {pairMeta.rightVersion.toUpperCase()} ({100 - sliderPosition}
                    %)
                  </span>
                </label>
                <input
                  id="before-after-range"
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer accent-[#6B4C9A]"
                />
                <p className="mt-3 text-xs leading-relaxed text-[#565263]">
                  {pairMeta.summary}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Section 2: Filterable v1 & v2 Screenshot Archive */}
        <section
          aria-labelledby="archive-heading"
          className="border-t border-[#E3DFEC] pt-12"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#6B4C9A]">
                Historical Screenshot Archive
              </p>
              <h2
                id="archive-heading"
                className="mt-1 font-display text-3xl font-semibold text-[#1A1822]"
              >
                Captured pages from v1 &amp; v2
              </h2>
              <p className="mt-2 text-sm text-[#565263]">
                Includes full-color desktop captures of all four v2 pages from{' '}
                {SALON_CONFIG.domain} alongside key pages from your original v1
                archive. Select any capture to inspect it full-size.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter archived screenshots by website version"
              className="inline-flex self-start rounded-lg bg-[#F2F0F6] p-1 sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={archiveFilter === 'all'}
                onClick={() => setArchiveFilter('all')}
                className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  archiveFilter === 'all'
                    ? 'bg-white text-[#1A1822] shadow-sm'
                    : 'text-[#565263] hover:text-[#1A1822]'
                }`}
              >
                All ({ARCHIVE_SCREENSHOTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={archiveFilter === 'v2'}
                onClick={() => setArchiveFilter('v2')}
                className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  archiveFilter === 'v2'
                    ? 'bg-white text-[#1A1822] shadow-sm'
                    : 'text-[#565263] hover:text-[#1A1822]'
                }`}
              >
                v2 Captures ({v2Count})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={archiveFilter === 'v1'}
                onClick={() => setArchiveFilter('v1')}
                className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  archiveFilter === 'v1'
                    ? 'bg-white text-[#1A1822] shadow-sm'
                    : 'text-[#565263] hover:text-[#1A1822]'
                }`}
              >
                v1 Archive ({v1Count})
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredScreenshots.map((shot) => (
              <article
                key={shot.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E3DFEC] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setActiveLightboxId(shot.id)}
                  aria-label={`Inspect ${shot.title} full size`}
                  className="group relative aspect-[4/3] w-full overflow-hidden border-b border-[#E3DFEC] bg-[#F2F0F6] text-left"
                >
                  <SalonImage
                    src={shot.imageSrc}
                    alt={`${shot.title} — ${shot.eraLabel}`}
                    fallbackLabel={shot.title}
                    className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-[#1A1822]/80 px-2.5 py-1 text-[11px] font-medium text-white">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>{shot.pageLabel}</span>
                  </span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-[#6B4C9A]">
                    {shot.eraLabel} · {shot.pageLabel}
                  </p>
                  <h3 className="mt-1 font-sans text-base font-semibold text-[#1A1822]">
                    {shot.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#565263]">
                    {shot.caption}
                  </p>
                  <p className="mt-4 border-t border-[#E3DFEC] pt-3 text-xs font-medium text-[#6B4C9A]">
                    Next step: {shot.highlightNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: Structured 3-Version Comparison Matrix */}
        <section
          aria-labelledby="matrix-heading"
          className="border-t border-[#E3DFEC] pt-12"
        >
          <div className="max-w-2xl">
            <h2
              id="matrix-heading"
              className="font-display text-3xl font-semibold text-[#1A1822]"
            >
              How Each Version Progressed
            </h2>
            <p className="mt-2 text-sm text-[#565263]">
              A side-by-side record of navigation, styling, dynamic data
              resilience, booking accuracy, and open-source hosting across v1,
              v2, and v3.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#E3DFEC] bg-white">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E3DFEC] bg-[#F2F0F6] text-xs font-semibold text-[#1A1822]">
                  <th scope="col" className="w-[19%] px-5 py-4">
                    Area
                  </th>
                  <th scope="col" className="w-[27%] px-5 py-4">
                    v1 · Original GoDaddy Site
                  </th>
                  <th scope="col" className="w-[27%] px-5 py-4">
                    v2 · First React Build
                  </th>
                  <th scope="col" className="w-[27%] px-5 py-4 text-[#6B4C9A]">
                    v3 · Redesigned Editorial UI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DFEC]">
                {EVOLUTION_COMPARISONS.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <th
                      scope="row"
                      className="px-5 py-4 font-semibold text-[#1A1822]"
                    >
                      {row.dimension}
                    </th>
                    <td className="px-5 py-4 leading-relaxed text-[#565263]">
                      {row.v1}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-[#565263]">
                      {row.v2}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-[#1A1822]">
                      {row.v3}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Accessible Lightbox Modal for v1 & v2 Screenshots */}
      {activeScreenshot && activeLightboxIndex >= 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1822]/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveLightboxId(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#E3DFEC] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E3DFEC] px-5 py-4">
              <div>
                <h3
                  id="lightbox-title"
                  className="font-sans text-base font-semibold text-[#1A1822]"
                >
                  {activeScreenshot.title}
                </h3>
                <p className="text-xs text-[#565263] tabular-nums">
                  {activeScreenshot.eraLabel} · {activeScreenshot.pageLabel} (
                  {activeLightboxIndex + 1} of {activeLightboxList.length})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightboxId(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E3DFEC] text-[#1A1822] hover:bg-[#F2F0F6]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#F2F0F6] p-4 sm:p-6">
              <div className="mx-auto max-w-3xl overflow-hidden rounded-lg border border-[#E3DFEC] bg-white">
                <SalonImage
                  src={activeScreenshot.imageSrc}
                  alt={activeScreenshot.title}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#E3DFEC] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-[#565263]">
                {activeScreenshot.highlightNote}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Previous archived screenshot"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-[#E3DFEC] px-3 py-1.5 text-xs font-medium text-[#1A1822] hover:bg-[#F2F0F6] whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Next archived screenshot"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-[#E3DFEC] px-3 py-1.5 text-xs font-medium text-[#1A1822] hover:bg-[#F2F0F6] whitespace-nowrap"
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
