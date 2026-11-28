import type { PageRoute } from '../data/salonConfig';
import { buildRouteHash } from './salonLogic';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getAnalyticsPagePath(
  route: PageRoute,
  categoryParam?: string
): string {
  return buildRouteHash(route, categoryParam).replace(/^#/, '') || '/';
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
}
