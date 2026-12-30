import { AlertCircle, Clock, PackageOpen } from 'lucide-react';
import { useState, type FormEvent, type MouseEvent } from 'react';
import { FormField } from '../../../src/components/auth/FormField';
import { OtpVerificationPanel } from '../../../src/components/auth/OtpVerificationPanel';
import { PasswordInput } from '../../../src/components/auth/PasswordInput';
import { validateCommonRegistrationFields } from '../../../src/components/auth/validation';

interface SurplusProviderRegisterFormProps {
  onNavigate: (path: string) => void;
}

const SURPLUS_TERMS = [
  'Provide an accurate description of all surplus food listed.',
  'Clearly mention food quantity and food category.',
  'Specify accurate preparation time and current food condition.',
  'Set a clear collection deadline to avoid spoilage risks.',
  'Maintain safe, hygienic storage and handling before handover.',
  'Take responsibility for supplying food suitable for livestock feed.',
  'Never list spoiled, contaminated, or unsafe food.',
  'Keep food listings accurately updated if availability changes.',
  'Cooperate promptly with collectors regarding pickup timing.',
];

interface RegistrationResult {
  aadhaarMasked: string;
  message: string;
  otpServiceConnected: boolean;
}

export function SurplusProviderRegisterForm({
  onNavigate,
}: SurplusProviderRegisterFormProps) {
  const [name, setName] = useState('');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [foodLicence, setFoodLicence] = useState('');
  const [age, setAge] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [occupation, setOccupation] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [place, setPlace] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedDeadlineAgreement, setAcceptedDeadlineAgreement] = useState(false);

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

    if (organisation.trim().length < 2) {
      fieldErrors.organisation = 'Enter your organisation, school, college, or hotel name.';
    }
    if (!acceptedDeadlineAgreement) {
      fieldErrors.acceptedDeadlineAgreement =
        'Please accept the collection deadline agreement.';
    }

    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/surplus/provider/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          aadhaarNumber,
          foodLicence,
          age: Number(age),
          organisation,
          occupation,
          email,
          mobile,
          place,
          password,
          confirmPassword,
          acceptedTerms,
          acceptedDeadlineAgreement,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || 'Please review the highlighted fields.');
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
        roleLabel="Surplus Food Provider"
        verifyEndpoint="/api/surplus/provider/verify-otp"
        aadhaarMasked={result.aadhaarMasked}
        registrationMessage={result.message}
        otpServiceConnected={result.otpServiceConnected}
        loginHref="/surplus-provider/login"
        buttonClass="bg-[#b45a1e] hover:bg-[#934715]"
        accentBorderClass="border-[#e5b37e]"
        onNavigate={onNavigate}
      />
    );
  }

  return (
    <div className="rounded-[26px] border-[1.5px] border-[#e2ab71] bg-gradient-to-br from-[#fffaf2]/97 via-[#fdf2e2]/96 to-[#f4efe1]/96 p-6 sm:p-10 shadow-[0_22px_54px_rgba(0,0,0,0.26)] backdrop-blur-sm">
      <div className="mb-7 flex flex-col items-center text-center">
        <div className="mb-3 flex h-[66px] w-[66px] items-center justify-center rounded-full border border-[#e0ab70] bg-[#fae3c2] text-[#9b4d18]">
          <PackageOpen className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="font-display text-[25px] sm:text-[31px] font-bold text-[#3f2511]">
          Surplus Food Provider Registration
        </h1>
        <p className="mt-1.5 max-w-[560px] text-[14.5px] leading-[1.55] text-[#593d24]">
          List excess prepared food responsibly from restaurants, hotels, schools,
          colleges, and institutional messes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="sp-name"
            label="Name"
            value={name}
            onChange={setName}
            placeholder="Full name"
            error={errors.name}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <FormField
            id="sp-aadhaar"
            label="Aadhaar Number"
            inputMode="numeric"
            maxLength={14}
            value={aadhaarNumber}
            onChange={setAadhaarNumber}
            placeholder="12-digit Aadhaar number"
            helperText="Hashed securely on the server; never stored in plain text."
            error={errors.aadhaarNumber}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <FormField
            id="sp-licence"
            label="Food Licence Number"
            value={foodLicence}
            onChange={setFoodLicence}
            placeholder="FSSAI / Food licence (if applicable)"
            optionalTag
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <FormField
            id="sp-age"
            label="Age"
            type="number"
            min={18}
            value={age}
            onChange={setAge}
            placeholder="e.g. 34"
            error={errors.age}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <FormField
            id="sp-org"
            label="Organisation Name"
            value={organisation}
            onChange={setOrganisation}
            placeholder="Hotel, college mess, school, or caterer"
            error={errors.organisation}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <FormField
            id="sp-occupation"
            label="Occupation"
            value={occupation}
            onChange={setOccupation}
            placeholder="Manager, owner, coordinator"
            error={errors.occupation}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <FormField
            id="sp-email"
            label="Gmail / Email Address"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="kitchen@gmail.com"
            autoComplete="email"
            error={errors.email}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <FormField
            id="sp-mobile"
            label="Mobile Number"
            type="tel"
            inputMode="tel"
            maxLength={10}
            value={mobile}
            onChange={(v) => setMobile(v.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit mobile number"
            error={errors.mobile}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <div className="sm:col-span-2">
            <FormField
              id="sp-place"
              label="Place / Location"
              value={place}
              onChange={setPlace}
              placeholder="Address, landmark, city"
              error={errors.place}
              required
              focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
            />
          </div>
          <PasswordInput
            id="sp-password"
            label="Password"
            value={password}
            onChange={setPassword}
            showStrength
            error={errors.password}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
          <PasswordInput
            id="sp-confirm-password"
            label="Confirm Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Re-enter password"
            error={errors.confirmPassword}
            required
            focusRingClass="focus:border-[#b45a1e] focus:ring-[#b45a1e]/20"
          />
        </div>

        {/* Surplus Terms & Collection Deadline Agreement */}
        <div className="rounded-2xl border border-[#e3bb89] bg-white/88 p-5">
          <h2 className="font-display text-[17px] font-bold text-[#3f2511]">
            Surplus Food Provider Terms &amp; Conditions
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] leading-[1.52] text-[#4f3822]">
            {SURPLUS_TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>

          <label className="mt-4 flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#b45a1e] cursor-pointer"
            />
            <span className="text-[13.5px] font-medium text-[#3b2511]">
              I agree to the Surplus Food Provider Terms &amp; Conditions.{' '}
              <span className="text-[#b91c1c]">*</span>
            </span>
          </label>
          {errors.acceptedTerms && (
            <p className="mt-1 text-[12px] font-medium text-[#b91c1c]">
              {errors.acceptedTerms}
            </p>
          )}

          <div className="mt-4 rounded-xl border border-[#eccca0] bg-[#fff6e8] p-3.5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedDeadlineAgreement}
                onChange={(e) => setAcceptedDeadlineAgreement(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#b45a1e] cursor-pointer"
              />
              <span className="text-[13px] font-medium text-[#4d3218]">
                <Clock
                  className="mr-1 inline h-3.5 w-3.5 align-text-bottom text-[#b45a1e]"
                  aria-hidden="true"
                />
                Collection Deadline Agreement: I agree to provide accurate collection
                deadlines and update or remove listings before food risks spoilage.{' '}
                <span className="text-[#b91c1c]">*</span>
              </span>
            </label>
            {errors.acceptedDeadlineAgreement && (
              <p className="mt-1.5 text-[12px] font-medium text-[#b91c1c]">
                {errors.acceptedDeadlineAgreement}
              </p>
            )}
          </div>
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
          className="w-full min-h-[48px] rounded-full border border-[#8f4414] bg-[#b45a1e] px-8 py-3 text-[15.5px] font-semibold text-white shadow-[0_8px_20px_rgba(143,68,20,0.28)] transition-all hover:bg-[#934715] hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
        >
          {submitting ? 'Validating Registration…' : 'Register & Proceed to OTP Verification'}
        </button>

        <p className="text-center text-[13.5px] text-[#553b22]">
          Already registered as a Surplus Food Provider?{' '}
          <a
            href="/surplus-provider/login"
            onClick={(e) => handleLink(e, '/surplus-provider/login')}
            className="font-semibold text-[#9a4a16] hover:underline"
          >
            Login here
          </a>
        </p>
      </form>
    </div>
  );
}
