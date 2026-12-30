import { AlertCircle } from 'lucide-react';
import { useState, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { FormField } from './FormField';
import { PasswordInput } from './PasswordInput';

export interface AuthSessionUser {
  id: string;
  role: string;
  name: string;
  email: string;
  place: string;
  aadhaarMasked: string;
}

interface RoleLoginFormProps {
  icon: ReactNode;
  roleLabel: string;
  loginEndpoint: string;
  forgotEndpoint: string;
  registerHref: string;
  dashboardHref: string;
  cardBorderClass: string;
  cardBgClass: string;
  badgeClass: string;
  buttonClass: string;
  linkColorClass: string;
  focusRingClass?: string;
  onLoginSuccess: (token: string, user: AuthSessionUser) => void;
  onNavigate: (path: string) => void;
}

export function RoleLoginForm({
  icon,
  roleLabel,
  loginEndpoint,
  forgotEndpoint,
  registerHref,
  dashboardHref,
  cardBorderClass,
  cardBgClass,
  badgeClass,
  buttonClass,
  linkColorClass,
  focusRingClass,
  onLoginSuccess,
  onNavigate,
}: RoleLoginFormProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [forgotMessage, setForgotMessage] = useState<string | null>(null);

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

  const handleLoginSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    if (!identifier.trim() || !password) {
      setErrorMessage('Please enter both your email/mobile number and password.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(loginEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || 'Unable to sign in with these credentials.');
        return;
      }
      onLoginSuccess(data.token, data.user);
      onNavigate(dashboardHref);
    } catch {
      setErrorMessage('Unable to connect to the authentication server right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setForgotMessage(null);
    if (!forgotIdentifier.trim()) {
      setForgotMessage('Enter your registered email address or mobile number.');
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch(forgotEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: forgotIdentifier.trim() }),
      });
      const data = await response.json();
      setForgotMessage(
        data.error ||
          data.message ||
          'Password reset service is not yet connected on the server.'
      );
    } catch {
      setForgotMessage('Unable to connect to the server right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`rounded-[26px] border-[1.5px] ${cardBorderClass} ${cardBgClass} p-7 sm:p-10 shadow-[0_22px_54px_rgba(0,0,0,0.26)] backdrop-blur-sm`}
    >
      <div className="mb-6 flex flex-col items-center text-center">
        <div
          className={`mb-3 flex h-[64px] w-[64px] items-center justify-center rounded-full border ${badgeClass}`}
        >
          {icon}
        </div>
        <h1 className="font-display text-[26px] sm:text-[30px] font-bold text-[#1e2d1a]">
          {forgotMode ? `Reset ${roleLabel} Password` : `${roleLabel} Login`}
        </h1>
        <p className="mt-1.5 text-[14.5px] text-[#3c4e36]">
          {forgotMode
            ? 'Request a reset link or OTP for your registered account.'
            : 'Sign in with your verified email address or mobile number.'}
        </p>
      </div>

      {!forgotMode ? (
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <FormField
            id="login-identifier"
            label="Email Address or Mobile Number"
            value={identifier}
            onChange={setIdentifier}
            placeholder="name@gmail.com or 9876543210"
            autoComplete="username"
            required
            focusRingClass={focusRingClass}
          />

          <PasswordInput
            id="login-password"
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
            required
            focusRingClass={focusRingClass}
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setForgotMode(true);
                setErrorMessage(null);
                setForgotMessage(null);
              }}
              className={`text-[13px] font-semibold hover:underline cursor-pointer ${linkColorClass}`}
            >
              Forgot Password?
            </button>
          </div>

          {errorMessage && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#dfa593] bg-[#fdf1ed] px-4 py-3 text-[13px] font-medium text-[#8a2e16]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className={`w-full min-h-[46px] rounded-full px-6 py-2.5 text-[15px] font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer ${buttonClass}`}
          >
            {submitting ? 'Signing In…' : 'Login'}
          </button>

          <p className="pt-2 text-center text-[13.5px] text-[#3d4e37]">
            New to FoodScope?{' '}
            <a
              href={registerHref}
              onClick={(e) => handleLink(e, registerHref)}
              className={`font-semibold hover:underline ${linkColorClass}`}
            >
              Register as a {roleLabel}
            </a>
          </p>
        </form>
      ) : (
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <FormField
            id="forgot-identifier"
            label="Registered Email Address or Mobile Number"
            value={forgotIdentifier}
            onChange={setForgotIdentifier}
            placeholder="name@gmail.com or 9876543210"
            required
            focusRingClass={focusRingClass}
          />

          {forgotMessage && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#e6cb93] bg-[#fff8e6] px-4 py-3 text-[13px] font-medium text-[#5e3c14]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{forgotMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className={`w-full min-h-[46px] rounded-full px-6 py-2.5 text-[15px] font-semibold text-white shadow-md transition-all disabled:opacity-60 cursor-pointer ${buttonClass}`}
          >
            {submitting ? 'Checking…' : 'Request Password Reset'}
          </button>

          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={() => {
                setForgotMode(false);
                setForgotMessage(null);
              }}
              className={`text-[13.5px] font-semibold hover:underline cursor-pointer ${linkColorClass}`}
            >
              Back to Login
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
