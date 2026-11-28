import type { PageRoute, ServiceCategory, ServiceItem } from '../data/salonConfig';

export interface ParsedPrice {
  amount: number | null;
  isStartingAt: boolean;
  isVariable: boolean;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function parsePriceDisplay(priceDisplay: string): ParsedPrice {
  const trimmed = priceDisplay.trim();
  if (!trimmed || /varies/i.test(trimmed)) {
    return { amount: null, isStartingAt: false, isVariable: true };
  }
  const match = trimmed.match(/\$(\d+(?:\.\d{1,2})?)(\+)?/);
  if (!match) {
    return { amount: null, isStartingAt: false, isVariable: true };
  }
  return {
    amount: Number(match[1]),
    isStartingAt: Boolean(match[2]),
    isVariable: false,
  };
}

export function filterServiceCategories(
  categories: ServiceCategory[],
  activeCategoryId: string,
  searchQuery: string
): ServiceCategory[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return categories
    .filter((cat) => activeCategoryId === 'all' || cat.id === activeCategoryId)
    .map((cat) => {
      if (!normalizedQuery) return cat;
      const categoryMatches = cat.name.toLowerCase().includes(normalizedQuery);
      const filteredServices = categoryMatches
        ? cat.services
        : cat.services.filter(
            (item: ServiceItem) =>
              item.name.toLowerCase().includes(normalizedQuery) ||
              item.description.toLowerCase().includes(normalizedQuery) ||
              item.priceDisplay.toLowerCase().includes(normalizedQuery)
          );
      return { ...cat, services: filteredServices };
    })
    .filter((cat) => cat.services.length > 0);
}

export function getCategoryStartingPrice(category: ServiceCategory): string {
  let lowest = Number.POSITIVE_INFINITY;
  for (const item of category.services) {
    const parsed = parsePriceDisplay(item.priceDisplay);
    if (parsed.amount !== null && parsed.amount < lowest) {
      lowest = parsed.amount;
    }
  }
  return Number.isFinite(lowest) ? `From $${lowest}` : 'Price varies';
}

export function parseRouteFromHash(hash: string): {
  route: PageRoute;
  categoryParam?: string;
} {
  const cleaned = hash.replace(/^#/, '').trim();
  const [pathPart, queryPart] = cleaned.split('?');
  const normalizedPath = (pathPart || '/').replace(/\/+$/, '') || '/';

  let categoryParam: string | undefined;
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const cat = params.get('category');
    if (cat) categoryParam = cat;
  }

  switch (normalizedPath) {
    case '/services':
      return { route: 'services', categoryParam };
    case '/about':
      return { route: 'about' };
    case '/contact':
      return { route: 'contact' };
    case '/admin/before-after':
      return { route: 'admin-before-after' };
    default:
      return { route: 'home' };
  }
}

export function buildRouteHash(route: PageRoute, categoryParam?: string): string {
  const baseMap: Record<PageRoute, string> = {
    home: '#/',
    services: '#/services',
    about: '#/about',
    contact: '#/contact',
    'admin-before-after': '#/admin/before-after',
  };
  const base = baseMap[route];
  if (route === 'services' && categoryParam && categoryParam !== 'all') {
    return `${base}?category=${encodeURIComponent(categoryParam)}`;
  }
  return base;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function validateContactForm(
  values: ContactFormValues
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}
