import { Router, type Request, type Response } from 'express';

const router = Router();

export const PREVIEW_NOTIFICATIONS = [
  {
    id: 'n-donor-1',
    category: 'donor',
    title: 'Nearby Donation Opportunity',
    message: 'A community trust nearby may accept freshly prepared vegetarian meals.',
    timeLabel: 'Preview',
    unread: true,
  },
  {
    id: 'n-donor-2',
    category: 'donor',
    title: 'Donation Request Accepted',
    message: 'Sample update: recipient coordination confirmation appears here once live.',
    timeLabel: 'Preview',
    unread: true,
  },
  {
    id: 'n-surplus-1',
    category: 'surplus',
    title: 'Newly Available Surplus Food',
    message: 'Sample update: fresh surplus kitchen listings notify subscribed users here.',
    timeLabel: 'Preview',
    unread: true,
  },
  {
    id: 'n-surplus-2',
    category: 'surplus',
    title: 'Collection Deadline Approaching',
    message: 'Sample alert: reminders appear before a listed surplus food pickup window ends.',
    timeLabel: 'Preview',
    unread: true,
  },
  {
    id: 'n-cattle-1',
    category: 'cattle',
    title: 'Collection Update',
    message: 'Sample update: acceptance and completion notices for cattle feed pickups.',
    timeLabel: 'Preview',
    unread: true,
  },
];

router.get('/status', (_req: Request, res: Response) => {
  res.json({
    module: 'nagalakshmi-landing-ui',
    owner: 'Nagalakshmi',
    routes: [
      '/',
      '/api/landing/status',
      '/api/landing/meta',
      '/api/landing/notifications',
    ],
    status: 'active',
  });
});

router.get('/meta', (_req: Request, res: Response) => {
  res.json({
    name: 'FoodScope',
    tagline: 'Good Food. Greater Purpose.',
    secondaryTagline: 'Reducing Food Waste, Feeding Hope',
    portals: [
      { id: 'donor', path: '/donor-register', label: 'For Donor Login' },
      {
        id: 'surplus',
        path: '/surplus-register',
        label: 'For Food (Surplus & Cattleherd) Login',
      },
    ],
  });
});

router.get('/notifications', (_req: Request, res: Response) => {
  res.json({
    isPreview: true,
    notifications: PREVIEW_NOTIFICATIONS,
  });
});

export default router;
