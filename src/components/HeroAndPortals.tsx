import { ArrowRight } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import {
  CowSilhouetteIcon,
  HandshakeBadgeIcon,
  HeartOutlineAccent,
  HeroSproutLeaves,
  SingleLeafAccent,
} from './FoodScopeIcons';

interface HeroAndPortalsProps {
  onNavigateRoute: (path: '/donor-register' | '/surplus-register') => void;
}

const HERO_IMG = '/src/assets/images/hero_banner_clean_1798623085160.jpg';
const DONOR_IMG = '/src/assets/images/donor_food_tray_1798623068670.jpg';
const CATTLE_IMG = '/src/assets/images/cattle_pasture_card_1798623070729.jpg';

export function HeroAndPortals({ onNavigateRoute }: HeroAndPortalsProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [donorImgError, setDonorImgError] = useState(false);
  const [cattleImgError, setCattleImgError] = useState(false);

  const handlePortalClick = (
    event: MouseEvent<HTMLAnchorElement>,
    path: '/donor-register' | '/surplus-register'
  ) => {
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
    onNavigateRoute(path);
  };

  return (
    <section
      aria-label="FoodScope Hero and Login Portals"
      className="relative bg-gradient-to-b from-cream-50 via-[#f8f9f1] to-[#f2f5e9] pb-6"
    >
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-[#1e3119] min-h-[420px] sm:min-h-[470px] lg:min-h-[520px] flex items-center border-b-[3px] border-[#3d642e]/60">
        {/* Seamless right-aligned photography dissolved cleanly into dark forest green */}
        {!heroImgError && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div
              className="absolute inset-y-0 right-0 w-full sm:w-[66%] lg:w-[58%] overflow-hidden"
              style={{
                WebkitMaskImage:
                  'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,0.95) 30%, #000 100%)',
                maskImage:
                  'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,0.95) 30%, #000 100%)',
              }}
            >
              <img
                src={HERO_IMG}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-[205%] max-w-none translate-x-[-51%] object-cover object-[center_52%] opacity-92"
              />
            </div>
            {/* Deep forest green gradient scrim for seamless dissolve and crisp text contrast */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(92deg, #1b2f17 0%, #1d3318 34%, rgba(29,51,24,0.88) 49%, rgba(30,48,22,0.42) 66%, rgba(26,38,19,0.16) 100%)',
              }}
            />
            {/* Subtle top/bottom vignette matching warm earthy hero */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,34,17,0.42) 0%, rgba(20,34,17,0.03) 40%, rgba(20,34,17,0.68) 100%)',
              }}
            />
          </div>
        )}

        <div className="relative z-10 mx-auto w-full max-w-[1220px] px-5 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-32 lg:px-10 lg:pt-16 lg:pb-36">
          <div className="max-w-[540px]">
            {/* FoodScope hero wordmark with sprout leaves above Scope */}
            <h1 className="relative inline-flex items-baseline font-display text-[clamp(3.1rem,6.8vw,4.85rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
              <span>Food</span>
              <span className="relative text-[#88c242]">
                <HeroSproutLeaves className="pointer-events-none absolute -top-5 left-[44%] h-7 w-9 sm:-top-7 sm:h-10 sm:w-12 -translate-x-1/2 rotate-6" />
                Scope
              </span>
            </h1>

            <p className="mt-3 font-display text-[clamp(1.4rem,2.6vw,1.95rem)] font-bold leading-tight text-white">
              Good Food. Greater Purpose.
            </p>

            <p className="mt-4 max-w-[465px] text-[15px] sm:text-[17px] leading-[1.55] font-medium text-[#edf1e6]">
              Connecting food donors with charitable institutions and helping surplus food
              find a useful destination instead of going to waste.
            </p>

            {/* Graceful curved leaf-green accent stroke under hero copy */}
            <svg
              viewBox="0 0 360 32"
              fill="none"
              aria-hidden="true"
              className="mt-6 h-6 w-[230px] sm:w-[300px]"
            >
              <path
                d="M2 28C44 4 126 10 218 14C282 17 328 11 356 4"
                stroke="#85BE41"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.92"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Overlapping Side-by-Side Portal Cards */}
      <div className="relative z-20 mx-auto -mt-20 sm:-mt-24 max-w-[1220px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7 items-stretch">
          {/* Card 1: For Donor Login */}
          <article className="group relative flex flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#9ec376] bg-gradient-to-br from-[#f4f8ec] via-[#edf4e2] to-[#e4efd2] shadow-[0_14px_34px_rgba(31,57,27,0.14),0_2px_6px_rgba(31,57,27,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6ca134] hover:shadow-[0_22px_44px_rgba(31,57,27,0.18),0_4px_12px_rgba(85,139,47,0.14)] sm:flex-row">
            {/* Soft top inner highlight line */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
            />

            {/* Soft wavy green base decoration matching reference */}
            <svg
              viewBox="0 0 560 110"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[76px] w-full"
            >
              <path
                d="M0 32C95 88 185 8 295 44C395 76 478 18 560 56V110H0V32Z"
                fill="#c2df9a"
                opacity="0.65"
              />
              <path
                d="M0 58C105 98 235 46 365 76C452 96 510 54 560 72V110H0V58Z"
                fill="#7eb342"
                opacity="0.88"
              />
              <path
                d="M0 78C76 106 168 62 248 110H0V78Z"
                fill="#447326"
                opacity="0.92"
              />
            </svg>

            {/* Photo Column */}
            <div className="relative shrink-0 sm:w-[46%] min-h-[210px] sm:min-h-[268px] overflow-hidden border-b border-[#cfe0b8] sm:border-b-0 sm:border-r sm:border-[#cfe0b8]/70">
              {!donorImgError ? (
                <img
                  src={DONOR_IMG}
                  alt="Hands holding a freshly prepared tray of rice and vegetables for food donation"
                  referrerPolicy="no-referrer"
                  onError={() => setDonorImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-sage-100 text-forest-800 font-medium text-sm">
                  Freshly Prepared Food
                </div>
              )}
              {/* Soft fade into card background on the right edge */}
              <div
                className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(237,244,226,0) 0%, rgba(237,244,226,0.92) 100%)',
                }}
              />
              <HeartOutlineAccent className="pointer-events-none absolute top-4 right-5 sm:right-7 h-9 w-9 drop-shadow-xs" />
            </div>

            {/* Content Column */}
            <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-5 pb-9 sm:px-7 sm:py-7 text-center">
              <div className="mb-3 flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#9fc478] bg-[#d4e9bb] shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_4px_12px_rgba(54,95,39,0.12)] transition-transform duration-300 group-hover:scale-105">
                <HandshakeBadgeIcon className="h-10 w-10" />
              </div>

              <h2 className="font-display text-[24px] sm:text-[26px] font-bold leading-tight text-forest-900">
                For Donor Login
              </h2>

              <p className="mt-2.5 max-w-[270px] text-[14px] sm:text-[14.5px] leading-[1.48] font-medium text-[#2d3e28]">
                Donate freshly prepared food directly to nearby trusts, orphanages, and
                old-age homes.
              </p>

              <a
                href="/donor-register"
                onClick={(e) => handlePortalClick(e, '/donor-register')}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#2a4d1e] bg-[#365f27] px-8 py-2.5 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(44,82,31,0.28)] transition-all hover:bg-[#2a4c1d] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#365f27] whitespace-nowrap shrink-0"
              >
                <span>Click Here</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Card 2: For Food (Surplus & Cattleherd) Login */}
          <article className="group relative flex flex-col overflow-hidden rounded-[22px] border-[1.5px] border-[#e6be7d] bg-gradient-to-br from-[#fff9ea] via-[#fdf2d9] to-[#fae7be] shadow-[0_14px_34px_rgba(93,56,23,0.14),0_2px_6px_rgba(93,56,23,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cc8f36] hover:shadow-[0_22px_44px_rgba(93,56,23,0.18),0_4px_12px_rgba(204,143,54,0.18)] sm:flex-row">
            {/* Soft top inner highlight line */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent"
            />

            {/* Soft wavy amber/ochre base decoration matching reference */}
            <svg
              viewBox="0 0 560 110"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[76px] w-full"
            >
              <path
                d="M0 44C120 12 225 90 345 48C430 18 498 62 560 40V110H0V44Z"
                fill="#fae0a8"
                opacity="0.72"
              />
              <path
                d="M0 64C120 96 220 42 355 78C455 104 510 56 560 72V110H0V64Z"
                fill="#f5be66"
                opacity="0.92"
              />
            </svg>

            {/* Photo Column */}
            <div className="relative shrink-0 sm:w-[46%] min-h-[210px] sm:min-h-[268px] overflow-hidden border-b border-[#ecd1a0] sm:border-b-0 sm:border-r sm:border-[#ecd1a0]/70">
              {!cattleImgError ? (
                <img
                  src={CATTLE_IMG}
                  alt="Healthy brown and white cattle grazing in a lush green pasture"
                  referrerPolicy="no-referrer"
                  onError={() => setCattleImgError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-ochre-100 text-ochre-800 font-medium text-sm">
                  Cattle &amp; Surplus Food
                </div>
              )}
              <div
                className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(253,242,217,0) 0%, rgba(253,242,217,0.92) 100%)',
                }}
              />
              <SingleLeafAccent
                color="#935920"
                className="pointer-events-none absolute top-4 right-5 sm:right-6 h-8 w-9 drop-shadow-xs"
              />
            </div>

            {/* Content Column */}
            <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-5 pb-9 sm:px-7 sm:py-7 text-center">
              <div className="mb-3 flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#e2bc78] bg-[#f8e2b5] shadow-[inset_0_1px_2px_rgba(255,255,255,0.75),0_4px_12px_rgba(119,72,28,0.12)] transition-transform duration-300 group-hover:scale-105">
                <CowSilhouetteIcon color="#6E3F16" className="h-9 w-11" />
              </div>

              <h2 className="font-display text-[22px] sm:text-[24px] font-bold leading-[1.18] text-[#35200e]">
                For Food (Surplus &amp; Cattleherd) Login
              </h2>

              <p className="mt-2.5 max-w-[275px] text-[14px] sm:text-[14.5px] leading-[1.48] font-medium text-[#4d351d]">
                List surplus food from schools, colleges, hotels, etc., or find available
                surplus food for cattle.
              </p>

              <a
                href="/surplus-register"
                onClick={(e) => handlePortalClick(e, '/surplus-register')}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#5d3715] bg-[#77481c] px-8 py-2.5 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(119,72,28,0.28)] transition-all hover:bg-[#5e3815] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#77481c] whitespace-nowrap shrink-0"
              >
                <span>Click Here</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
