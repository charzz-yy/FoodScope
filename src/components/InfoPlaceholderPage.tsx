import { ArrowLeft, Globe2, HeartHandshake, Mail, Sprout } from 'lucide-react';
import type { MouseEvent } from 'react';
import {
  CowSilhouetteIcon,
  EarthMissionGlobe,
  FoodScopeLeafMark,
  ImpactInstitutionIcon,
  ImpactLeafIcon,
  ImpactPlateIcon,
} from './FoodScopeIcons';

export type InfoPageType = 'about' | 'mission' | 'impact' | 'contact';

interface InfoPlaceholderPageProps {
  pageType: InfoPageType;
  onGoHome: () => void;
}

const PAGE_META: Record<
  InfoPageType,
  {
    path: string;
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
  }
> = {
  about: {
    path: '/about',
    eyebrow: 'About FoodScope',
    title: 'About',
    accent: 'Us',
    lead: 'Learn more about the community vision behind FoodScope and how we connect freshly prepared meals and surplus food with meaningful destinations.',
  },
  mission: {
    path: '/mission',
    eyebrow: 'Purpose & Direction',
    title: 'Our',
    accent: 'Mission',
    lead: 'To reduce food waste, support charitable causes, and promote a sustainable future through responsible food redistribution.',
  },
  impact: {
    path: '/impact',
    eyebrow: 'Community Outcomes',
    title: 'Our',
    accent: 'Impact',
    lead: 'FoodScope focuses on four honest, practical community outcomes without inflating or fabricating statistics.',
  },
  contact: {
    path: '/contact',
    eyebrow: 'Reach Out',
    title: 'Contact',
    accent: 'FoodScope',
    lead: 'Questions about partnerships, charitable coordination, or project collaboration? This dedicated page is ready for future contact channels.',
  },
};

export function InfoPlaceholderPage({ pageType, onGoHome }: InfoPlaceholderPageProps) {
  const meta = PAGE_META[pageType];

  const handleBack = (event: MouseEvent<HTMLAnchorElement>) => {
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
    onGoHome();
  };

  return (
    <main className="relative flex-1 overflow-x-clip bg-gradient-to-b from-[#f3f6ea] via-cream-50 to-[#f5f3e7]">
      {/* Subtle decorative botanical backdrop curve */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 sm:h-40 w-full opacity-75"
      >
        <path
          d="M0 110C320 18 680 182 1040 82C1220 32 1345 55 1440 78V0H0V110Z"
          fill="#e2ecd0"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[960px] px-5 py-14 sm:px-8 sm:py-18 lg:py-22">
        <div className="rounded-[26px] border-[1.5px] border-[#c4d9a6] bg-gradient-to-br from-white via-[#fcfcf6] to-[#f1f6e7] p-7 sm:p-11 lg:p-14 shadow-[0_16px_42px_rgba(31,57,27,0.08),0_2px_8px_rgba(31,57,27,0.04)]">
          <div className="flex items-center gap-2.5 text-[13px] font-semibold text-leaf-600">
            <FoodScopeLeafMark className="h-5 w-5 shrink-0" />
            <span>{meta.eyebrow}</span>
            <span aria-hidden="true" className="text-[#9cb284]">
              ·
            </span>
            <span className="text-[#516649]">{meta.path}</span>
          </div>

          <h1 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.015em] text-forest-900">
            {meta.title} <span className="text-leaf-500">{meta.accent}</span>
          </h1>

          <p className="mt-4 max-w-[660px] text-[16px] sm:text-[17.5px] leading-[1.65] text-[#2c3e26]">
            {meta.lead}
          </p>

          <div className="my-8 h-px w-full bg-gradient-to-r from-[#cddbb6] via-[#dde7cb] to-transparent" />

          {pageType === 'about' && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#d6e3be] bg-white/85 p-6 shadow-[0_6px_18px_rgba(31,57,27,0.04)]">
                <HeartHandshake className="h-6 w-6 text-forest-800" aria-hidden="true" />
                <h2 className="mt-3 font-display text-[19px] font-bold text-forest-900">
                  People-First Redistribution
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-[#35482f]">
                  Freshly prepared food can reach nearby trusts, orphanages, and old-age
                  homes while it is wholesome and ready to serve.
                </p>
              </div>
              <div className="rounded-2xl border border-[#ebd1a1] bg-[#fffaf0]/90 p-6 shadow-[0_6px_18px_rgba(93,56,23,0.05)]">
                <Sprout className="h-6 w-6 text-ochre-800" aria-hidden="true" />
                <h2 className="mt-3 font-display text-[19px] font-bold text-[#35200e]">
                  Surplus &amp; Livestock Care
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-[#523920]">
                  Surplus food from schools, colleges, hotels, and kitchens finds a
                  responsible destination nourishing cattle instead of going to waste.
                </p>
              </div>
            </div>
          )}

          {pageType === 'mission' && (
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="flex justify-center md:col-span-5">
                <EarthMissionGlobe className="h-auto w-full max-w-[230px]" />
              </div>
              <div className="space-y-4 md:col-span-7">
                <div className="rounded-2xl border border-[#d6e3be] bg-white/85 p-5 shadow-[0_4px_14px_rgba(31,57,27,0.04)]">
                  <div className="flex items-center gap-2.5">
                    <Globe2 className="h-5 w-5 text-leaf-600" aria-hidden="true" />
                    <h2 className="font-display text-[18px] font-bold text-forest-900">
                      Sustainable Redistribution
                    </h2>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#35482f]">
                    Encouraging practical local coordination that turns excess food into
                    community support and reduces landfill waste.
                  </p>
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[#42553c]">
                  This placeholder page represents the dedicated Mission destination and
                  can be expanded with full program details as FoodScope grows.
                </p>
              </div>
            </div>
          )}

          {pageType === 'impact' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-4 rounded-2xl border border-[#d6e3be] bg-white/85 p-5 shadow-[0_4px_14px_rgba(31,57,27,0.04)]">
                <ImpactPlateIcon className="h-11 w-11 shrink-0" />
                <div>
                  <h2 className="font-display text-[17px] font-bold text-forest-900">
                    Meals Provided
                  </h2>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#3b4e35]">
                    Freshly prepared meals directed cleanly toward individuals and
                    families in need.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-[#d6e3be] bg-white/85 p-5 shadow-[0_4px_14px_rgba(31,57,27,0.04)]">
                <ImpactInstitutionIcon className="h-11 w-11 shrink-0" />
                <div>
                  <h2 className="font-display text-[17px] font-bold text-forest-900">
                    Institutions Supported
                  </h2>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#3b4e35]">
                    Supporting nearby charitable trusts, orphanages, and old-age homes.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-[#d6e3be] bg-white/85 p-5 shadow-[0_4px_14px_rgba(31,57,27,0.04)]">
                <ImpactLeafIcon className="h-11 w-11 shrink-0" />
                <div>
                  <h2 className="font-display text-[17px] font-bold text-forest-900">
                    Food Waste Reduced
                  </h2>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#3b4e35]">
                    Diverting edible surplus away from landfills through timely sharing.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-[#ebd1a1] bg-[#fffaf0]/90 p-5 shadow-[0_4px_14px_rgba(93,56,23,0.05)]">
                <div className="flex h-11 w-12 shrink-0 items-center justify-center">
                  <CowSilhouetteIcon color="#6E3F16" className="h-9 w-12" />
                </div>
                <div>
                  <h2 className="font-display text-[17px] font-bold text-[#35200e]">
                    Cattle Fed
                  </h2>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#523920]">
                    Routing wholesome surplus food to support cattleherds and livestock.
                  </p>
                </div>
              </div>
            </div>
          )}

          {pageType === 'contact' && (
            <div className="rounded-2xl border border-[#d6e3be] bg-white/90 p-6 sm:p-7 shadow-[0_4px_16px_rgba(31,57,27,0.04)]">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#cde0b0] bg-[#eef5e1] text-forest-800">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-[19px] font-bold text-forest-900">
                    FoodScope Project Desk
                  </h2>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#364930]">
                    Community Food Redistribution Initiative — Reducing Food Waste,
                    Feeding Hope.
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.55] text-[#52664b]">
                    This is a placeholder Contact page reserved for future inquiry forms
                    and official contact details.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-9">
            <a
              href="/"
              onClick={handleBack}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#2d5320] bg-[#365f27] px-7 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_6px_16px_rgba(44,82,31,0.22)] transition-all hover:bg-[#2a4c1d] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#365f27]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Home</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
