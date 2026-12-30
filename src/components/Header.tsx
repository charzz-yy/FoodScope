import { Menu, X } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { FoodScopeLeafMark } from './FoodScopeIcons';
import { NotificationBell } from './NotificationBell';

export type NavRoute = '/' | '/about' | '/mission' | '/impact' | '/contact';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: NavRoute) => void;
}

const NAV_ITEMS: { label: string; href: NavRoute }[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Mission', href: '/mission' },
  { label: 'Our Impact', href: '/impact' },
  { label: 'Contact', href: '/contact' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: NavRoute) => {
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
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-b from-[#fbfaf3]/98 to-[#f2efe2]/95 backdrop-blur-md border-b border-[#cfd8bc] shadow-[0_6px_22px_rgba(27,52,23,0.08)]">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="flex shrink-0 items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600 rounded-md"
          aria-label="FoodScope Home"
        >
          <FoodScopeLeafMark className="h-9 w-9 shrink-0" />
          <span className="font-display text-[22px] font-bold tracking-tight text-forest-900 whitespace-nowrap">
            FoodScope
          </span>
        </a>

        {/* Desktop Nav + Notification Bell + Tagline */}
        <div className="hidden lg:flex items-center gap-6">
          <nav aria-label="Primary Navigation" className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600 rounded-xs after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-leaf-500 after:transition-all ${
                    isActive
                      ? 'text-leaf-600 after:w-full'
                      : 'text-[#233220] hover:text-leaf-600 after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <NotificationBell />

          <span className="h-7 w-px bg-[#b6c4a4] shrink-0" aria-hidden="true" />
          <div className="flex items-center gap-2.5 shrink-0">
            <FoodScopeLeafMark className="h-7 w-7 shrink-0" />
            <div className="leading-[1.15] text-[12px] font-bold text-forest-900">
              <div className="whitespace-nowrap">Reducing Food Waste,</div>
              <div className="whitespace-nowrap">Feeding Hope</div>
            </div>
          </div>
        </div>

        {/* Tablet Nav + Notification Bell */}
        <div className="hidden md:flex lg:hidden items-center gap-4">
          <nav aria-label="Primary Navigation" className="flex items-center gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-leaf-600 after:content-[""] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-leaf-500'
                      : 'text-[#233220] hover:text-leaf-600'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <NotificationBell />
        </div>

        {/* Mobile Notification Bell + Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <NotificationBell />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#d6dec6] bg-white/60 text-forest-900 hover:bg-sage-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[#d6dec6] bg-[#f8f7ef] shadow-inner md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col px-5 py-3 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#e7f0d6] text-forest-900 border border-[#bfd59f]'
                      : 'text-forest-900 hover:bg-sage-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-2 flex items-center gap-2 border-t border-[#dce3ce] pt-3 px-3 pb-1 text-[12px] font-semibold text-forest-700">
              <FoodScopeLeafMark className="h-5 w-5 shrink-0" />
              <span>Reducing Food Waste, Feeding Hope</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
