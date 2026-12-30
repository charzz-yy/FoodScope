import { ArrowRight, PackageOpen } from 'lucide-react';
import type { MouseEvent } from 'react';
import { AuthShell } from '../../../src/components/auth/AuthShell';
import { RoleAuthHub } from '../../../src/components/auth/RoleAuthHub';
import { RoleDashboardView } from '../../../src/components/auth/RoleDashboardView';
import {
  RoleLoginForm,
  type AuthSessionUser,
} from '../../../src/components/auth/RoleLoginForm';
import { CowSilhouetteIcon } from '../../../src/components/FoodScopeIcons';
import { CattleCollectorRegisterForm } from './CattleCollectorRegisterForm';
import { SurplusProviderRegisterForm } from './SurplusProviderRegisterForm';

const SURPLUS_BG = '/src/assets/images/surplus_auth_bg_1798625851931.jpg';
const CATTLE_BG = '/src/assets/images/cattle_auth_bg_1798625854819.jpg';

export type SurplusModuleMode =
  | 'choose-role'
  | 'provider-hub'
  | 'provider-register'
  | 'provider-login'
  | 'provider-dashboard'
  | 'collector-hub'
  | 'collector-register'
  | 'collector-login'
  | 'collector-dashboard';

interface SurplusPortalModuleProps {
  mode: SurplusModuleMode;
  providerSession: { token: string | null; user: AuthSessionUser | null };
  collectorSession: { token: string | null; user: AuthSessionUser | null };
  onProviderLogin: (token: string, user: AuthSessionUser) => void;
  onProviderLogout: () => void;
  onCollectorLogin: (token: string, user: AuthSessionUser) => void;
  onCollectorLogout: () => void;
  onNavigate: (path: string) => void;
}

export function SurplusPortalModule({
  mode,
  providerSession,
  collectorSession,
  onProviderLogin,
  onProviderLogout,
  onCollectorLogin,
  onCollectorLogout,
  onNavigate,
}: SurplusPortalModuleProps) {
  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  if (mode === 'choose-role') {
    return (
      <AuthShell
        theme="surplus"
        backgroundImage={SURPLUS_BG}
        backgroundAlt="Surplus food recovery trays neatly prepared in a bright commercial kitchen"
        backHref="/"
        backLabel="Back to Home"
        maxWidthClass="max-w-[920px]"
        onNavigate={onNavigate}
      >
        <div className="rounded-[28px] border-[1.5px] border-[#e2c28e] bg-[#fbfaf4]/95 p-7 sm:p-11 shadow-[0_22px_54px_rgba(0,0,0,0.28)] backdrop-blur-sm">
          <div className="text-center">
            <p className="text-[13px] font-semibold text-[#8c521c]">
              Surplus Food Recovery Portal
            </p>
            <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3.6vw,2.65rem)] font-bold text-[#2b2013]">
              Choose Your Role
            </h1>
            <p className="mx-auto mt-2.5 max-w-[540px] text-[15px] leading-[1.6] text-[#4e3b25]">
              Surplus food providers and cattle feed collectors have separate
              registration, login, and dashboard spaces.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* A. Surplus Food Provider */}
            <div className="flex flex-col justify-between rounded-[22px] border-[1.5px] border-[#e2ab71] bg-gradient-to-br from-[#fffaf2] to-[#fbe9cf] p-6 sm:p-7 shadow-[0_10px_28px_rgba(143,68,20,0.10)]">
              <div>
                <div className="mb-4 flex h-[60px] w-[60px] items-center justify-center rounded-full border border-[#e0ab70] bg-[#fae1bc] text-[#9b4d18]">
                  <PackageOpen className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="text-[12px] font-bold uppercase tracking-wide text-[#9b4d18]">
                  Option A
                </p>
                <h2 className="mt-1 font-display text-[22px] font-bold text-[#3b2310]">
                  Surplus Food Provider
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-[#573c22]">
                  For hotels, restaurants, schools, colleges, and messes listing surplus
                  food before collection deadlines.
                </p>
              </div>
              <a
                href="/surplus-provider"
                onClick={(e) => handleLink(e, '/surplus-provider')}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#8f4414] bg-[#b45a1e] px-6 py-2.5 text-[14.5px] font-semibold text-white transition-all hover:bg-[#934715] hover:-translate-y-0.5"
              >
                <span>Provider Login / Register</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* B. Cattle Feed Collector */}
            <div className="flex flex-col justify-between rounded-[22px] border-[1.5px] border-[#cbb293] bg-gradient-to-br from-[#fcf9f2] to-[#eadfc8] p-6 sm:p-7 shadow-[0_10px_28px_rgba(78,45,20,0.10)]">
              <div>
                <div className="mb-4 flex h-[60px] w-[60px] items-center justify-center rounded-full border border-[#c7ab86] bg-[#e9d8bc]">
                  <CowSilhouetteIcon color="#613B1C" className="h-8 w-11" />
                </div>
                <p className="text-[12px] font-bold uppercase tracking-wide text-[#6d4220]">
                  Option B
                </p>
                <h2 className="mt-1 font-display text-[22px] font-bold text-[#342111]">
                  Cattle Feed Collector
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-[#4d3926]">
                  For dairy farmers and livestock caretakers collecting suitable surplus
                  food responsibly for cattle feed.
                </p>
              </div>
              <a
                href="/cattle-collector"
                onClick={(e) => handleLink(e, '/cattle-collector')}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#4e2d14] bg-[#6d4220] px-6 py-2.5 text-[14.5px] font-semibold text-white transition-all hover:bg-[#533117] hover:-translate-y-0.5"
              >
                <span>Collector Login / Register</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </AuthShell>
    );
  }

  // Surplus Food Provider Views
  if (mode.startsWith('provider-')) {
    const backHref = mode === 'provider-hub' ? '/surplus-register' : '/surplus-provider';
    const backLabel =
      mode === 'provider-hub' ? 'Back to Role Selection' : 'Back to Provider Portal';
    return (
      <AuthShell
        theme="surplus"
        backgroundImage={SURPLUS_BG}
        backgroundAlt="Organized surplus food trays and fresh produce inside a modern kitchen"
        backHref={backHref}
        backLabel={backLabel}
        maxWidthClass={mode === 'provider-register' ? 'max-w-[820px]' : 'max-w-[680px]'}
        onNavigate={onNavigate}
      >
        {mode === 'provider-hub' && (
          <RoleAuthHub
            icon={<PackageOpen className="h-9 w-9 text-[#9b4d18]" aria-hidden="true" />}
            eyebrow="Food Waste Prevention"
            title="Surplus Food Provider Portal"
            description="Manage surplus food listings from schools, colleges, hotels, and messes with clear collection deadlines and responsible handovers."
            registerHref="/surplus-provider/register"
            registerLabel="Register as a Provider"
            loginHref="/surplus-provider/login"
            loginLabel="Already Registered? Login"
            cardBorderClass="border-[#e2ab71]"
            cardBgClass="bg-gradient-to-br from-[#fffaf2]/96 to-[#fae9cf]/96"
            badgeClass="border-[#e0ab70] bg-[#fae3c2]"
            primaryButtonClass="bg-[#b45a1e] hover:bg-[#934715]"
            secondaryButtonClass="border-[#dca268] bg-white/90 text-[#4c2810] hover:bg-[#fff6e9]"
            onNavigate={onNavigate}
          />
        )}

        {mode === 'provider-register' && (
          <SurplusProviderRegisterForm onNavigate={onNavigate} />
        )}

        {mode === 'provider-login' && (
          <RoleLoginForm
            icon={<PackageOpen className="h-8 w-8 text-[#9b4d18]" aria-hidden="true" />}
            roleLabel="Surplus Food Provider"
            loginEndpoint="/api/surplus/provider/login"
            forgotEndpoint="/api/surplus/provider/forgot-password"
            registerHref="/surplus-provider/register"
            dashboardHref="/surplus-provider/dashboard"
            cardBorderClass="border-[#e2ab71]"
            cardBgClass="bg-gradient-to-br from-[#fffaf2]/96 to-[#fae9cf]/96"
            badgeClass="border-[#e0ab70] bg-[#fae3c2]"
            buttonClass="bg-[#b45a1e] hover:bg-[#934715]"
            linkColorClass="text-[#9b4d18]"
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
            onLoginSuccess={onProviderLogin}
            onNavigate={onNavigate}
          />
        )}

        {mode === 'provider-dashboard' && (
          <RoleDashboardView
            roleLabel="Surplus Food Provider"
            user={providerSession.user}
            token={providerSession.token}
            loginHref="/surplus-provider/login"
            logoutEndpoint="/api/surplus/provider/logout"
            cardBorderClass="border-[#e2ab71]"
            cardBgClass="bg-gradient-to-br from-[#fffaf2]/96 to-[#fae9cf]/96"
            buttonClass="bg-[#b45a1e] hover:bg-[#934715]"
            icon={<PackageOpen className="h-6 w-6 text-[#9b4d18]" aria-hidden="true" />}
            highlights={[
              {
                title: 'Active Surplus Listings',
                detail:
                  'Publish food categories, quantities, preparation times, and collection deadlines for timely recovery.',
              },
              {
                title: 'Collector Coordination',
                detail:
                  'Review pickup confirmations and deadline alerts cleanly once live listing storage is connected.',
              },
            ]}
            onLogout={onProviderLogout}
            onNavigate={onNavigate}
          />
        )}
      </AuthShell>
    );
  }

  // Cattle Feed Collector Views
  const backHref = mode === 'collector-hub' ? '/surplus-register' : '/cattle-collector';
  const backLabel =
    mode === 'collector-hub' ? 'Back to Role Selection' : 'Back to Collector Portal';
  return (
    <AuthShell
      theme="cattle"
      backgroundImage={CATTLE_BG}
      backgroundAlt="Healthy brown and white cattle grazing peacefully in a green pasture"
      backHref={backHref}
      backLabel={backLabel}
      maxWidthClass={mode === 'collector-register' ? 'max-w-[820px]' : 'max-w-[680px]'}
      onNavigate={onNavigate}
    >
      {mode === 'collector-hub' && (
        <RoleAuthHub
          icon={<CowSilhouetteIcon color="#613B1C" className="h-10 w-13" />}
          eyebrow="Livestock Care & Recovery"
          title="Cattle Feed Collector Portal"
          description="Discover suitable surplus food nearby, coordinate timely collections, and support healthy livestock nourishment."
          registerHref="/cattle-collector/register"
          registerLabel="Register as a Collector"
          loginHref="/cattle-collector/login"
          loginLabel="Already Registered? Login"
          cardBorderClass="border-[#cbb293]"
          cardBgClass="bg-gradient-to-br from-[#fcf9f2]/96 to-[#eadfc8]/96"
          badgeClass="border-[#c7ab86] bg-[#ede0cb]"
          primaryButtonClass="bg-[#6d4220] hover:bg-[#533117]"
          secondaryButtonClass="border-[#c4a882] bg-white/90 text-[#3f2713] hover:bg-[#f7f2e8]"
          onNavigate={onNavigate}
        />
      )}

      {mode === 'collector-register' && (
        <CattleCollectorRegisterForm onNavigate={onNavigate} />
      )}

      {mode === 'collector-login' && (
        <RoleLoginForm
          icon={<CowSilhouetteIcon color="#613B1C" className="h-9 w-12" />}
          roleLabel="Cattle Feed Collector"
          loginEndpoint="/api/surplus/collector/login"
          forgotEndpoint="/api/surplus/collector/forgot-password"
          registerHref="/cattle-collector/register"
          dashboardHref="/cattle-collector/dashboard"
          cardBorderClass="border-[#cbb293]"
          cardBgClass="bg-gradient-to-br from-[#fcf9f2]/96 to-[#eadfc8]/96"
          badgeClass="border-[#c7ab86] bg-[#ede0cb]"
          buttonClass="bg-[#6d4220] hover:bg-[#533117]"
          linkColorClass="text-[#6d4220]"
          focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          onLoginSuccess={onCollectorLogin}
          onNavigate={onNavigate}
        />
      )}

      {mode === 'collector-dashboard' && (
        <RoleDashboardView
          roleLabel="Cattle Feed Collector"
          user={collectorSession.user}
          token={collectorSession.token}
          loginHref="/cattle-collector/login"
          logoutEndpoint="/api/surplus/collector/logout"
          cardBorderClass="border-[#cbb293]"
          cardBgClass="bg-gradient-to-br from-[#fcf9f2]/96 to-[#eadfc8]/96"
          buttonClass="bg-[#6d4220] hover:bg-[#533117]"
          icon={<CowSilhouetteIcon color="#613B1C" className="h-7 w-9" />}
          highlights={[
            {
              title: 'Nearby Cattle Feed Batches',
              detail:
                'Browse suitable surplus batches available within their safe collection window.',
            },
            {
              title: 'Pickup Schedule & Updates',
              detail:
                'Track accepted pickups and handover completions safely for your herd.',
            },
          ]}
          onLogout={onCollectorLogout}
          onNavigate={onNavigate}
        />
      )}
    </AuthShell>
  );
}
