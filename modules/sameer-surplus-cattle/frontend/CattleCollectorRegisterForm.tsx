import { AlertCircle, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent, type MouseEvent } from 'react';
import { FormField } from '../../../src/components/auth/FormField';
import { OtpVerificationPanel } from '../../../src/components/auth/OtpVerificationPanel';
import { PasswordInput } from '../../../src/components/auth/PasswordInput';
import { validateCommonRegistrationFields } from '../../../src/components/auth/validation';
import { CowSilhouetteIcon } from '../../../src/components/FoodScopeIcons';

interface CattleCollectorRegisterFormProps {
  onNavigate: (path: string) => void;
}

const CATTLE_TERMS = [
  'Provide accurate personal, herd count, and contact details.',
  'Accept only suitable and safe surplus food for livestock feed.',
  'Respect agreed food collection deadlines set by providers.',
  'Coordinate pickup times directly and respectfully with providers.',
  'Maintain appropriate, clean transportation and handling practices.',
  'Never collect spoiled, contaminated, or unsuitable food.',
  'Manage personal transportation arrangements unless otherwise agreed.',
];

interface RegistrationResult {
  aadhaarMasked: string;
  message: string;
  otpServiceConnected: boolean;
}

export function CattleCollectorRegisterForm({
  onNavigate,
}: CattleCollectorRegisterFormProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [occupation, setOccupation] = useState('');
  const [cattleCount, setCattleCount] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [place, setPlace] = useState('');
  const [vehicle, setVehicle] = useState('');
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

    const countNum = Number(cattleCount);
    if (!Number.isInteger(countNum) || countNum < 1 || countNum > 10000) {
      fieldErrors.cattleCount = 'Enter a valid number of cattle (1 or more).';
    }

    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/surplus/collector/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          age: Number(age),
          aadhaarNumber,
          occupation,
          cattleCount: countNum,
          email,
          mobile,
          place,
          vehicle,
          password,
          confirmPassword,
          acceptedTerms,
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
        roleLabel="Cattle Feed Collector"
        verifyEndpoint="/api/surplus/collector/verify-otp"
        aadhaarMasked={result.aadhaarMasked}
        registrationMessage={result.message}
        otpServiceConnected={result.otpServiceConnected}
        loginHref="/cattle-collector/login"
        buttonClass="bg-[#6d4220] hover:bg-[#533117]"
        accentBorderClass="border-[#cbb293]"
        onNavigate={onNavigate}
      />
    );
  }

  return (
    <div className="rounded-[26px] border-[1.5px] border-[#cbb293] bg-gradient-to-br from-[#fcf9f2]/97 via-[#f5efe2]/96 to-[#eaf0e0]/96 p-6 sm:p-10 shadow-[0_22px_54px_rgba(0,0,0,0.26)] backdrop-blur-sm">
      <div className="mb-7 flex flex-col items-center text-center">
        <div className="mb-3 flex h-[66px] w-[66px] items-center justify-center rounded-full border border-[#c7ab86] bg-[#ede0cb]">
          <CowSilhouetteIcon color="#613B1C" className="h-9 w-12" />
        </div>
        <h1 className="font-display text-[25px] sm:text-[31px] font-bold text-[#342111]">
          Cattle Feed Collector Registration
        </h1>
        <p className="mt-1.5 max-w-[540px] text-[14.5px] leading-[1.55] text-[#4c3926]">
          Connect with local surplus food providers to collect suitable, safe feed for
          your cattle herd.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="cc-name"
            label="Name"
            value={name}
            onChange={setName}
            placeholder="Full name"
            error={errors.name}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
          <FormField
            id="cc-age"
            label="Age"
            type="number"
            min={18}
            value={age}
            onChange={setAge}
            placeholder="e.g. 42"
            error={errors.age}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
          <FormField
            id="cc-aadhaar"
            label="Aadhaar Number"
            inputMode="numeric"
            maxLength={14}
            value={aadhaarNumber}
            onChange={setAadhaarNumber}
            placeholder="12-digit Aadhaar number"
            helperText="Hashed securely on the server; never stored in plain text."
            error={errors.aadhaarNumber}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d420]/20"
          />
          <FormField
            id="cc-occupation"
            label="Occupation"
            value={occupation}
            onChange={setOccupation}
            placeholder="Dairy farmer, cattle caretaker"
            error={errors.occupation}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
          <FormField
            id="cc-cattle-count"
            label="Number of Cattle"
            type="number"
            min={1}
            value={cattleCount}
            onChange={setCattleCount}
            placeholder="e.g. 12"
            error={errors.cattleCount}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
          <FormField
            id="cc-vehicle"
            label="Transportation Vehicle"
            value={vehicle}
            onChange={setVehicle}
            placeholder="e.g. Pickup van, tractor, two-wheeler"
            optionalTag
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
          <FormField
            id="cc-email"
            label="Gmail / Email Address"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="name@gmail.com"
            autoComplete="email"
            error={errors.email}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
          <FormField
            id="cc-mobile"
            label="Mobile Number"
            type="tel"
            inputMode="tel"
            maxLength={10}
            value={mobile}
            onChange={(v) => setMobile(v.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit mobile number"
            error={errors.mobile}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
          <div className="sm:col-span-2">
            <FormField
              id="cc-place"
              label="Place / Location"
              value={place}
              onChange={setPlace}
              placeholder="Village, town, or area"
              error={errors.place}
              required
              focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
            />
          </div>
          <PasswordInput
            id="cc-password"
            label="Password"
            value={password}
            onChange={setPassword}
            showStrength
            error={errors.password}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
          <PasswordInput
            id="cc-confirm-password"
            label="Confirm Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Re-enter password"
            error={errors.confirmPassword}
            required
            focusRingClass="focus:border-[#6d4220] focus:ring-[#6d4220]/20"
          />
        </div>

        {/* Cattle Collector Terms & Conditions */}
        <div className="rounded-2xl border border-[#cbb293] bg-white/88 p-5">
          <div className="flex items-center gap-2 text-[#342111]">
            <ShieldCheck className="h-5 w-5 text-[#5b7f30]" aria-hidden="true" />
            <h2 className="font-display text-[17px] font-bold">
              Cattle Feed Collector Terms &amp; Conditions
            </h2>
          </div>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[13px] leading-[1.52] text-[#4c3a27]">
            {CATTLE_TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>

          <label className="mt-4 flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#6d4220] cursor-pointer"
            />
            <span className="text-[13.5px] font-medium text-[#342111]">
              I agree to the Cattle Feed Collector Terms &amp; Conditions.{' '}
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
          className="w-full min-h-[48px] rounded-full border border-[#4e2d14] bg-[#6d4220] px-8 py-3 text-[15.5px] font-semibold text-white shadow-[0_8px_20px_rgba(78,45,20,0.28)] transition-all hover:bg-[#533117] hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
        >
          {submitting ? 'Validating Registration…' : 'Register & Proceed to OTP Verification'}
        </button>

        <p className="text-center text-[13.5px] text-[#4f3b28]">
          Already registered as a Cattle Feed Collector?{' '}
          <a
            href="/cattle-collector/login"
            onClick={(e) => handleLink(e, '/cattle-collector/login')}
            className="font-semibold text-[#6d4220] hover:underline"
          >
            Login here
          </a>
        </p>
      </form>
    </div>
  );
}
