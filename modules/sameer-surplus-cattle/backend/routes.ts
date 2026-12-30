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
    module: 'sameer-surplus-cattle',
    owner: 'Sameer',
    frontendRoutes: [
      '/surplus-register',
      '/surplus-provider',
      '/surplus-provider/register',
      '/surplus-provider/login',
      '/surplus-provider/dashboard',
      '/cattle-collector',
      '/cattle-collector/register',
      '/cattle-collector/login',
      '/cattle-collector/dashboard',
    ],
    otpServiceConnected: otp.smsConfigured && otp.emailConfigured,
    status: 'active',
  });
});

// Separate Surplus Food Provider routes
router.post('/provider/register', (req: Request, res: Response) => {
  handleRoleRegistration('surplus-provider', req, res);
});
router.post('/provider/verify-otp', (req: Request, res: Response) => {
  handleVerifyOtp('surplus-provider', req, res);
});
router.post('/provider/login', (req: Request, res: Response) => {
  handleRoleLogin('surplus-provider', req, res);
});
router.post('/provider/forgot-password', (req: Request, res: Response) => {
  handleForgotPassword('surplus-provider', req, res);
});
router.get('/provider/me', (req: Request, res: Response) => {
  handleGetMe('surplus-provider', req, res);
});
router.post('/provider/logout', handleLogout);

// Separate Cattle Feed Collector routes
router.post('/collector/register', (req: Request, res: Response) => {
  handleRoleRegistration('cattle-collector', req, res);
});
router.post('/collector/verify-otp', (req: Request, res: Response) => {
  handleVerifyOtp('cattle-collector', req, res);
});
router.post('/collector/login', (req: Request, res: Response) => {
  handleRoleLogin('cattle-collector', req, res);
});
router.post('/collector/forgot-password', (req: Request, res: Response) => {
  handleForgotPassword('cattle-collector', req, res);
});
router.get('/collector/me', (req: Request, res: Response) => {
  handleGetMe('cattle-collector', req, res);
});
router.post('/collector/logout', handleLogout);

export default router;
