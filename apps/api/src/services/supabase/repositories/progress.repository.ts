import type { ProgressRecord } from '@kidlearn/shared-types';
import { getSupabaseAdmin } from '../supabase-admin.client.js';

export async function upsertProgressRows(
  userId: string,
  records: ProgressRecord[],
): Promise<void> {
  const supabase = getSupabaseAdmin();
  const rows = records.map((r) => ({
    user_id: userId,
    letter: r.letter,
    mode: r.mode,
    attempts: r.attempts,
    correct_attempts: r.correctAttempts,
    last_score: r.lastScore,
    last_practiced_at: r.lastPracticedAt,
    client_updated_at: r.clientUpdatedAt,
  }));

  const { error } = await supabase.from('progress').upsert(rows, {
    onConflict: 'user_id,letter,mode',
  });

  if (error) throw error;
}

export async function listProgressForUser(userId: string): Promise<ProgressRecord[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('progress')
    .select(
      'letter, mode, attempts, correct_attempts, last_score, last_practiced_at, client_updated_at',
    )
    .eq('user_id', userId);

  if (error) throw error;

  return (data ?? []).map((row) => ({
    letter: row.letter as string,
    mode: row.mode as ProgressRecord['mode'],
    attempts: row.attempts as number,
    correctAttempts: row.correct_attempts as number,
    lastScore: row.last_score as number,
    lastPracticedAt: row.last_practiced_at as string,
    clientUpdatedAt: row.client_updated_at as string,
  }));
}
