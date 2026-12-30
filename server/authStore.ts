import crypto from 'node:crypto';
import type { Request, Response } from 'express';

export type UserRole = 'donor' | 'surplus-provider' | 'cattle-collector';

interface StoredAccount {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  mobile: string;
  age: number;
  place: string;
  occupation: string;
  aadhaarHash: string;
  aadhaarMasked: string;
  passwordSalt: string;
  passwordHash: string;
  acceptedTermsAt: string;
  activated: boolean;
  mobileVerified: boolean;
  emailVerified: boolean;
  extra: Record<string, string | number | undefined>;
  createdAt: string;
}

interface SessionRecord {
  token: string;
  accountId: string;
  role: UserRole;
  expiresAt: number;
}

// Ephemeral server-side signing secret when env var is not configured.
const HMAC_SECRET =
  process.env.FOODSCOPE_ID_HMAC_SECRET && process.env.FOODSCOPE_ID_HMAC_SECRET.length >= 16
    ? process.env.FOODSCOPE_ID_HMAC_SECRET
    : crypto.randomBytes(32).toString('hex');

const accountsByRole: Record<UserRole, StoredAccount[]> = {
  donor: [],
  'surplus-provider': [],
  'cattle-collector': [],
};

const sessions = new Map<string, SessionRecord>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_RE = /^[6-9]\d{9}$/;
const AADHAAR_RE = /^\d{12}$/;

export function isOtpServiceConfigured(): {
  smsConfigured: boolean;
  emailConfigured: boolean;
} {
  return {
    smsConfigured: Boolean(process.env.OTP_SMS_API_KEY && process.env.OTP_SMS_API_KEY.trim()),
    emailConfigured: Boolean(
      process.env.OTP_EMAIL_API_KEY && process.env.OTP_EMAIL_API_KEY.trim()
    ),
  };
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPassword(password: string, salt: string, storedHash: string): boolean {
  const candidate = Buffer.from(hashPassword(password, salt), 'hex');
  const expected = Buffer.from(storedHash, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

function hashAadhaar(digits: string): { hash: string; masked: string } {
  const hash = crypto.createHmac('sha256', HMAC_SECRET).update(digits).digest('hex');
  const masked = `XXXX-XXXX-${digits.slice(-4)}`;
  return { hash, masked };
}

function sanitizeString(value: unknown, maxLen = 160): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function validatePasswordStrength(password: string): string | null {
  if (password.length < 8) return 'Password must be at least 8 characters long.';
  if (!/[A-Z]/.test(password)) return 'Password must include an uppercase letter.';
  if (!/[a-z]/.test(password)) return 'Password must include a lowercase letter.';
  if (!/\d/.test(password)) return 'Password must include at least one number.';
  if (!/[^A-Za-z0-9]/.test(password)) {
    return 'Password must include at least one special character.';
  }
  return null;
}

export function handleRoleRegistration(
  role: UserRole,
  req: Request,
  res: Response
): void {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = sanitizeString(body.name, 100);
  const ageRaw = Number(body.age);
  const place = sanitizeString(body.place, 140);
  const aadhaarDigits = sanitizeString(body.aadhaarNumber, 20).replace(/\D/g, '');
  const email = sanitizeString(body.email, 120).toLowerCase();
  const mobile = sanitizeString(body.mobile, 20).replace(/\D/g, '');
  const occupation = sanitizeString(body.occupation, 100);
  const password = typeof body.password === 'string' ? body.password : '';
  const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';
  const acceptedTerms = body.acceptedTerms === true;

  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!Number.isInteger(ageRaw) || ageRaw < 18 || ageRaw > 110) {
    errors.age = 'Age must be between 18 and 110.';
  }
  if (place.length < 3) errors.place = 'Please enter your place or location.';
  if (!AADHAAR_RE.test(aadhaarDigits)) {
    errors.aadhaarNumber = 'Enter a valid 12-digit Aadhaar number.';
  }
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';
  if (!MOBILE_RE.test(mobile)) {
    errors.mobile = 'Enter a valid 10-digit mobile number starting with 6–9.';
  }
  if (occupation.length < 2) errors.occupation = 'Please enter your occupation.';

  const pwError = validatePasswordStrength(password);
  if (pwError) errors.password = pwError;
  if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!acceptedTerms) {
    errors.acceptedTerms = 'You must agree to the Terms & Conditions to register.';
  }

  const extra: Record<string, string | number | undefined> = {};

  if (role === 'donor') {
    const altMobile = sanitizeString(body.alternateMobile, 20).replace(/\D/g, '');
    if (altMobile && !MOBILE_RE.test(altMobile)) {
      errors.alternateMobile = 'Alternate mobile must be a valid 10-digit number.';
    }
    const organisation = sanitizeString(body.organisation, 120);
    const donationPreference = sanitizeString(body.donationPreference, 120);
    extra.alternateMobile = altMobile || undefined;
    extra.organisation = organisation || undefined;
    extra.donationPreference = donationPreference || undefined;
  }

  if (role === 'surplus-provider') {
    const organisation = sanitizeString(body.organisation, 120);
    const foodLicence = sanitizeString(body.foodLicence, 80);
    const deadlineAccepted = body.acceptedDeadlineAgreement === true;
    if (organisation.length < 2) {
      errors.organisation = 'Organisation name is required for surplus providers.';
    }
    if (!deadlineAccepted) {
      errors.acceptedDeadlineAgreement =
        'You must agree to honor collection deadlines to prevent food spoilage.';
    }
    extra.organisation = organisation || undefined;
    extra.foodLicence = foodLicence || undefined;
  }

  if (role === 'cattle-collector') {
    const cattleCount = Number(body.cattleCount);
    const vehicle = sanitizeString(body.vehicle, 120);
    if (!Number.isInteger(cattleCount) || cattleCount < 1 || cattleCount > 10000) {
      errors.cattleCount = 'Enter a valid number of cattle (1 or more).';
    }
    extra.cattleCount = cattleCount;
    extra.vehicle = vehicle || undefined;
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      error: 'Please correct the highlighted fields and try again.',
      fieldErrors: errors,
    });
    return;
  }

  const roleStore = accountsByRole[role];
  const duplicate = roleStore.find((acc) => acc.email === email || acc.mobile === mobile);
  if (duplicate) {
    res.status(409).json({
      error: 'An account with this email or mobile number already exists for this role.',
    });
    return;
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = hashPassword(password, salt);
  const { hash: aadhaarHash, masked: aadhaarMasked } = hashAadhaar(aadhaarDigits);

  const account: StoredAccount = {
    id: crypto.randomUUID(),
    role,
    name,
    email,
    mobile,
    age: ageRaw,
    place,
    occupation,
    aadhaarHash,
    aadhaarMasked,
    passwordSalt: salt,
    passwordHash,
    acceptedTermsAt: new Date().toISOString(),
    activated: false,
    mobileVerified: false,
    emailVerified: false,
    extra,
    createdAt: new Date().toISOString(),
  };

  roleStore.push(account);

  const otpStatus = isOtpServiceConfigured();
  const bothConfigured = otpStatus.smsConfigured && otpStatus.emailConfigured;

  res.status(202).json({
    accountId: account.id,
    role,
    name: account.name,
    aadhaarMasked: account.aadhaarMasked,
    activated: false,
    mobileOtpSent: false,
    emailOtpSent: false,
    otpServiceConnected: bothConfigured,
    smsConfigured: otpStatus.smsConfigured,
    emailConfigured: otpStatus.emailConfigured,
    message: bothConfigured
      ? 'Registration validated. Real OTP delivery requires completing provider integration.'
      : 'Your details were validated and sensitive fields were securely hashed on the server, but account activation is pending because real SMS and Email OTP delivery services are not connected yet.',
  });
}

export function handleVerifyOtp(
  role: UserRole,
  req: Request,
  res: Response
): void {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const mobileOtp = sanitizeString(body.mobileOtp, 10);
  const emailOtp = sanitizeString(body.emailOtp, 10);

  if (!/^\d{4,8}$/.test(mobileOtp) || !/^\d{4,8}$/.test(emailOtp)) {
    res.status(400).json({
      error: 'Enter numeric OTP codes for both your mobile number and email address.',
    });
    return;
  }

  const otpStatus = isOtpServiceConfigured();
  if (!otpStatus.smsConfigured || !otpStatus.emailConfigured) {
    res.status(503).json({
      role,
      verified: false,
      otpServiceConnected: false,
      error:
        'Real Mobile & Email OTP verification cannot be completed yet because SMS and Email OTP providers are not configured on the server (set OTP_SMS_API_KEY and OTP_EMAIL_API_KEY).',
    });
    return;
  }

  res.status(503).json({
    role,
    verified: false,
    error:
      'OTP provider credentials are present, but live provider dispatch is not yet wired for this route.',
  });
}

export function handleRoleLogin(
  role: UserRole,
  req: Request,
  res: Response
): void {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const identifier = sanitizeString(body.identifier, 120).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';

  if (!identifier || !password) {
    res.status(400).json({
      error: 'Please enter both your email/mobile number and password.',
    });
    return;
  }

  const normalizedDigits = identifier.replace(/\D/g, '');
  const account = accountsByRole[role].find(
    (acc) => acc.email === identifier || (normalizedDigits.length === 10 && acc.mobile === normalizedDigits)
  );

  if (!account || !verifyPassword(password, account.passwordSalt, account.passwordHash)) {
    res.status(401).json({
      error: 'Invalid credentials for this portal role.',
    });
    return;
  }

  if (!account.activated) {
    res.status(403).json({
      activated: false,
      error:
        'Your account is registered but not yet activated. Both Mobile OTP and Email OTP verification must be completed through a connected verification service before login is permitted.',
    });
    return;
  }

  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, {
    token,
    accountId: account.id,
    role,
    expiresAt: Date.now() + 2 * 60 * 60 * 1000,
  });

  res.json({
    token,
    user: {
      id: account.id,
      role: account.role,
      name: account.name,
      email: account.email,
      place: account.place,
      aadhaarMasked: account.aadhaarMasked,
    },
  });
}

export function handleForgotPassword(
  role: UserRole,
  req: Request,
  res: Response
): void {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const identifier = sanitizeString(body.identifier, 120);
  if (!identifier) {
    res.status(400).json({
      error: 'Enter your registered email address or 10-digit mobile number.',
    });
    return;
  }

  const otpStatus = isOtpServiceConfigured();
  if (!otpStatus.smsConfigured && !otpStatus.emailConfigured) {
    res.status(503).json({
      role,
      sent: false,
      error:
        'Password reset links and OTPs cannot be sent yet because SMS and Email delivery services are not connected on the server.',
    });
    return;
  }

  res.status(503).json({
    role,
    sent: false,
    error: 'Live password reset dispatch is not yet wired to your configured provider.',
  });
}

export function handleGetMe(
  role: UserRole,
  req: Request,
  res: Response
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  const session = sessions.get(token);
  if (!session || session.role !== role || session.expiresAt < Date.now()) {
    sessions.delete(token);
    res.status(401).json({ error: 'Session expired or invalid for this role.' });
    return;
  }

  const account = accountsByRole[role].find((acc) => acc.id === session.accountId);
  if (!account) {
    res.status(401).json({ error: 'Account not found.' });
    return;
  }

  res.json({
    user: {
      id: account.id,
      role: account.role,
      name: account.name,
      email: account.email,
      place: account.place,
      occupation: account.occupation,
      aadhaarMasked: account.aadhaarMasked,
      extra: account.extra,
    },
  });
}

export function handleLogout(req: Request, res: Response): void {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    sessions.delete(authHeader.slice('Bearer '.length).trim());
  }
  res.json({ ok: true });
}
