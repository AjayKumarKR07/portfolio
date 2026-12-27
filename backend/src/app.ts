import fs from 'node:fs';
import path from 'node:path';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { env } from './config/env.js';
import { apiRouter } from './routes/api.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.corsOrigins.includes('*') || env.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Origin not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
    }),
  );

  app.use(express.json({ limit: '16kb' }));
  app.use('/api', apiRouter);

  // Return JSON 404 for unknown API paths instead of falling through to SPA HTML.
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API route not found.' });
  });

  if (env.serveStatic && fs.existsSync(env.staticDir)) {
    app.use(express.static(env.staticDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(env.staticDir, 'index.html'));
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
      return;
    }

    if (err instanceof Error && err.message === 'Origin not allowed by CORS') {
      res.status(403).json({ ok: false, error: err.message });
      return;
    }

    console.error('Unhandled backend error:', err);
    res.status(500).json({ ok: false, error: 'Internal server error.' });
  });

  return app;
}
