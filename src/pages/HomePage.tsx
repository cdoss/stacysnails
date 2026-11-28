import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SalonImage } from '../components/SalonImage';
import { SALON_CONFIG, SALON_PHOTOS } from '../data/salonConfig';
import type { PageRoute, PriceListData } from '../data/salonConfig';
import { getCategoryStartingPrice } from '../utils/salonLogic';

interface HomePageProps {
  priceList: PriceListData | null;
  isLoadingPrices: boolean;
  onNavigate: (route: PageRoute, categoryParam?: string) => void;
}

export function HomePage({
  priceList,
  isLoadingPrices,
  onNavigate,
}: HomePageProps) {
  const manicureCat = priceList?.categories.find((c) => c.id === 'manicure');
  const pedicureCat = priceList?.categories.find((c) => c.id === 'pedicure');
  const enhancementsCat = priceList?.categories.find(
    (c) => c.id === 'nail-enhancements'
  );
  const totalServiceCount = priceList
    ? priceList.categories.reduce((sum, cat) => sum + cat.services.length, 0)
    : 20;

  const signaturePillars = [
    {
      index: '01',
      title: 'Manicures & Pedicures',
      ctaLabel: 'Explore Manicures & Pedicures',
      categoryId: 'manicure',
      starting: manicureCat ? getCategoryStartingPrice(manicureCat) : 'From $10',
      summary:
        'Classic polish, glossy gel, dip powder, and relaxing spa pedicures performed by experienced, licensed technicians.',
      highlights: [
        'Classic Polish Manicure · $25',
        'Gel Polish Manicure · $35',
        `Spa & Gel Spa Pedicures · ${pedicureCat ? '$60 – $70' : '$60 – $70'}`,
      ],
      photo: SALON_PHOTOS.pedicure,
    },
    {
      index: '02',
      title: 'Nail Enhancements',
      ctaLabel: 'Explore Nail Enhancements',
      categoryId: 'nail-enhancements',
      starting: enhancementsCat
        ? getCategoryStartingPrice(enhancementsCat)
        : 'Price varies',
      summary:
        'Ombré, Builder Gel, lightweight Gel-X, Dip Powder full sets, and classic or gel acrylic full sets and refills.',
      highlights: [
        'Ombré & Gel-X · Full Set or Refill',
        'Builder Gel & Dip Powder Full Set',
        'Acrylic Classic & Gel Polish',
      ],
      photo: SALON_PHOTOS.manicure,
    },
    {
      index: '03',
      title: 'Waxing Services',
      ctaLabel: 'Contact for Waxing',
      categoryId: null as string | null,
      starting: 'Walk-ins welcome',
      summary:
        'Gentle, professional waxing for brows, lips, face, arms, legs, and more in a clean, comfortable setting.',
      highlights: [
        'Facial & brow grooming',
        'Arms, legs & body waxing',
        'Available in-salon Monday – Saturday',
      ],
      photo: SALON_PHOTOS.spaOrchid,
    },
  ];

  return (
    <div>
      {/* Hero Section: Clean 2-Column Split Without Duplicate Location Strips */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="font-display text-[clamp(2.5rem,4.5vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-[#1C191B]">
              Nail care and waxing designed around calm.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E5459]">
              At Stacy&apos;s Nails &amp; Spa, our experienced, licensed technicians pair spotless sanitation with attentive nail care and professional waxing in a welcoming neighborhood studio.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SALON_CONFIG.squareBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#7A3E4D] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#612F3C] whitespace-nowrap"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-md border border-[#E6E1E3] bg-white px-5 py-3 text-sm font-medium text-[#1C191B] transition-colors hover:border-[#7A3E4D] hover:text-[#7A3E4D] whitespace-nowrap"
              >
                <span>View Service Menu</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full overflow-hidden rounded-xl border border-[#E6E1E3] bg-white">
              <div className="aspect-[16/11] w-full lg:h-full lg:min-h-[380px] lg:aspect-auto">
                <SalonImage
                  src={SALON_PHOTOS.manicure.src}
                  alt={SALON_PHOTOS.manicure.alt}
                  fallbackLabel="Manicure Treatment"
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Section 2: Signature Services Preview */}
      <section
        aria-labelledby="signature-services-heading"
        className="border-t border-[#E6E1E3] bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#7A3E4D]">Service Menu</p>
              <h2
                id="signature-services-heading"
                className="mt-2 font-display text-3xl font-semibold text-[#1C191B] sm:text-4xl"
              >
                Tailored nail care and waxing, transparent pricing
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7A3E4D] hover:text-[#612F3C] whitespace-nowrap self-start sm:self-auto"
            >
              <span>Browse all {totalServiceCount} bookable services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {signaturePillars.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E6E1E3] bg-[#FAFAFA] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6E1E3] bg-[#F3F1F2]">
                  <SalonImage
                    src={pillar.photo.src}
                    alt={pillar.photo.alt}
                    fallbackLabel={pillar.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold text-[#1C191B]">
                      {pillar.index}. {pillar.title}
                    </h3>
                    <span className="text-xs font-medium tabular-nums text-[#7A3E4D] whitespace-nowrap">
                      {isLoadingPrices ? 'Loading…' : pillar.starting}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5459]">
                    {pillar.summary}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-[#E6E1E3] pt-4 text-xs text-[#1C191B] tabular-nums">
                    {pillar.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        pillar.categoryId
                          ? onNavigate('services', pillar.categoryId)
                          : onNavigate('contact')
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7A3E4D] hover:underline"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Cleanliness & Walk-Ins Invitation */}
      <section
        aria-labelledby="salon-promise-heading"
        className="border-t border-[#E6E1E3] bg-[#FAFAFA] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#7A3E4D]">
                Our Promise to Every Guest
              </p>
              <h2
                id="salon-promise-heading"
                className="mt-2 font-display text-3xl font-semibold text-[#1C191B] sm:text-4xl"
              >
                Clean, caring hands—whether you book ahead or walk right in
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5E5459]">
                We uphold the highest standards in hygiene and sanitation so every visit feels safe and restorative. Walk-ins are always welcome during business hours, or you can reserve your spot online anytime.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#E6E1E3] bg-white px-5 py-2.5 text-sm font-medium text-[#1C191B] transition-colors hover:border-[#7A3E4D] hover:text-[#7A3E4D] whitespace-nowrap"
                >
                  <span>Read About Our Salon</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#E6E1E3] bg-white">
                <SalonImage
                  src={SALON_PHOTOS.spaOrchid.src}
                  alt={SALON_PHOTOS.spaOrchid.alt}
                  fallbackLabel="Cleanliness & Spa Care"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
