import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SALON_CONFIG } from './data/salonConfig';
import type { PageRoute, PriceListData } from './data/salonConfig';
import { AboutPage } from './pages/AboutPage';
import { BeforeAfterPage } from './pages/BeforeAfterPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { fetchPriceList } from './services/priceListService';
import { getAnalyticsPagePath, trackPageView } from './utils/analytics';
import { buildRouteHash, parseRouteFromHash } from './utils/salonLogic';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: `${SALON_CONFIG.name} — Nail Salon & Waxing in Lynn, MA`,
  services: `Services & Pricing — ${SALON_CONFIG.name}`,
  about: `About Us — ${SALON_CONFIG.name}`,
  contact: `Contact & Hours — ${SALON_CONFIG.name}`,
  'admin-before-after': `Admin Redesign Comparison — ${SALON_CONFIG.name}`,
};

export default function App() {
  const initialParsed = parseRouteFromHash(window.location.hash);
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(
    initialParsed.route
  );
  const [activeCategory, setActiveCategory] = useState<string>(
    initialParsed.categoryParam || 'all'
  );

  const [priceList, setPriceList] = useState<PriceListData | null>(null);
  const [isLoadingPrices, setIsLoadingPrices] = useState(true);
  const [priceError, setPriceError] = useState<string | null>(null);
  const [loadTrigger, setLoadTrigger] = useState(0);

  // Dynamic fetch of current Square service catalog
  useEffect(() => {
    const controller = new AbortController();
    setIsLoadingPrices(true);
    setPriceError(null);

    fetchPriceList(controller.signal)
      .then((result) => {
        setPriceList(result.data);
        setIsLoadingPrices(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setPriceError(
          err instanceof Error
            ? err.message
            : 'Unable to load the salon price list.'
        );
        setIsLoadingPrices(false);
      });

    return () => controller.abort();
  }, [loadTrigger]);

  // Sync route with browser hashchange
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseRouteFromHash(window.location.hash);
      setCurrentRoute(parsed.route);
      if (parsed.route === 'services') {
        setActiveCategory(parsed.categoryParam || 'all');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const analyticsCategory =
    currentRoute === 'services' ? activeCategory : undefined;

  // Update document title and report SPA page views to Google Analytics
  useEffect(() => {
    const pageTitle = PAGE_TITLES[currentRoute];
    document.title = pageTitle;
    trackPageView(
      getAnalyticsPagePath(currentRoute, analyticsCategory),
      pageTitle
    );
  }, [currentRoute, analyticsCategory]);

  const handleNavigate = useCallback(
    (route: PageRoute, categoryParam?: string) => {
      const nextHash = buildRouteHash(route, categoryParam);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        setCurrentRoute(route);
        if (route === 'services') {
          setActiveCategory(categoryParam || 'all');
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  const handleCategoryChange = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
    const nextHash = buildRouteHash('services', categoryId);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const handleRetryLoadPrices = useCallback(() => {
    setLoadTrigger((n) => n + 1);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFC] text-[#1A1822]">
      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        {currentRoute === 'home' && (
          <HomePage
            priceList={priceList}
            isLoadingPrices={isLoadingPrices}
            onNavigate={handleNavigate}
          />
        )}

        {currentRoute === 'services' && (
          <ServicesPage
            priceList={priceList}
            isLoading={isLoadingPrices}
            errorMessage={priceError}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            onRetryLoad={handleRetryLoadPrices}
          />
        )}

        {currentRoute === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {currentRoute === 'contact' && <ContactPage />}

        {currentRoute === 'admin-before-after' && (
          <BeforeAfterPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
