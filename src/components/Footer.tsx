import { FoodScopeLeafMark } from './FoodScopeIcons';

export type LegalDocKey = 'terms' | 'privacy' | 'safety';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenLegal: (doc: LegalDocKey) => void;
  onGoHome: () => void;
}

export function Footer({ onNavigateSection, onOpenLegal, onGoHome }: FooterProps) {
  return (
    <footer id="contact" className="relative bg-cream-50">
      {/* Curved green wave transition into footer matching reference image */}
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-12 sm:h-16 lg:h-[74px] w-full"
      >
        <path
          d="M0 58C260 12 520 82 860 32C1120 -6 1300 18 1440 42V84H0V58Z"
          fill="#c4df98"
          opacity="0.72"
        />
        <path
          d="M0 64C280 28 540 86 890 42C1150 10 1320 26 1440 48V84H0V64Z"
          fill="#1b3417"
        />
      </svg>

      {/* Contact strip inside dark forest green footer */}
      <div className="bg-[#1b3417] text-[#e7eee0]">
        <div className="mx-auto max-w-[1220px] px-5 pt-6 pb-8 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 border-b border-white/15 pb-7 md:flex-row md:items-center md:justify-between">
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
            <div className="text-[13.5px] leading-[1.6] text-[#d5e0cb] md:text-right">
              <div className="font-semibold text-white">FoodScope Project Desk</div>
              <div>Community Food Redistribution Initiative</div>
              <div>Reducing Food Waste, Feeding Hope</div>
            </div>
          </div>

          {/* Primary Reference Footer Bar */}
          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
              <button
                type="button"
                onClick={onGoHome}
                className="flex shrink-0 items-center gap-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-400 rounded-md"
                aria-label="FoodScope Home"
              >
                <FoodScopeLeafMark className="h-8 w-8 shrink-0" />
                <span className="font-display text-[21px] font-bold tracking-tight text-white whitespace-nowrap">
                  FoodScope
                </span>
              </button>

              <span className="hidden sm:inline-block h-5 w-px bg-white/30" aria-hidden="true" />

              <nav
                aria-label="Footer Links"
                className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-[#e4ecdc]"
              >
                <button
                  type="button"
                  onClick={() => onNavigateSection('contact')}
                  className="hover:text-leaf-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Contact Us
                </button>
                <span className="text-white/35" aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-leaf-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Terms &amp; Conditions
                </button>
                <span className="text-white/35" aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-leaf-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Privacy Policy
                </button>
                <span className="text-white/35" aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => onNavigateSection('food-safety')}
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
