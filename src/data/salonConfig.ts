export type PageRoute =
  | 'home'
  | 'services'
  | 'about'
  | 'contact'
  | 'admin-before-after';

export interface ServiceItem {
  id: string;
  name: string;
  priceDisplay: string;
  secondaryPrice?: string;
  unitNote?: string;
  duration?: string;
  description: string;
  featured?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  subtitle: string;
  note?: string;
  services: ServiceItem[];
}

export interface PriceListData {
  salonName: string;
  lastUpdated: string;
  priceDisclaimer: string;
  categories: ServiceCategory[];
}

export interface SalonHoursEntry {
  day: string;
  dayIndex: number;
  hours: string;
  isClosed?: boolean;
}

export interface LegacyScreenshot {
  id: string;
  pageNumber: number;
  title: string;
  caption: string;
  imageSrc: string;
  highlightNote: string;
}

const env =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ??
  {};

export const SALON_CONFIG = {
  name: "Stacy's Nails & Spa",
  domain: 'www.stacysnails.com',
  phoneDisplay: '(781) 592-5192',
  phoneHref: 'tel:+17815925192',
  streetAddress: '26 Union St',
  cityStateZip: 'Lynn, MA 01902',
  fullAddress: '26 Union St, Lynn, MA 01902, US',
  priceListApiUrl: env.VITE_PRICE_LIST_API_URL || '',
  squareBookingUrl:
    env.VITE_SQUARE_BOOKING_URL ||
    'https://book.squareup.com/appointments/sq04w0tynx19e7/location/L7W1K487XW4KW',
  googleBookingUrl:
    env.VITE_GOOGLE_BOOKING_URL || 'https://share.google/MFHxo2JqkobqRPHzL',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=26+Union+St+Lynn+MA+01902',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61580865424422',
  instagramUrl: 'https://www.instagram.com/stacysnails781/',
  yelpUrl:
    'https://www.yelp.com/biz/stacys-nails-and-spa-lynn?osq=stacy%27s+nails',
  legacyPdfUrl: '/assets/aistudio/old_stacys_website_3a771892.pdf',
} as const;

export const SALON_HOURS: SalonHoursEntry[] = [
  { day: 'Monday', dayIndex: 1, hours: '9:00 AM – 7:00 PM' },
  { day: 'Tuesday', dayIndex: 2, hours: '9:00 AM – 7:00 PM' },
  { day: 'Wednesday', dayIndex: 3, hours: '9:00 AM – 7:00 PM' },
  { day: 'Thursday', dayIndex: 4, hours: '9:00 AM – 7:00 PM' },
  { day: 'Friday', dayIndex: 5, hours: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', dayIndex: 6, hours: '9:00 AM – 7:00 PM' },
  { day: 'Sunday', dayIndex: 0, hours: 'Closed', isClosed: true },
];

export const SALON_PHOTOS = {
  manicure: {
    src: '/assets/salon/photo-1.jpg',
    alt: 'Licensed nail technician gently shaping natural nails beside a folded towel and fresh lily blossom',
  },
  spaOrchid: {
    src: '/assets/salon/photo-2.jpg',
    alt: 'Purple orchid blossom resting beside mineral spa bath salts on a warm wood table',
  },
  pedicure: {
    src: '/assets/salon/photo-3.jpg',
    alt: 'Fresh classic French manicure and pedicure displayed on a woven bamboo mat with a pink peony',
  },
} as const;

export const LEGACY_SCREENSHOTS: LegacyScreenshot[] = [
  {
    id: 'legacy-hero',
    pageNumber: 1,
    title: 'Original Top Hero & About Intro',
    caption:
      'Single-column GoDaddy Airo landing section with no top navigation bar and an unstyled text link for booking.',
    imageSrc: '/assets/legacy/old-page-01.png',
    highlightNote:
      'Replaced with a persistent accessible top navigation bar, clear hero hierarchy, and direct Square booking CTA.',
  },
  {
    id: 'legacy-about',
    pageNumber: 2,
    title: 'Original Cleanliness & Walk-Ins Section',
    caption:
      'Centered paragraphs stacked vertically below large full-bleed images with no interactive path to services or booking.',
    imageSrc: '/assets/legacy/old-page-02.png',
    highlightNote:
      'Moved onto a dedicated About page with balanced 2-column typography and direct Square booking actions.',
  },
  {
    id: 'legacy-manicures',
    pageNumber: 3,
    title: 'Original Services & Manicures List',
    caption:
      'Long vertical list of outdated services across 8 printed pages without category tabs or search.',
    imageSrc: '/assets/legacy/old-page-03.png',
    highlightNote:
      'Replaced by a dynamically fetched JSON menu synced to the current Square nail catalog with search and category tabs.',
  },
  {
    id: 'legacy-combos',
    pageNumber: 5,
    title: 'Original Combinations & Enhancements',
    caption:
      'Static text blocks previously tied to an external backend service that broke when the host went offline.',
    imageSrc: '/assets/legacy/old-page-05.png',
    highlightNote:
      'Decoupled data adapter loads cleanly from GitHub Pages JSON today and reconnects to an API via one env variable.',
  },
  {
    id: 'legacy-contact',
    pageNumber: 11,
    title: 'Original Contact & 2018 Footer',
    caption:
      'Address, phone number, hours toggle, and GoDaddy Airo branding buried at the very bottom of an 11-page scroll.',
    imageSrc: '/assets/legacy/old-page-11.png',
    highlightNote:
      'Elevated into a persistent site-wide footer and a dedicated Contact & Hours page showing Mon–Sat hours and Sunday closed.',
  },
];

export const EVOLUTION_COMPARISONS = [
  {
    dimension: 'Site Architecture & Navigation',
    before:
      'Single 11-page vertical scroll with no navigation bar, forcing clients to scroll past dozens of items to find hours or booking.',
    after:
      'Multi-page React navigation (Home, Services, About, Contact) with a persistent header, mobile drawer, and structured footer.',
  },
  {
    dimension: 'Current Service Menu',
    before:
      'Included discontinued lash services, outdated prices, and depended on an external backend that went offline.',
    after:
      'Loads dynamically from a versioned JSON menu synced to your current Square Appointments catalog (nails + in-salon waxing), with drop-in API reconnection.',
  },
  {
    dimension: 'Online Booking',
    before:
      'Plain gray "Book An Appointment" text link buried under the hero title.',
    after:
      'Prominent Book Now links in the header, hero, services menu, and footer pointing directly to your live Square Appointments calendar.',
  },
  {
    dimension: 'Accessibility & Usability',
    before:
      'Low-contrast gray text, missing semantic landmarks, no skip-to-content link, and unlabelled icon controls.',
    after:
      'WCAG AA color contrast (4.5:1+), skip navigation link, semantic HTML landmarks, keyboard-operable tabs, and 44px+ mobile touch targets.',
  },
  {
    dimension: 'Hosting & Software Cost',
    before:
      'GoDaddy Airo website builder footer with limited control over React architecture.',
    after:
      '100% open-source React.js + MIT-licensed Tailwind CSS (zero license fees for commercial use) ready for free GitHub Pages hosting.',
  },
] as const;

export const NAV_ITEMS: Array<{ route: PageRoute; label: string; hash: string }> = [
  { route: 'home', label: 'Home', hash: '#/' },
  { route: 'services', label: 'Services', hash: '#/services' },
  { route: 'about', label: 'About', hash: '#/about' },
  { route: 'contact', label: 'Contact', hash: '#/contact' },
];
