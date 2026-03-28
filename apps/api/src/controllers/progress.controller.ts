import type { Response } from 'express';
import type { ProgressSyncRequest } from '@kidlearn/shared-types';
import * as progressService from '../domain/progress/progress.service.js';
import type { AuthedRequest } from '../middlewares/auth.middleware.js';
import { progressSyncBodySchema } from '../schemas/progress.schema.js';

export async function postSync(req: AuthedRequest, res: Response): Promise<void> {
  try {
    const parsed = progressSyncBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }
    const userId = req.userId!;
    const body = parsed.data as unknown as ProgressSyncRequest;
    const synced = await progressService.syncProgress(userId, body);
    res.json({ ok: true, synced });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Sync failed';
    res.status(500).json({ error: message });
  }
}

export async function getMine(req: AuthedRequest, res: Response): Promise<void> {
  try {
    const userId = req.userId!;
    const records = await progressService.getProgress(userId);
    res.json({ records });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to load progress';
    res.status(500).json({ error: message });
  }
}
