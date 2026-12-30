import { AlertCircle, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent, type MouseEvent } from 'react';
import { FormField } from '../../../src/components/auth/FormField';
import { OtpVerificationPanel } from '../../../src/components/auth/OtpVerificationPanel';
import { PasswordInput } from '../../../src/components/auth/PasswordInput';
import {
  MOBILE_REGEX,
  validateCommonRegistrationFields,
} from '../../../src/components/auth/validation';
import { HandshakeBadgeIcon } from '../../../src/components/FoodScopeIcons';

interface DonorRegisterFormProps {
  onNavigate: (path: string) => void;
}

const DONOR_TERMS = [
  'Provide only fresh, hygienic, safe, and suitable food.',
  'Accurately describe food quantity, preparation time, and quality.',
  'Provide honest personal and contact information during registration.',
  'Prepare, handle, and pack food responsibly in clean covered containers.',
  'Respect recipient requirements and agreed collection arrangements.',
  'Help FoodScope ensure recipients receive dignified, good-quality meals.',
  'Never list unsafe, expired, contaminated, or spoiled food.',
];

interface RegistrationResult {
  aadhaarMasked: string;
  message: string;
  otpServiceConnected: boolean;
}

export function DonorRegisterForm({ onNavigate }: DonorRegisterFormProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [place, setPlace] = useState('');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [alternateMobile, setAlternateMobile] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [occupation, setOccupation] = useState('');
  const [donationPreference, setDonationPreference] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<RegistrationResult | null>(null);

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

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setServerError(null);

    const fieldErrors = validateCommonRegistrationFields({
      name,
      age,
      place,
      aadhaarNumber,
      email,
      mobile,
      occupation,
      password,
      confirmPassword,
      acceptedTerms,
    });

    const altDigits = alternateMobile.replace(/\D/g, '');
    if (altDigits && !MOBILE_REGEX.test(altDigits)) {
      fieldErrors.alternateMobile = 'Enter a valid 10-digit alternate mobile number.';
    }

    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/donor/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          age: Number(age),
          place,
          aadhaarNumber,
          email,
          mobile,
          alternateMobile,
          organisation,
          occupation,
          donationPreference,
          password,
          confirmPassword,
          acceptedTerms,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || 'Please review the form and try again.');
        return;
      }
      setResult({
        aadhaarMasked: data.aadhaarMasked,
        message: data.message,
        otpServiceConnected: Boolean(data.otpServiceConnected),
      });
    } catch {
      setServerError('Unable to reach the registration server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <OtpVerificationPanel
        roleLabel="Food Donor"
        verifyEndpoint="/api/donor/verify-otp"
        aadhaarMasked={result.aadhaarMasked}
        registrationMessage={result.message}
        otpServiceConnected={result.otpServiceConnected}
        loginHref="/donor/login"
        buttonClass="bg-[#365f27] hover:bg-[#2a4c1d]"
        accentBorderClass="border-[#9ec376]"
        onNavigate={onNavigate}
      />
    );
  }

  return (
    <div className="rounded-[26px] border-[1.5px] border-[#9ec376] bg-gradient-to-br from-[#fbfcf6]/97 via-[#f4f8ec]/96 to-[#edf3e3]/96 p-6 sm:p-10 shadow-[0_22px_54px_rgba(0,0,0,0.26)] backdrop-blur-sm">
      <div className="mb-7 flex flex-col items-center text-center">
        <div className="mb-3 flex h-[66px] w-[66px] items-center justify-center rounded-full border border-[#9dc375] bg-[#d3e8b9]">
          <HandshakeBadgeIcon className="h-10 w-10" />
        </div>
        <h1 className="font-display text-[26px] sm:text-[32px] font-bold text-forest-900">
          Food Donor Registration
        </h1>
        <p className="mt-1.5 max-w-[540px] text-[14.5px] leading-[1.55] text-[#354930]">
          Share freshly prepared meals responsibly with nearby trusts, orphanages, and
          old-age homes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="donor-name"
            label="Donor Name"
            value={name}
            onChange={setName}
            placeholder="Full name"
            error={errors.name}
            required
          />
          <FormField
            id="donor-age"
            label="Age"
            type="number"
            min={18}
            value={age}
            onChange={setAge}
            placeholder="e.g. 28"
            error={errors.age}
            required
          />
          <FormField
            id="donor-place"
            label="Place / Location"
            value={place}
            onChange={setPlace}
            placeholder="City, area, or neighbourhood"
            error={errors.place}
            required
          />
          <FormField
            id="donor-aadhaar"
            label="Aadhaar Number"
            inputMode="numeric"
            maxLength={14}
            value={aadhaarNumber}
            onChange={setAadhaarNumber}
            placeholder="12-digit Aadhaar number"
            helperText="Hashed securely on the server; never stored in plain text."
            error={errors.aadhaarNumber}
            required
          />
          <FormField
            id="donor-email"
            label="Gmail / Email Address"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="name@gmail.com"
            autoComplete="email"
            error={errors.email}
            required
          />
          <FormField
            id="donor-mobile"
            label="Mobile Number"
            type="tel"
            inputMode="tel"
            maxLength={10}
            value={mobile}
            onChange={(v) => setMobile(v.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit mobile number"
            error={errors.mobile}
            required
          />
          <FormField
            id="donor-alt-mobile"
            label="Alternate Mobile Number"
            type="tel"
            inputMode="tel"
            maxLength={10}
            value={alternateMobile}
            onChange={(v) => setAlternateMobile(v.replace(/\D/g, '').slice(0, 10))}
            placeholder="Optional backup number"
            error={errors.alternateMobile}
            optionalTag
          />
          <FormField
            id="donor-org"
            label="Organisation Name"
            value={organisation}
            onChange={setOrganisation}
            placeholder="Community group, trust, or event host"
            optionalTag
          />
          <FormField
            id="donor-occupation"
            label="Occupation"
            value={occupation}
            onChange={setOccupation}
            placeholder="Your profession or role"
            error={errors.occupation}
            required
          />
          <FormField
            id="donor-pref"
            label="Typical Donation Type"
            value={donationPreference}
            onChange={setDonationPreference}
            placeholder="e.g. Vegetarian meals, event food"
            optionalTag
          />
          <PasswordInput
            id="donor-password"
            label="Password"
            value={password}
            onChange={setPassword}
            showStrength
            error={errors.password}
            required
          />
          <PasswordInput
            id="donor-confirm-password"
            label="Confirm Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Re-enter password"
            error={errors.confirmPassword}
            required
          />
        </div>

        {/* Mandatory Donor Terms & Conditions */}
        <div className="rounded-2xl border border-[#b7d397] bg-white/85 p-5">
          <div className="flex items-center gap-2 text-forest-900">
            <ShieldCheck className="h-5 w-5 text-leaf-600" aria-hidden="true" />
            <h2 className="font-display text-[17px] font-bold">
              Donor Terms &amp; Conditions
            </h2>
          </div>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] leading-[1.52] text-[#32462d]">
            {DONOR_TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
          <p className="mt-3 rounded-lg bg-[#eef4e3] px-3.5 py-2.5 text-[12.5px] leading-[1.5] text-[#2c4226]">
            FoodScope is committed to responsible food donation and recipient welfare,
            supporting hygienic meals and respectful coordination across our community.
          </p>

          <label className="mt-3.5 flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#365f27] cursor-pointer"
            />
            <span className="text-[13.5px] font-medium text-forest-900">
              I agree to the FoodScope Donor Terms &amp; Conditions and confirm that all
              information provided is honest and accurate.{' '}
              <span className="text-[#b91c1c]">*</span>
            </span>
          </label>
          {errors.acceptedTerms && (
            <p className="mt-1.5 text-[12px] font-medium text-[#b91c1c]">
              {errors.acceptedTerms}
            </p>
          )}
        </div>

        {serverError && (
          <div className="flex items-start gap-2.5 rounded-xl border border-[#dfa593] bg-[#fdf1ed] px-4 py-3 text-[13.5px] font-medium text-[#8a2e16]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[48px] rounded-full border border-[#2a4d1e] bg-[#365f27] px-8 py-3 text-[15.5px] font-semibold text-white shadow-[0_8px_20px_rgba(44,82,31,0.28)] transition-all hover:bg-[#2a4c1d] hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
        >
          {submitting ? 'Validating Registration…' : 'Register & Proceed to OTP Verification'}
        </button>

        <p className="text-center text-[13.5px] text-[#3c4e36]">
          Already registered as a Food Donor?{' '}
          <a
            href="/donor/login"
            onClick={(e) => handleLink(e, '/donor/login')}
            className="font-semibold text-forest-800 hover:underline"
          >
            Login here
          </a>
        </p>
      </form>
    </div>
  );
}
