import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { VelltronProvider } from './context/VelltronContext';
import { Navbar, PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  BrandsPage,
  FacilityGalleryPage,
  ServicesPage,
  ServicingGalleryPage,
} from './pages/AboutAndServicesPages';
import {
  ContactPage,
  EastAfricaPage,
  GovernmentCorporatePage,
  InspectionsPage,
  SparePartsPage,
  TransportationPage,
} from './pages/OperationsPages';
import { AdminPage } from './pages/AdminPage';

import {
  buildBrowserPath,
  extractRouteAndBase,
  getRuntimeMountBase,
} from './lib/site-paths';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Velltron Automotive Engineering Group – Luxury Auto Engineering & Service',
  '/about': 'About Velltron Automotive Engineering Group – Kampala, Uganda',
  '/services': 'Our Automotive Services – Repairs, Servicing, Detailing & Parts | Velltron',
  '/brands': 'Luxury & Exotic Vehicle Brands | Velltron Automotive Engineering Group',
  '/facility': 'Inside Our Engineering Facility – Workshop & Diagnostics | Velltron',
  '/servicing': 'Premium Vehicle Servicing & Car Care | Velltron',
  '/government-corporate': 'Government & Corporate Fleet Solutions | Velltron',
  '/east-africa': 'East African Automotive Engineering Coverage | Velltron',
  '/inspections': 'Vehicle Pre-Purchase & Technical Inspections | Velltron',
  '/spare-parts': 'Genuine & OEM Automotive Spare Parts Supply | Velltron',
  '/transportation': 'Vehicle Collection & Kampala Workshop Transport | Velltron',
  '/contact': 'Contact & Service Booking | Velltron Automotive Engineering Group',
  '/admin': 'Vehicle Gallery Manager | Velltron Administration',
};

function VelltronShell() {
  const mountBase = getRuntimeMountBase();

  const [currentPath, setCurrentPath] = useState<PageRoute>(() => {
    const { route } = extractRouteAndBase(
      window.location.pathname,
      window.location.hash,
      window.location.search
    );
    return route as PageRoute;
  });

  useEffect(() => {
    const initial = extractRouteAndBase(
      window.location.pathname,
      window.location.hash,
      window.location.search
    );
    if (initial.redirectedFromQuery) {
      window.history.replaceState(
        {},
        '',
        buildBrowserPath(initial.route, mountBase) + window.location.hash
      );
    }

    const onPopState = () => {
      const next = extractRouteAndBase(
        window.location.pathname,
        window.location.hash,
        window.location.search
      );
      setCurrentPath(next.route as PageRoute);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [mountBase]);

  useEffect(() => {
    if (currentPath.startsWith('/brands/')) {
      const slug = currentPath.replace('/brands/', '').replace(/-/g, ' ').toUpperCase();
      document.title = `${slug} Engineering & Maintenance | Velltron Automotive Group`;
    } else {
      document.title = ROUTE_TITLES[currentPath] || ROUTE_TITLES['/'];
    }
  }, [currentPath]);

  function navigate(path: PageRoute) {
    if (path !== currentPath) {
      window.history.pushState({}, '', buildBrowserPath(path, mountBase));
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const brandSlug = currentPath.startsWith('/brands/')
    ? currentPath.slice('/brands/'.length)
    : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0f1115]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={navigate} />}
        {currentPath === '/about' && <AboutPage onNavigate={navigate} />}
        {currentPath === '/services' && <ServicesPage onNavigate={navigate} />}
        {(currentPath === '/brands' || brandSlug !== undefined) && (
          <BrandsPage activeSlug={brandSlug} onNavigate={navigate} />
        )}
        {currentPath === '/facility' && <FacilityGalleryPage />}
        {currentPath === '/servicing' && <ServicingGalleryPage />}
        {currentPath === '/government-corporate' && <GovernmentCorporatePage />}
        {currentPath === '/east-africa' && <EastAfricaPage />}
        {currentPath === '/inspections' && <InspectionsPage />}
        {currentPath === '/spare-parts' && <SparePartsPage />}
        {currentPath === '/transportation' && <TransportationPage />}
        {currentPath === '/contact' && <ContactPage />}
        {currentPath === '/admin' && <AdminPage />}
      </main>
      <Footer onNavigate={navigate} />
      <BookingModal />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <VelltronProvider>
        <VelltronShell />
      </VelltronProvider>
    </ErrorBoundary>
  );
}
