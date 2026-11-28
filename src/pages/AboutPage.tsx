import { ArrowUpRight } from 'lucide-react';
import { SalonImage } from '../components/SalonImage';
import { SALON_CONFIG, SALON_PHOTOS } from '../data/salonConfig';
import type { PageRoute } from '../data/salonConfig';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const stories = [
    {
      number: '01',
      title: 'Treat Yourself',
      body: "At Stacy's Nails & Spa, your satisfaction is our top priority. Our experienced, licensed technicians are here to help you relax, refresh, and feel your best with the finest nail care and waxing services in town.",
      detail: 'Proudly serving downtown Lynn and the North Shore community.',
      photo: SALON_PHOTOS.manicure,
    },
    {
      number: '02',
      title: 'Our Commitment to Cleanliness',
      body: "We uphold the highest standards in hygiene and sanitation to ensure a safe, comfortable experience for every client. You can feel confident knowing you're in clean, caring hands.",
      detail:
        'Single-use liners, sterilized stainless-steel implements, and freshly sanitized stations between every guest.',
      photo: SALON_PHOTOS.spaOrchid,
    },
    {
      number: '03',
      title: 'Walk-Ins Always Welcome',
      body: "We know life doesn't always run on schedule. That's why we gladly welcome walk-ins during all business hours with no appointment necessary.",
      detail:
        'Stop by anytime during open hours, or schedule ahead online via Square.',
      photo: SALON_PHOTOS.pedicure,
    },
  ];

  return (
    <div className="pb-16">
      <section className="border-b border-[#E6E1E3] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#7A3E4D]">Our Salon</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#1C191B] sm:text-5xl">
            About {SALON_CONFIG.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5E5459]">
            A welcoming neighborhood nail and waxing studio on Union Street dedicated to attentive care, spotless hygiene, and lasting results.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-4 pt-12 sm:px-6 lg:px-8">
        {stories.map((story, idx) => {
          const reverseOnDesktop = idx % 2 === 1;
          return (
            <article
              key={story.number}
              className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`flex flex-col justify-center lg:col-span-6 ${
                  reverseOnDesktop ? 'lg:order-2' : ''
                }`}
              >
                <p className="text-sm font-medium text-[#7A3E4D] tabular-nums">
                  {story.number}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#1C191B] sm:text-4xl">
                  {story.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#1C191B]">
                  {story.body}
                </p>
                <p className="mt-4 border-t border-[#E6E1E3] pt-4 text-sm leading-relaxed text-[#5E5459]">
                  {story.detail}
                </p>
              </div>

              <div
                className={`lg:col-span-6 ${
                  reverseOnDesktop ? 'lg:order-1' : ''
                }`}
              >
                <div className="aspect-[16/10] h-full overflow-hidden rounded-xl border border-[#E6E1E3] bg-white">
                  <SalonImage
                    src={story.photo.src}
                    alt={story.photo.alt}
                    fallbackLabel={story.title}
                    className="h-full w-full object-cover"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              </div>
            </article>
          );
        })}

        {/* Quiet CTA Banner */}
        <div className="flex flex-col gap-6 rounded-xl border border-[#E6E1E3] bg-white p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1C191B] sm:text-3xl">
              Ready for your next manicure, pedicure, or waxing visit?
            </h2>
            <p className="mt-1.5 text-sm text-[#5E5459]">
              Explore our current Square service menu or reserve your appointment online.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={SALON_CONFIG.squareBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#7A3E4D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#612F3C] whitespace-nowrap"
            >
              <span>Book an Appointment</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#E6E1E3] bg-[#FAFAFA] px-5 py-2.5 text-sm font-medium text-[#1C191B] hover:border-[#7A3E4D] hover:text-[#7A3E4D] whitespace-nowrap"
            >
              View Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
