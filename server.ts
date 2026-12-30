import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import charanContactRouter from './modules/charan-kumar-contact-safety/backend/routes.ts';
import hemalathaInfoRouter from './modules/hemalatha-info-pages/backend/routes.ts';
import nagalakshmiLandingRouter from './modules/nagalakshmi-landing-ui/backend/routes.ts';
import sameerSurplusRouter from './modules/sameer-surplus-cattle/backend/routes.ts';
import swapnaDonorRouter from './modules/swapna-donor-portal/backend/routes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Overall API health check listing all 5 mounted team modules
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      service: 'FoodScope API',
      status: 'ok',
      modules: [
        { owner: 'Nagalakshmi', prefix: '/api/landing' },
        { owner: 'Swapna', prefix: '/api/donor' },
        { owner: 'Sameer', prefix: '/api/surplus' },
        { owner: 'Hemalatha', prefix: '/api/info' },
        { owner: 'Charan Kumar', prefix: '/api/contact' },
      ],
    });
  });

  // Mount each team member's backend router
  app.use('/api/landing', nagalakshmiLandingRouter);
  app.use('/api/donor', swapnaDonorRouter);
  app.use('/api/surplus', sameerSurplusRouter);
  app.use('/api/info', hemalathaInfoRouter);
  app.use('/api/contact', charanContactRouter);

  // Unknown API route handler
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  if (!isProduction) {
    // Serve a clean no-WebSocket Vite client shim because HMR is disabled in this environment.
    // This keeps updateStyle / removeStyle / createHotContext working without failing wss:// connections.
    app.get('/@vite/client', (_req: Request, res: Response) => {
      res.type('application/javascript').send(`
const sheetsMap = new Map();

export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}

export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}

export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}

export function injectQuery(url, queryToInject) {
  if (typeof url !== 'string' || !url.startsWith('.')) return url;
  const [pathname, search] = url.split('?');
  return pathname + '?' + queryToInject + (search ? '&' + search : '');
}

export class ErrorOverlay extends HTMLElement {}
`);
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FoodScope server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FoodScope server:', err);
  process.exit(1);
});
