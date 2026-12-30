import { useCallback, useEffect, useState } from 'react';
import { ContactSafetyModule } from '../modules/charan-kumar-contact-safety/frontend';
import { InfoPagesModule } from '../modules/hemalatha-info-pages/frontend';
import {
  Footer,
  Header,
  LandingPageModule,
  LegalModal,
  type LegalDocKey,
} from '../modules/nagalakshmi-landing-ui/frontend';
import {
  SurplusPortalModule,
  type SurplusModuleMode,
} from '../modules/sameer-surplus-cattle/frontend';
import {
  DonorPortalModule,
  type DonorViewMode,
} from '../modules/swapna-donor-portal/frontend';
import type { AuthSessionUser } from './components/auth/RoleLoginForm';

interface RoleSession {
  token: string | null;
  user: AuthSessionUser | null;
}

const EMPTY_SESSION: RoleSession = { token: null, user: null };

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const validRoutes = new Set([
    '/',
    '/about',
    '/mission',
    '/impact',
    '/contact',
    '/donor-register',
    '/donor/register',
    '/donor/login',
    '/donor/dashboard',
    '/surplus-register',
    '/surplus-provider',
    '/surplus-provider/register',
    '/surplus-provider/login',
    '/surplus-provider/dashboard',
    '/cattle-collector',
    '/cattle-collector/register',
    '/cattle-collector/login',
    '/cattle-collector/dashboard',
  ]);
  return validRoutes.has(clean) ? clean : '/';
}

const DONOR_MODE_MAP: Record<string, DonorViewMode> = {
  '/donor-register': 'hub',
  '/donor/register': 'register',
  '/donor/login': 'login',
  '/donor/dashboard': 'dashboard',
};

const SURPLUS_MODE_MAP: Record<string, SurplusModuleMode> = {
  '/surplus-register': 'choose-role',
  '/surplus-provider': 'provider-hub',
  '/surplus-provider/register': 'provider-register',
  '/surplus-provider/login': 'provider-login',
  '/surplus-provider/dashboard': 'provider-dashboard',
  '/cattle-collector': 'collector-hub',
  '/cattle-collector/register': 'collector-register',
  '/cattle-collector/login': 'collector-login',
  '/cattle-collector/dashboard': 'collector-dashboard',
};

export default function App() {
  const [route, setRoute] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);

  // Separate in-memory session state per user role (no localStorage/sessionStorage tokens).
  const [donorSession, setDonorSession] = useState<RoleSession>(EMPTY_SESSION);
  const [providerSession, setProviderSession] = useState<RoleSession>(EMPTY_SESSION);
  const [collectorSession, setCollectorSession] = useState<RoleSession>(EMPTY_SESSION);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToRoute = useCallback((target: string) => {
    const normalized = normalizePath(target);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0 });
  }, []);

  const handleGoHome = useCallback(() => {
    navigateToRoute('/');
  }, [navigateToRoute]);

  const donorMode = DONOR_MODE_MAP[route];
  const surplusMode = SURPLUS_MODE_MAP[route];

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-[#1f2e1b]">
      <Header currentPath={route} onNavigate={navigateToRoute} />

      {route === '/' && (
        <LandingPageModule onNavigateRoute={navigateToRoute} />
      )}

      {(route === '/about' || route === '/mission' || route === '/impact') && (
        <InfoPagesModule
          pageType={route.slice(1) as 'about' | 'mission' | 'impact'}
          onGoHome={handleGoHome}
        />
      )}

      {route === '/contact' && (
        <ContactSafetyModule onGoHome={handleGoHome} />
      )}

      {donorMode && (
        <DonorPortalModule
          mode={donorMode}
          token={donorSession.token}
          user={donorSession.user}
          onLoginSuccess={(token, user) => setDonorSession({ token, user })}
          onLogout={() => setDonorSession(EMPTY_SESSION)}
          onNavigate={navigateToRoute}
        />
      )}

      {surplusMode && (
        <SurplusPortalModule
          mode={surplusMode}
          providerSession={providerSession}
          collectorSession={collectorSession}
          onProviderLogin={(token, user) => setProviderSession({ token, user })}
          onProviderLogout={() => setProviderSession(EMPTY_SESSION)}
          onCollectorLogin={(token, user) => setCollectorSession({ token, user })}
          onCollectorLogout={() => setCollectorSession(EMPTY_SESSION)}
          onNavigate={navigateToRoute}
        />
      )}

      <Footer onNavigateRoute={navigateToRoute} onOpenLegal={setLegalDoc} />

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
