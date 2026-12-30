import { ArrowLeft, Compass } from 'lucide-react';
import { CowSilhouetteIcon, HandshakeBadgeIcon } from './FoodScopeIcons';

interface PortalPlaceholderPageProps {
  portalType: 'donor' | 'surplus';
  onGoHome: () => void;
}

export function PortalPlaceholderPage({
  portalType,
  onGoHome,
}: PortalPlaceholderPageProps) {
  const isDonor = portalType === 'donor';

  return (
    <main className="relative flex min-h-[calc(100vh-148px)] items-center justify-center px-5 py-16 sm:px-8">
      <div
        className={`relative w-full max-w-[640px] overflow-hidden rounded-[24px] border-[1.5px] p-8 sm:p-12 text-center shadow-[0_16px_42px_rgba(31,57,27,0.10),0_2px_8px_rgba(31,57,27,0.04)] ${
          isDonor
            ? 'border-[#9ec376] bg-gradient-to-br from-[#f4f8ec] via-[#edf3e3] to-[#e4efd2]'
            : 'border-[#e6be7d] bg-gradient-to-br from-[#fff9ea] via-[#fdf4df] to-[#fae7be]'
        }`}
      >
        <div
          className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full ${
            isDonor ? 'bg-[#cce4b0]' : 'bg-[#f6deb0]'
          }`}
        >
          {isDonor ? (
            <HandshakeBadgeIcon className="h-12 w-12" />
          ) : (
            <CowSilhouetteIcon color="#6E3F16" className="h-11 w-14" />
          )}
        </div>

        <p
          className={`text-[13px] font-semibold tracking-wide ${
            isDonor ? 'text-leaf-600' : 'text-ochre-800'
          }`}
        >
          {isDonor ? '/donor-register' : '/surplus-register'}
        </p>

        <h1
          className={`mt-2 font-display text-[clamp(1.75rem,3.4vw,2.35rem)] font-bold leading-tight ${
            isDonor ? 'text-forest-900' : 'text-[#35200e]'
          }`}
        >
          {isDonor
            ? 'Donor Registration Portal'
            : 'Surplus & Cattleherd Portal'}
        </h1>

        <p
          className={`mx-auto mt-4 max-w-[460px] text-[15.5px] leading-[1.6] ${
            isDonor ? 'text-[#2e4028]' : 'text-[#4f371e]'
          }`}
        >
          {isDonor
            ? 'This destination is reserved for the future Donor registration and food-sharing workflow connecting freshly prepared meals with nearby trusts, orphanages, and old-age homes.'
            : 'This destination is reserved for the future Surplus & Cattleherd registration workflow helping schools, colleges, and hotels list surplus food or connect with cattle rearers.'}
        </p>

        <div
          className={`mx-auto mt-7 flex max-w-[440px] items-start gap-3 rounded-xl px-4 py-3.5 text-left text-[13.5px] leading-[1.5] ${
            isDonor
              ? 'bg-white/75 text-[#30422b]'
              : 'bg-white/75 text-[#51381f]'
          }`}
        >
          <Compass
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              isDonor ? 'text-leaf-600' : 'text-ochre-800'
            }`}
            aria-hidden="true"
          />
          <span>
            Placeholder route for future development. No registration form,
            login system, or backend service is active yet.
          </span>
        </div>

        <button
          type="button"
          onClick={onGoHome}
          className={`mt-8 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-[14.5px] font-semibold text-white transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            isDonor
              ? 'bg-[#365f27] hover:bg-[#2a4c1d] focus-visible:ring-[#365f27]'
              : 'bg-[#77481c] hover:bg-[#5e3815] focus-visible:ring-[#77481c]'
          }`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to FoodScope Landing Page</span>
        </button>
      </div>
    </main>
  );
}
