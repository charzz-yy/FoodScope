import { Lock, LogOut } from 'lucide-react';
import type { ReactNode } from 'react';
import type { AuthSessionUser } from './RoleLoginForm';

interface RoleDashboardViewProps {
  roleLabel: string;
  user: AuthSessionUser | null;
  loginHref: string;
  logoutEndpoint: string;
  token: string | null;
  cardBorderClass: string;
  cardBgClass: string;
  buttonClass: string;
  icon: ReactNode;
  highlights: { title: string; detail: string }[];
  onLogout: () => void;
  onNavigate: (path: string) => void;
}

export function RoleDashboardView({
  roleLabel,
  user,
  loginHref,
  logoutEndpoint,
  token,
  cardBorderClass,
  cardBgClass,
  buttonClass,
  icon,
  highlights,
  onLogout,
  onNavigate,
}: RoleDashboardViewProps) {
  const handleSignOut = async () => {
    if (token) {
      await fetch(logoutEndpoint, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    onLogout();
    onNavigate(loginHref);
  };

  if (!user || !token) {
    return (
      <div
        className={`rounded-[26px] border-[1.5px] ${cardBorderClass} ${cardBgClass} p-8 sm:p-11 text-center shadow-[0_22px_54px_rgba(0,0,0,0.22)] backdrop-blur-sm`}
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#d6dec6] bg-white/80 text-forest-800">
          <Lock className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="font-display text-[26px] font-bold text-[#1e2d1a]">
          {roleLabel} Dashboard
        </h1>
        <p className="mx-auto mt-2.5 max-w-[460px] text-[15px] leading-[1.6] text-[#3d4f38]">
          Please sign in with an activated {roleLabel.toLowerCase()} account to access
          this dashboard.
        </p>
        <button
          type="button"
          onClick={() => onNavigate(loginHref)}
          className={`mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full px-7 py-2.5 text-[14.5px] font-semibold text-white cursor-pointer ${buttonClass}`}
        >
          Go to {roleLabel} Login
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-[26px] border-[1.5px] ${cardBorderClass} ${cardBgClass} p-7 sm:p-10 shadow-[0_22px_54px_rgba(0,0,0,0.22)] backdrop-blur-sm`}
    >
      <div className="flex flex-col gap-4 border-b border-black/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-xs">
            {icon}
          </div>
          <div>
            <h1 className="font-display text-[24px] font-bold text-[#1e2d1a]">
              Welcome, {user.name}
            </h1>
            <p className="text-[13.5px] text-[#455740]">
              {roleLabel} · {user.place} · Aadhaar {user.aadhaarMasked}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-black/15 bg-white/80 px-5 py-2 text-[13.5px] font-semibold text-[#233220] hover:bg-white cursor-pointer"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-black/10 bg-white/85 p-5"
          >
            <h2 className="font-display text-[17px] font-bold text-[#1e2d1a]">
              {item.title}
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.55] text-[#42533c]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
