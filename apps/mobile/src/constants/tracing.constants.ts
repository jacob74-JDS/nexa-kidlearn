import type { TracingMode } from '@kidlearn/shared-types';

export const PRACTICE_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const STORAGE_KEYS = {
  progressByLetter: 'kidlearn:progress:v1',
  syncQueue: 'kidlearn:syncQueue:v1',
  accessToken: 'kidlearn:supabaseAccessToken:v1',
} as const;

export const MODE_LABELS: Record<TracingMode, string> = {
  classic: 'Classic Draw',
  sound_first: 'Sound-first',
  finish_letter: 'Finish the Letter',
};
