import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ProgressRecord } from '@kidlearn/shared-types';
import { STORAGE_KEYS } from '../constants/tracing.constants';
import { postProgressSync } from '../services/progress-api.service';

async function readQueue(): Promise<ProgressRecord[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.syncQueue);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as ProgressRecord[];
  } catch {
    return [];
  }
}

async function writeQueue(items: ProgressRecord[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.syncQueue, JSON.stringify(items));
}

export async function enqueueForSync(record: ProgressRecord): Promise<void> {
  const q = await readQueue();
  const k = `${record.letter}:${record.mode}`;
  const filtered = q.filter((r) => `${r.letter}:${r.mode}` !== k);
  filtered.push(record);
  await writeQueue(filtered);
}

export async function flushSyncQueue(token: string | null): Promise<void> {
  if (!token) return;
  const q = await readQueue();
  if (!q.length) return;
  const ok = await postProgressSync(token, { records: q });
  if (ok) await writeQueue([]);
}
