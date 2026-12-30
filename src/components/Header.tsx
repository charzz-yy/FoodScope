import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { FoodScopeLeafMark } from './FoodScopeIcons';

interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
  onGoHome: () => void;
  isSubPage?: boolean;
}

const NAV_ITEMS = [
  { label: 'About Us', target: 'about-us' },
  { label: 'Our Mission', target: 'our-mission' },
  { label: 'Our Impact', target: 'our-impact' },
  { label: 'Contact', target: 'contact' },
];

export function Header({ onNavigateSection, onGoHome, isSubPage = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#f4f2e8]/95 backdrop-blur-md border-b border-[#e2dfd0]/80">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onGoHome();
          }}
          className="flex shrink-0 items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600 rounded-md cursor-pointer"
          aria-label="FoodScope Home"
        >
          <FoodScopeLeafMark className="h-9 w-9 shrink-0" />
          <span className="font-display text-[22px] font-bold tracking-tight text-forest-900 whitespace-nowrap">
            FoodScope
          </span>
        </button>

        {/* Desktop Nav + Tagline */}
        <div className="hidden lg:flex items-center gap-8">
          <nav aria-label="Primary Navigation" className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="text-[14px] font-semibold text-[#233220] hover:text-leaf-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-leaf-500 after:transition-all hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600 rounded-xs"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {!isSubPage && (
            <>
              <span className="h-7 w-px bg-[#99a987]/60 shrink-0" aria-hidden="true" />
              <div className="flex items-center gap-2.5 shrink-0">
                <FoodScopeLeafMark className="h-7 w-7 shrink-0" />
                <div className="leading-[1.15] text-[12px] font-bold text-forest-900">
                  <div className="whitespace-nowrap">Reducing Food Waste,</div>
                  <div className="whitespace-nowrap">Feeding Hope</div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Tablet Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex lg:hidden items-center gap-5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className="text-[14px] font-semibold text-[#233220] hover:text-leaf-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-forest-900 hover:bg-sage-100 md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#e2dfd0] bg-[#f8f7f0] md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col px-5 py-3 gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-[15px] font-semibold text-forest-900 hover:bg-sage-100 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-[#e2dfd0] pt-3 px-3 pb-1 text-[12px] font-semibold text-forest-700">
              <FoodScopeLeafMark className="h-5 w-5 shrink-0" />
              <span>Reducing Food Waste, Feeding Hope</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
