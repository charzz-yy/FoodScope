import { Router, type Request, type Response } from 'express';
import {
  handleForgotPassword,
  handleGetMe,
  handleLogout,
  handleRoleLogin,
  handleRoleRegistration,
  handleVerifyOtp,
  isOtpServiceConfigured,
} from '../../../server/authStore.ts';

const router = Router();

router.get('/status', (_req: Request, res: Response) => {
  const otp = isOtpServiceConfigured();
  res.json({
    module: 'swapna-donor-portal',
    owner: 'Swapna',
    frontendRoutes: [
      '/donor-register',
      '/donor/register',
      '/donor/login',
      '/donor/dashboard',
    ],
    otpServiceConnected: otp.smsConfigured && otp.emailConfigured,
    status: 'active',
  });
});

router.post('/register', (req: Request, res: Response) => {
  handleRoleRegistration('donor', req, res);
});

router.post('/verify-otp', (req: Request, res: Response) => {
  handleVerifyOtp('donor', req, res);
});

router.post('/login', (req: Request, res: Response) => {
  handleRoleLogin('donor', req, res);
});

router.post('/forgot-password', (req: Request, res: Response) => {
  handleForgotPassword('donor', req, res);
});

router.get('/me', (req: Request, res: Response) => {
  handleGetMe('donor', req, res);
});

router.post('/logout', handleLogout);

export default router;
