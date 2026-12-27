import { Router, type NextFunction, type Request, type Response } from 'express';
import { recordInquiry } from '../services/inquiryService.js';
import { validateConnectInput } from '../utils/validation.js';

export const apiRouter = Router();

apiRouter.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'portfolio-backend',
    timestamp: new Date().toISOString(),
  });
});

apiRouter.post('/connect', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validation = validateConnectInput(req.body);
    if (!validation.ok) {
      res.status(400).json({ ok: false, error: validation.error });
      return;
    }

    const saved = await recordInquiry(validation.data);
    res.status(201).json({
      ok: true,
      id: saved.id,
      receivedAt: saved.receivedAt,
    });
  } catch (err) {
    next(err);
  }
});
