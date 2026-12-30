import { ArrowRight, LogIn, UserPlus } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';

interface RoleAuthHubProps {
  icon: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  registerHref: string;
  registerLabel: string;
  loginHref: string;
  loginLabel: string;
  cardBorderClass: string;
  cardBgClass: string;
  badgeClass: string;
  primaryButtonClass: string;
  secondaryButtonClass: string;
  onNavigate: (path: string) => void;
}

export function RoleAuthHub({
  icon,
  eyebrow,
  title,
  description,
  registerHref,
  registerLabel,
  loginHref,
  loginLabel,
  cardBorderClass,
  cardBgClass,
  badgeClass,
  primaryButtonClass,
  secondaryButtonClass,
  onNavigate,
}: RoleAuthHubProps) {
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

  return (
    <div
      className={`rounded-[26px] border-[1.5px] ${cardBorderClass} ${cardBgClass} p-7 sm:p-11 shadow-[0_22px_54px_rgba(0,0,0,0.26)] backdrop-blur-sm`}
    >
      <div className="flex flex-col items-center text-center">
        <div
          className={`mb-4 flex h-[76px] w-[76px] items-center justify-center rounded-full border ${badgeClass} shadow-sm`}
        >
          {icon}
        </div>
        <p className="text-[13px] font-semibold text-[#4c6143]">{eyebrow}</p>
        <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3.6vw,2.65rem)] font-bold leading-tight text-[#1e2d1a]">
          {title}
        </h1>
        <p className="mt-3 max-w-[520px] text-[15px] sm:text-[16px] leading-[1.6] text-[#354630]">
          {description}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href={registerHref}
          onClick={(e) => handleLink(e, registerHref)}
          className={`group flex min-h-[120px] flex-col justify-between rounded-2xl p-5 text-white shadow-md transition-all hover:-translate-y-0.5 ${primaryButtonClass}`}
        >
          <UserPlus className="h-6 w-6 opacity-95" aria-hidden="true" />
          <div className="mt-4 flex items-center justify-between gap-2">
            <span className="font-display text-[17.5px] font-bold leading-snug">
              {registerLabel}
            </span>
            <ArrowRight
              className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </a>

        <a
          href={loginHref}
          onClick={(e) => handleLink(e, loginHref)}
          className={`group flex min-h-[120px] flex-col justify-between rounded-2xl border-[1.5px] p-5 shadow-xs transition-all hover:-translate-y-0.5 ${secondaryButtonClass}`}
        >
          <LogIn className="h-6 w-6" aria-hidden="true" />
          <div className="mt-4 flex items-center justify-between gap-2">
            <span className="font-display text-[17.5px] font-bold leading-snug">
              {loginLabel}
            </span>
            <ArrowRight
              className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </a>
      </div>
    </div>
  );
}
