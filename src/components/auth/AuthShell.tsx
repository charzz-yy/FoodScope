import { ArrowLeft } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';

export type RoleTheme = 'donor' | 'surplus' | 'cattle';

interface AuthShellProps {
  theme: RoleTheme;
  backgroundImage: string;
  backgroundAlt: string;
  backHref: string;
  backLabel: string;
  onNavigate: (path: string) => void;
  maxWidthClass?: string;
  children: ReactNode;
}

const THEME_OVERLAYS: Record<RoleTheme, string> = {
  donor:
    'linear-gradient(180deg, rgba(22,44,19,0.72) 0%, rgba(28,55,24,0.62) 48%, rgba(20,39,17,0.82) 100%)',
  surplus:
    'linear-gradient(180deg, rgba(39,32,18,0.74) 0%, rgba(49,54,28,0.64) 48%, rgba(43,31,15,0.84) 100%)',
  cattle:
    'linear-gradient(180deg, rgba(29,42,20,0.68) 0%, rgba(56,41,22,0.58) 48%, rgba(42,30,15,0.82) 100%)',
};

export function AuthShell({
  theme,
  backgroundImage,
  backgroundAlt,
  backHref,
  backLabel,
  onNavigate,
  maxWidthClass = 'max-w-[780px]',
  children,
}: AuthShellProps) {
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
    onNavigate(backHref);
  };

  return (
    <main className="relative flex-1 overflow-hidden">
      <img
        src={backgroundImage}
        alt={backgroundAlt}
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: THEME_OVERLAYS[theme] }}
      />

      <div className={`relative z-10 mx-auto w-full ${maxWidthClass} px-4 py-8 sm:px-6 sm:py-12`}>
        <a
          href={backHref}
          onClick={handleBack}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-[13.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{backLabel}</span>
        </a>

        {children}
      </div>
    </main>
  );
}
