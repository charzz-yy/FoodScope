import { useCallback, useEffect, useState } from 'react';
import { Footer, type LegalDocKey } from './components/Footer';
import { Header } from './components/Header';
import { HeroAndPortals } from './components/HeroAndPortals';
import { LandingSections } from './components/LandingSections';
import { LegalModal } from './components/LegalModal';
import { PortalPlaceholderPage } from './components/PortalPlaceholderPage';

type AppRoute = '/' | '/donor-register' | '/surplus-register';

function normalizePath(pathname: string): AppRoute {
  if (pathname === '/donor-register' || pathname === '/donor-register/') {
    return '/donor-register';
  }
  if (pathname === '/surplus-register' || pathname === '/surplus-register/') {
    return '/surplus-register';
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToRoute = useCallback((target: AppRoute) => {
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback(() => {
    if (route !== '/') {
      window.history.pushState({}, '', '/');
      setRoute('/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const scrollToTarget = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (route !== '/') {
        window.history.pushState({}, '', `/#${sectionId}`);
        setRoute('/');
        window.setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }
    },
    [route]
  );

  const isSubPage = route !== '/';

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-[#1f2e1b]">
      <Header
        onNavigateSection={handleNavigateSection}
        onGoHome={handleGoHome}
        isSubPage={isSubPage}
      />

      {route === '/' && (
        <main className="flex-1">
          <HeroAndPortals onNavigateRoute={navigateToRoute} />
          <LandingSections />
        </main>
      )}

      {route === '/donor-register' && (
        <PortalPlaceholderPage portalType="donor" onGoHome={handleGoHome} />
      )}

      {route === '/surplus-register' && (
        <PortalPlaceholderPage portalType="surplus" onGoHome={handleGoHome} />
      )}

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenLegal={setLegalDoc}
        onGoHome={handleGoHome}
      />

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
