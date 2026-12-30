import { AuthShell } from '../../../src/components/auth/AuthShell';
import { RoleAuthHub } from '../../../src/components/auth/RoleAuthHub';
import { RoleDashboardView } from '../../../src/components/auth/RoleDashboardView';
import {
  RoleLoginForm,
  type AuthSessionUser,
} from '../../../src/components/auth/RoleLoginForm';
import { HandshakeBadgeIcon } from '../../../src/components/FoodScopeIcons';
import { DonorRegisterForm } from './DonorRegisterForm';

const DONOR_BG = '/src/assets/images/donor_auth_bg_1798625852601.jpg';

export type DonorViewMode = 'hub' | 'register' | 'login' | 'dashboard';

interface DonorPortalModuleProps {
  mode: DonorViewMode;
  token: string | null;
  user: AuthSessionUser | null;
  onLoginSuccess: (token: string, user: AuthSessionUser) => void;
  onLogout: () => void;
  onNavigate: (path: string) => void;
}

export function DonorPortalModule({
  mode,
  token,
  user,
  onLoginSuccess,
  onLogout,
  onNavigate,
}: DonorPortalModuleProps) {
  const backHref = mode === 'hub' ? '/' : '/donor-register';
  const backLabel = mode === 'hub' ? 'Back to Home' : 'Back to Donor Portal';

  return (
    <AuthShell
      theme="donor"
      backgroundImage={DONOR_BG}
      backgroundAlt="Volunteers warmly sharing freshly prepared meals in a sunlit community kitchen"
      backHref={backHref}
      backLabel={backLabel}
      maxWidthClass={mode === 'register' ? 'max-w-[820px]' : 'max-w-[680px]'}
      onNavigate={onNavigate}
    >
      {mode === 'hub' && (
        <RoleAuthHub
          icon={<HandshakeBadgeIcon className="h-11 w-11" />}
          eyebrow="FoodScope Charitable Giving"
          title="Food Donor Portal"
          description="Donate freshly prepared meals directly to nearby trusts, orphanages, and old-age homes with care, dignity, and transparency."
          registerHref="/donor/register"
          registerLabel="Register as a Food Donor"
          loginHref="/donor/login"
          loginLabel="Already Registered? Login"
          cardBorderClass="border-[#9ec376]"
          cardBgClass="bg-gradient-to-br from-[#fbfcf6]/95 via-[#f2f7e8]/95 to-[#e8f1da]/95"
          badgeClass="border-[#9ec376] bg-[#d4e9bb]"
          primaryButtonClass="bg-[#365f27] hover:bg-[#2a4c1d]"
          secondaryButtonClass="border-[#8db664] bg-white/90 text-forest-900 hover:bg-[#f2f7e8]"
          onNavigate={onNavigate}
        />
      )}

      {mode === 'register' && <DonorRegisterForm onNavigate={onNavigate} />}

      {mode === 'login' && (
        <RoleLoginForm
          icon={<HandshakeBadgeIcon className="h-10 w-10" />}
          roleLabel="Food Donor"
          loginEndpoint="/api/donor/login"
          forgotEndpoint="/api/donor/forgot-password"
          registerHref="/donor/register"
          dashboardHref="/donor/dashboard"
          cardBorderClass="border-[#9ec376]"
          cardBgClass="bg-gradient-to-br from-[#fbfcf6]/96 to-[#edf4e2]/96"
          badgeClass="border-[#9ec376] bg-[#d4e9bb]"
          buttonClass="bg-[#365f27] hover:bg-[#2a4c1d]"
          linkColorClass="text-forest-800"
          onLoginSuccess={onLoginSuccess}
          onNavigate={onNavigate}
        />
      )}

      {mode === 'dashboard' && (
        <RoleDashboardView
          roleLabel="Food Donor"
          user={user}
          token={token}
          loginHref="/donor/login"
          logoutEndpoint="/api/donor/logout"
          cardBorderClass="border-[#9ec376]"
          cardBgClass="bg-gradient-to-br from-[#fbfcf6]/96 to-[#edf4e2]/96"
          buttonClass="bg-[#365f27] hover:bg-[#2a4c1d]"
          icon={<HandshakeBadgeIcon className="h-7 w-7" />}
          highlights={[
            {
              title: 'Fresh Food Donations',
              detail:
                'List freshly prepared meals with quantity, preparation time, and pickup notes for nearby charitable institutions.',
            },
            {
              title: 'Donation History & Status',
              detail:
                'Track acceptance, pickup coordination, and completed charitable handovers once live listings are connected.',
            },
          ]}
          onLogout={onLogout}
          onNavigate={onNavigate}
        />
      )}
    </AuthShell>
  );
}
