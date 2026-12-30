import { HeroAndPortals } from '../../../src/components/HeroAndPortals';
import { LandingSections } from '../../../src/components/LandingSections';

export { Footer, type LegalDocKey } from '../../../src/components/Footer';
export { Header, type NavRoute } from '../../../src/components/Header';
export { LegalModal } from '../../../src/components/LegalModal';

interface LandingPageModuleProps {
  onNavigateRoute: (path: '/donor-register' | '/surplus-register') => void;
}

/**
 * Nagalakshmi's Frontend Module:
 * Renders the main FoodScope landing page (Hero, dual portal cards, and overview sections).
 */
export function LandingPageModule({ onNavigateRoute }: LandingPageModuleProps) {
  return (
    <main className="flex-1">
      <HeroAndPortals onNavigateRoute={onNavigateRoute} />
      <LandingSections />
    </main>
  );
}
