import { Router, type Request, type Response } from 'express';

const router = Router();

/**
 * GET /api/contact/status
 * Health and ownership check for the Contact & Safety backend module.
 */
router.get('/status', (_req: Request, res: Response) => {
  res.json({
    module: 'charan-kumar-contact-safety',
    owner: 'Charan Kumar',
    frontendRoute: '/contact',
    status: 'active',
    plannedEndpoints: ['POST /api/contact/inquiry'],
  });
});

/**
 * GET /api/contact/safety-guidelines
 * Returns public FoodScope food handling and safety guidelines.
 */
router.get('/safety-guidelines', (_req: Request, res: Response) => {
  res.json({
    guidelines: [
      'Share freshly prepared, hygienic food kept covered in clean food-grade containers.',
      'Label meals clearly with preparation time and dietary type.',
      'Keep human consumption donations strictly separate from surplus food for cattle.',
      'Discard spoiled or improperly stored food rather than donating it.',
    ],
  });
});

export default router;
