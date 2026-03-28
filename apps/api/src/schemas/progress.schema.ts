import { z } from 'zod';

const tracingMode = z.enum(['classic', 'sound_first', 'finish_letter']);

export const progressRecordSchema = z.object({
  letter: z.string().min(1).max(8),
  mode: tracingMode,
  attempts: z.number().int().min(0),
  correctAttempts: z.number().int().min(0),
  lastScore: z.number().min(0).max(1),
  lastPracticedAt: z.string(),
  clientUpdatedAt: z.string(),
});

export const progressSyncBodySchema = z.object({
  records: z.array(progressRecordSchema).min(1),
});
