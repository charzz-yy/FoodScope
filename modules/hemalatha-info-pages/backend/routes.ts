import { Router, type Request, type Response } from 'express';

const router = Router();

/**
 * GET /api/info/status
 * Health and ownership check for the About/Mission/Impact backend module.
 */
router.get('/status', (_req: Request, res: Response) => {
  res.json({
    module: 'hemalatha-info-pages',
    owner: 'Hemalatha',
    frontendRoutes: ['/about', '/mission', '/impact'],
    status: 'active',
  });
});

/**
 * GET /api/info/summary
 * Returns public FoodScope mission and qualitative impact pillars (no fabricated metrics).
 */
router.get('/summary', (_req: Request, res: Response) => {
  res.json({
    mission:
      'To reduce food waste, support charitable causes, and promote a sustainable future through responsible food redistribution.',
    impactPillars: [
      'Meals Provided',
      'Institutions Supported',
      'Food Waste Reduced',
      'Cattle Fed',
    ],
  });
});

export default router;
