export type TracingMode = 'classic' | 'sound_first' | 'finish_letter';

export interface LetterAttempt {
  id: string;
  letter: string;
  mode: TracingMode;
  predictedLetter: string;
  confidence: number;
  correct: boolean;
  createdAt: string;
}

export interface ProgressRecord {
  letter: string;
  mode: TracingMode;
  attempts: number;
  correctAttempts: number;
  lastScore: number;
  lastPracticedAt: string;
  clientUpdatedAt: string;
}

export interface ProgressSyncRequest {
  records: ProgressRecord[];
}

export interface ProgressSyncResponse {
  ok: boolean;
  synced: number;
}
