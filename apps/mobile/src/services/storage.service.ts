import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ProgressRecord, TracingMode } from '@kidlearn/shared-types';
import { STORAGE_KEYS } from '../constants/tracing.constants';

type LocalRow = {
  attempts: number;
  correctAttempts: number;
  lastScore: number;
  lastPracticedAt: string;
};

async function readMap(): Promise<Record<string, LocalRow>> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.progressByLetter);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, LocalRow>;
  } catch {
    return {};
  }
}

function key(letter: string, mode: TracingMode): string {
  return `${letter}:${mode}`;
}

export async function recordAttempt(
  letter: string,
  mode: TracingMode,
  correct: boolean,
): Promise<ProgressRecord> {
  const map = await readMap();
  const k = key(letter, mode);
  const prev = map[k] ?? {
    attempts: 0,
    correctAttempts: 0,
    lastScore: 0,
    lastPracticedAt: new Date(0).toISOString(),
  };
  const attempts = prev.attempts + 1;
  const correctAttempts = prev.correctAttempts + (correct ? 1 : 0);
  const lastScore = correct ? 1 : 0;
  const lastPracticedAt = new Date().toISOString();
  const clientUpdatedAt = lastPracticedAt;
  map[k] = { attempts, correctAttempts, lastScore, lastPracticedAt };
  await AsyncStorage.setItem(STORAGE_KEYS.progressByLetter, JSON.stringify(map));
  return {
    letter,
    mode,
    attempts,
    correctAttempts,
    lastScore,
    lastPracticedAt,
    clientUpdatedAt,
  };
}

export async function getRollingAccuracy(letter: string, mode: TracingMode): Promise<number> {
  const map = await readMap();
  const row = map[key(letter, mode)];
  if (!row || row.attempts === 0) return 0;
  return row.correctAttempts / row.attempts;
}

export async function getAllLocalProgress(): Promise<ProgressRecord[]> {
  const map = await readMap();
  return Object.entries(map).map(([k, v]) => {
    const [letter, mode] = k.split(':') as [string, TracingMode];
    return {
      letter,
      mode,
      attempts: v.attempts,
      correctAttempts: v.correctAttempts,
      lastScore: v.lastScore,
      lastPracticedAt: v.lastPracticedAt,
      clientUpdatedAt: v.lastPracticedAt,
    };
  });
}

export async function getAccessToken(): Promise<string | null> {
  return AsyncStorage.getItem(STORAGE_KEYS.accessToken);
}

export async function setAccessToken(token: string | null): Promise<void> {
  if (token) await AsyncStorage.setItem(STORAGE_KEYS.accessToken, token);
  else await AsyncStorage.removeItem(STORAGE_KEYS.accessToken);
}
