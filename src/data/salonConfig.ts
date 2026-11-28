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

export type ArchiveVersion = 'v1' | 'v2';

export interface ArchiveScreenshot {
  id: string;
  version: ArchiveVersion;
  eraLabel: string;
  pageLabel: string;
  title: string;
  caption: string;
  imageSrc: string;
  highlightNote: string;
}

export interface EvolutionComparisonRow {
  dimension: string;
  v1: string;
  v2: string;
  v3: string;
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
  v2ColorPdfUrl: '/assets/legacy/v2_stacys_website_color.pdf',
  gaMeasurementId: 'G-01BBHJV5H8',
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

export const V2_PALETTE_SWATCHES = [
  { name: 'Silver', hex: '#C4BBB8' },
  { name: 'Space Cadet', hex: '#39375B' },
  { name: 'Ultra Violet', hex: '#745C97' },
  { name: 'Orchid', hex: '#DC6ACF' },
  { name: 'Lavender Pink', hex: '#F5B0CB' },
] as const;

export const ARCHIVE_SCREENSHOTS: ArchiveScreenshot[] = [
  {
    id: 'v2-home',
    version: 'v2',
    eraLabel: 'v2 · First React Build',
    pageLabel: 'Home Page',
    title: 'v2 Homepage & Highlight Cards',
    caption:
      'Introduced React multi-page routing, a dark indigo header bar, three centered highlight cards, Square/Services/Contact buttons, and an embedded map footer on a silver-taupe background.',
    imageSrc: '/assets/legacy/v2-home.png',
    highlightNote:
      'v3 replaces the taupe/orchid palette with a calm editorial layout, real salon photography in the hero, and clear single-primary-CTA hierarchy.',
  },
  {
    id: 'v2-services',
    version: 'v2',
    eraLabel: 'v2 · First React Build',
    pageLabel: 'Services Page',
    title: 'v2 Services Page (Offline API State)',
    caption:
      'Attempted to fetch prices from an external backend API (chandydoss.com/nail-salon/api/services) that went offline, leaving visitors stuck on "Loading services..." with no fallback.',
    imageSrc: '/assets/legacy/v2-services.png',
    highlightNote:
      'v3 loads all 20 current Square nail services reliably from versioned GitHub Pages JSON with search, category tabs, and optional API reconnection.',
  },
  {
    id: 'v2-about',
    version: 'v2',
    eraLabel: 'v2 · First React Build',
    pageLabel: 'About Us Page',
    title: 'v2 About Us & Salon Photography',
    caption:
      'Separated salon story blocks ("Treat Yourself", "Cleanliness", "Walk-Ins Welcome") onto a white panel with wide rounded image cards and centered prose.',
    imageSrc: '/assets/legacy/v2-about.png',
    highlightNote:
      'v3 refines reading measure, typography pairing, and image framing while keeping a direct path to Square booking.',
  },
  {
    id: 'v2-contact',
    version: 'v2',
    eraLabel: 'v2 · First React Build',
    pageLabel: 'Contact Page',
    title: 'v2 Contact, Hours & Social Icons',
    caption:
      'Added social icons and hours, but showed conflicting Sunday hours ("Sun: 10:00 am – 5:00 pm" in body vs. "Sun: Closed" in footer), an outdated Instagram link, and low-contrast orchid phone text.',
    imageSrc: '/assets/legacy/v2-contact.png',
    highlightNote:
      'v3 unifies hours everywhere (Mon–Sat 9 AM–7 PM, Sun Closed), centralizes salon details in the footer, and updates Instagram & Facebook links.',
  },
  {
    id: 'v1-hero',
    version: 'v1',
    eraLabel: 'v1 · Original GoDaddy Site',
    pageLabel: 'Page 1 / 11',
    title: 'v1 Top Hero & About Intro',
    caption:
      'Single-column GoDaddy Airo landing section with no top navigation bar and an unstyled plain-text booking link.',
    imageSrc: '/assets/legacy/old-page-01.png',
    highlightNote:
      'v2 added a top navigation bar and dedicated pages; v3 added editorial typography, accessible contrast, and a persistent Book Now header action.',
  },
  {
    id: 'v1-about',
    version: 'v1',
    eraLabel: 'v1 · Original GoDaddy Site',
    pageLabel: 'Page 2 / 11',
    title: 'v1 Cleanliness & Walk-Ins Section',
    caption:
      'Centered paragraphs stacked vertically below full-bleed photos inside one continuous 11-screen scroll.',
    imageSrc: '/assets/legacy/old-page-02.png',
    highlightNote:
      'Separated onto a dedicated About page in v2 and upgraded to balanced two-column editorial storytelling in v3.',
  },
  {
    id: 'v1-manicures',
    version: 'v1',
    eraLabel: 'v1 · Original GoDaddy Site',
    pageLabel: 'Page 3 / 11',
    title: 'v1 Services & Manicures List',
    caption:
      'Long vertical list of outdated services (including discontinued lashes) spanning 8 printed pages with no category tabs or search.',
    imageSrc: '/assets/legacy/old-page-03.png',
    highlightNote:
      'v2 tried loading services from a custom backend that went offline; v3 restores a fast, searchable Square-synced nail catalog.',
  },
  {
    id: 'v1-combos',
    version: 'v1',
    eraLabel: 'v1 · Original GoDaddy Site',
    pageLabel: 'Page 5 / 11',
    title: 'v1 Combinations & Enhancements',
    caption:
      'Dense vertical menu blocks without clear category filtering, duration notes, or direct Square booking actions.',
    imageSrc: '/assets/legacy/old-page-05.png',
    highlightNote:
      'Organized into 4 clean Square categories in v3 with instant search, pricing notes, and direct booking links.',
  },
  {
    id: 'v1-contact',
    version: 'v1',
    eraLabel: 'v1 · Original GoDaddy Site',
    pageLabel: 'Page 11 / 11',
    title: 'v1 Contact & GoDaddy Footer',
    caption:
      'Address, phone number, expandable hours, and GoDaddy Airo branding buried at the very bottom of an 11-page scroll.',
    imageSrc: '/assets/legacy/old-page-11.png',
    highlightNote:
      'v2 moved location into a site-wide footer; v3 centralized hours, directions, phone, and Square booking cleanly with zero duplicate blocks.',
  },
];

export const EVOLUTION_COMPARISONS: EvolutionComparisonRow[] = [
  {
    dimension: 'Navigation & Site Structure',
    v1: 'Single 11-page vertical scroll with no header menu; visitors had to scroll past every service to find hours or contact info.',
    v2: 'First React SPA with a 4-page top bar (Home, About, Services, Contact) and persistent footer, but no mobile menu drawer or header Book Now button.',
    v3: 'Refined 4-page React SPA with a responsive mobile drawer, persistent Square Book Now header CTA, skip-to-content link, and clean hash routing.',
  },
  {
    dimension: 'Visual Design & Color System',
    v1: 'Default GoDaddy Airo single-column template with low-contrast gray links and limited visual hierarchy.',
    v2: 'Hand-written custom CSS using silver-taupe (#C4BBB8), dark indigo (#39375B), ultra-violet (#745C97), and bright orchid (#DC6ACF) with system fonts.',
    v3: 'Calm editorial salon system (MIT-licensed Tailwind CSS) pairing crisp off-white surfaces, deep lavender-purple accents (#6B4C9A), Cormorant Garamond, and Plus Jakarta Sans.',
  },
  {
    dimension: 'Service Menu & Data Resilience',
    v1: 'Static multi-page list containing discontinued lash services and outdated pricing with no search or category filters.',
    v2: 'Fetched from an external custom API (chandydoss.com/nail-salon/api) that went offline, leaving the Services page stuck on "Loading services...".',
    v3: 'Loads 20 live Square nail services (plus in-salon waxing note) from reliable GitHub Pages JSON with search, category tabs, and optional API override.',
  },
  {
    dimension: 'Online Booking, Hours & Socials',
    v1: 'Plain gray "Book An Appointment" text link buried below the hero title; no social icon bar.',
    v2: 'Added Square booking button on Home and social icons on Contact, but had conflicting Sunday hours (Open on Contact vs. Closed in Footer) and old Instagram link.',
    v3: 'Direct Square booking across header, hero, services, and footer; consistent Mon–Sat hours (Sun Closed); updated Facebook & Instagram icon links.',
  },
  {
    dimension: 'Accessibility & Hosting Cost',
    v1: 'Hosted on GoDaddy Airo website builder with missing landmarks and low contrast.',
    v2: 'Free GitHub Pages React build, but low-contrast orchid text on taupe, print-to-PDF color loss, and inconsistent heading hierarchy.',
    v3: 'Free GitHub Pages React + MIT Tailwind build with WCAG AA contrast (4.5:1+), semantic landmarks, keyboard navigation, and 44px+ touch targets.',
  },
];

export const NAV_ITEMS: Array<{ route: PageRoute; label: string; hash: string }> = [
  { route: 'home', label: 'Home', hash: '#/' },
  { route: 'services', label: 'Services', hash: '#/services' },
  { route: 'about', label: 'About', hash: '#/about' },
  { route: 'contact', label: 'Contact', hash: '#/contact' },
];
