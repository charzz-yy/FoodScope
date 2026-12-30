export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MOBILE_REGEX = /^[6-9]\d{9}$/;
export const AADHAAR_REGEX = /^\d{12}$/;

export interface PasswordStrength {
  score: number; // 0 to 5
  label: string;
  colorClass: string;
  message: string;
}

export function evaluatePasswordStrength(password: string): PasswordStrength {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (!password) {
    return {
      score: 0,
      label: '',
      colorClass: 'bg-[#d6dec6]',
      message: 'Use 8+ chars with uppercase, lowercase, number, and symbol.',
    };
  }
  if (score <= 2) {
    return {
      score,
      label: 'Weak',
      colorClass: 'bg-[#c2410c]',
      message: 'Add uppercase, lowercase, numbers, and a special character.',
    };
  }
  if (score <= 4) {
    return {
      score,
      label: 'Fair',
      colorClass: 'bg-[#ca8a04]',
      message: 'Include any missing character type for a strong password.',
    };
  }
  return {
    score,
    label: 'Strong',
    colorClass: 'bg-[#4f8426]',
    message: 'Strong password.',
  };
}

export function validateCommonRegistrationFields(values: {
  name: string;
  age: string;
  place: string;
  aadhaarNumber: string;
  email: string;
  mobile: string;
  occupation: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  const ageNum = Number(values.age);
  const aadhaarDigits = values.aadhaarNumber.replace(/\D/g, '');
  const mobileDigits = values.mobile.replace(/\D/g, '');

  if (values.name.trim().length < 2) errors.name = 'Enter your full name.';
  if (!Number.isInteger(ageNum) || ageNum < 18 || ageNum > 110) {
    errors.age = 'Age must be between 18 and 110.';
  }
  if (values.place.trim().length < 3) errors.place = 'Enter your place or location.';
  if (!AADHAAR_REGEX.test(aadhaarDigits)) {
    errors.aadhaarNumber = 'Enter a valid 12-digit Aadhaar number.';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid Gmail or email address.';
  }
  if (!MOBILE_REGEX.test(mobileDigits)) {
    errors.mobile = 'Enter a valid 10-digit mobile number starting with 6–9.';
  }
  if (values.occupation.trim().length < 2) {
    errors.occupation = 'Enter your occupation.';
  }
  const strength = evaluatePasswordStrength(values.password);
  if (strength.score < 5) {
    errors.password =
      'Password needs 8+ chars, uppercase, lowercase, number, and symbol.';
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!values.acceptedTerms) {
    errors.acceptedTerms = 'Please accept the Terms & Conditions to continue.';
  }

  return errors;
}
