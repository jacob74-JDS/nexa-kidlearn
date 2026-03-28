import type { ProgressRecord, ProgressSyncRequest } from '@kidlearn/shared-types';
import * as progressRepository from '../../services/supabase/repositories/progress.repository.js';

export async function syncProgress(
  userId: string,
  body: ProgressSyncRequest,
): Promise<number> {
  if (!body.records?.length) return 0;
  await progressRepository.upsertProgressRows(userId, body.records);
  return body.records.length;
}

export async function getProgress(userId: string): Promise<ProgressRecord[]> {
  return progressRepository.listProgressForUser(userId);
}
