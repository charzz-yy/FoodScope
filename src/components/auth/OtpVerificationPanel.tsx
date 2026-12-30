import { AlertCircle, MailCheck, ShieldAlert, Smartphone } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface OtpVerificationPanelProps {
  roleLabel: string;
  verifyEndpoint: string;
  aadhaarMasked: string;
  registrationMessage: string;
  otpServiceConnected: boolean;
  loginHref: string;
  buttonClass: string;
  accentBorderClass: string;
  onNavigate: (path: string) => void;
}

export function OtpVerificationPanel({
  roleLabel,
  verifyEndpoint,
  aadhaarMasked,
  registrationMessage,
  otpServiceConnected,
  loginHref,
  buttonClass,
  accentBorderClass,
  onNavigate,
}: OtpVerificationPanelProps) {
  const [mobileOtp, setMobileOtp] = useState('');
  const [emailOtp, setEmailOtp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleVerify = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const response = await fetch(verifyEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobileOtp, emailOtp }),
      });
      const data = await response.json();
      if (!response.ok) {
        setFeedback(
          data.error ||
            'OTP verification service is not connected yet. Account activation cannot complete.'
        );
      } else {
        setFeedback(data.message || 'Verification completed.');
      }
    } catch {
      setFeedback('Unable to reach the FoodScope verification server right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`rounded-[24px] border-[1.5px] ${accentBorderClass} bg-[#fbfaf4]/96 p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.22)] backdrop-blur-sm`}
    >
      <div className="flex items-start gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e3c37b] bg-[#fef4da] text-[#8a5514]">
          <ShieldAlert className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-[22px] sm:text-[25px] font-bold text-forest-900">
            Mobile &amp; Email OTP Verification
          </h2>
          <p className="mt-1 text-[14px] leading-[1.55] text-[#3f5039]">
            {roleLabel} account activation requires verifying both your registered mobile
            number and email address.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-[#e6cb93] bg-[#fff8e6] px-4 py-3.5 text-[13.5px] leading-[1.55] text-[#5e3c14]">
        <div className="flex items-start gap-2.5">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              {otpServiceConnected
                ? 'Live OTP dispatch integration required'
                : 'Account pending — OTP delivery service not yet connected'}
            </p>
            <p className="mt-1">{registrationMessage}</p>
            <p className="mt-1.5 text-[12.5px]">
              Your Aadhaar was hashed securely on the server and stored only as{' '}
              <span className="font-semibold tabular-nums">{aadhaarMasked}</span>. Your
              password was salted and hashed with scrypt.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleVerify} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="mobile-otp"
              className="mb-1.5 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#233220]"
            >
              <Smartphone className="h-4 w-4 text-forest-700" aria-hidden="true" />
              <span>Mobile OTP</span>
            </label>
            <input
              id="mobile-otp"
              type="text"
              inputMode="numeric"
              maxLength={8}
              value={mobileOtp}
              onChange={(e) => setMobileOtp(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter SMS OTP"
              className="w-full rounded-xl border border-[#c8d4b5] bg-white px-3.5 py-2.5 text-[14.5px] tracking-widest tabular-nums text-[#1f2e1b] outline-none focus:border-leaf-600 focus:ring-3 focus:ring-leaf-600/20"
            />
          </div>

          <div>
            <label
              htmlFor="email-otp"
              className="mb-1.5 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#233220]"
            >
              <MailCheck className="h-4 w-4 text-forest-700" aria-hidden="true" />
              <span>Email OTP</span>
            </label>
            <input
              id="email-otp"
              type="text"
              inputMode="numeric"
              maxLength={8}
              value={emailOtp}
              onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter Email OTP"
              className="w-full rounded-xl border border-[#c8d4b5] bg-white px-3.5 py-2.5 text-[14.5px] tracking-widest tabular-nums text-[#1f2e1b] outline-none focus:border-leaf-600 focus:ring-3 focus:ring-leaf-600/20"
            />
          </div>
        </div>

        {feedback && (
          <div className="rounded-xl border border-[#dfa593] bg-[#fdf1ed] px-4 py-3 text-[13px] font-medium text-[#8a2e16]">
            {feedback}
          </div>
        )}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-7 py-2.5 text-[14.5px] font-semibold text-white transition-all cursor-pointer disabled:opacity-60 ${buttonClass}`}
          >
            {submitting ? 'Checking…' : 'Verify Both OTPs'}
          </button>

          <button
            type="button"
            onClick={() => onNavigate(loginHref)}
            className="text-[13.5px] font-semibold text-forest-800 underline-offset-4 hover:underline cursor-pointer"
          >
            Go to {roleLabel} Login
          </button>
        </div>
      </form>
    </div>
  );
}
