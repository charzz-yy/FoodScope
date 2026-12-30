import type { MouseEvent } from 'react';
import { FoodScopeLeafMark } from './FoodScopeIcons';

export type LegalDocKey = 'terms' | 'privacy' | 'safety';

interface FooterProps {
  onNavigateRoute: (path: '/' | '/contact') => void;
  onOpenLegal: (doc: LegalDocKey) => void;
}

export function Footer({ onNavigateRoute, onOpenLegal }: FooterProps) {
  const handleRouteClick = (
    event: MouseEvent<HTMLAnchorElement>,
    path: '/' | '/contact'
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
    <footer className="relative bg-cream-50">
      {/* Layered decorative green wave transition into footer */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-14 sm:h-16 lg:h-[78px] w-full"
      >
        <path
          d="M0 58C260 12 520 82 860 32C1120 -6 1300 18 1440 42V90H0V58Z"
          fill="#c4df98"
          opacity="0.78"
        />
        <path
          d="M0 58C260 12 520 82 860 32C1120 -6 1300 18 1440 42"
          fill="none"
          stroke="#98c460"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M0 66C280 30 540 86 890 42C1150 10 1320 26 1440 48V90H0V66Z"
          fill="#1d3818"
        />
        <path
          d="M0 66C280 30 540 86 890 42C1150 10 1320 26 1440 48"
          fill="none"
          stroke="#6ca134"
          strokeWidth="2.5"
          opacity="0.8"
        />
      </svg>

      {/* Rich forest-green footer body with polished subtle inner borders */}
      <div className="bg-gradient-to-b from-[#1d3818] via-[#193015] to-[#132510] text-[#e7eee0] shadow-[inset_0_1px_0_rgba(168,212,108,0.18)]">
        <div className="mx-auto max-w-[1220px] px-5 pt-7 pb-9 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 rounded-2xl border border-white/12 bg-white/[0.03] px-6 py-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[540px]">
              <h2 className="font-display text-[20px] font-bold text-white">
                Contact Us
              </h2>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-[#d5e0cb]">
                For inquiries about charitable partnerships, food redistribution
                coordination, or project collaboration, reach out through the FoodScope
                project channel.
              </p>
            </div>
            <div className="text-[13.5px] leading-[1.6] text-[#d5e0cb] md:border-l md:border-white/15 md:pl-6 md:text-right">
              <div className="font-semibold text-white">FoodScope Project Desk</div>
              <div>Community Food Redistribution Initiative</div>
              <div className="text-leaf-300">Reducing Food Waste, Feeding Hope</div>
            </div>
          </div>

          {/* Primary Reference Footer Bar */}
          <div className="mt-7 flex flex-col gap-5 border-t border-white/12 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
              <a
                href="/"
                onClick={(e) => handleRouteClick(e, '/')}
                className="flex shrink-0 items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-400 rounded-md"
                aria-label="FoodScope Home"
              >
                <FoodScopeLeafMark className="h-8 w-8 shrink-0" />
                <span className="font-display text-[21px] font-bold tracking-tight text-white whitespace-nowrap">
                  FoodScope
                </span>
              </a>

              <span className="hidden sm:inline-block h-5 w-px bg-leaf-400/40" aria-hidden="true" />

              <nav
                aria-label="Footer Links"
                className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-[#e4ecdc]"
              >
                <a
                  href="/contact"
                  onClick={(e) => handleRouteClick(e, '/contact')}
                  className="hover:text-leaf-300 transition-colors whitespace-nowrap"
                >
                  Contact Us
                </a>
                <span className="text-white/30" aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-leaf-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Terms &amp; Conditions
                </button>
                <span className="text-white/30" aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-leaf-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Privacy Policy
                </button>
                <span className="text-white/30" aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('safety')}
                  className="hover:text-leaf-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Food Safety Guidelines
                </button>
              </nav>
            </div>

            <p className="text-[12.5px] leading-relaxed text-[#cfdbc4]">
              © {new Date().getFullYear()} FoodScope. Together for a Hunger-Free and
              Waste-Free World.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
