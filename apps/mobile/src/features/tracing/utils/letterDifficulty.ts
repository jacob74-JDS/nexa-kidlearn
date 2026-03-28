import type { TracingMode } from '@kidlearn/shared-types';

/** Returns fraction of letter guide visible from the left (0 = no scaffold). */
export function visibleFractionForAccuracy(
  mode: TracingMode,
  rollingAccuracy: number,
): number {
  if (mode === 'classic' || mode === 'sound_first') return 0;
  if (rollingAccuracy < 0.4) return 0.8;
  if (rollingAccuracy < 0.65) return 0.5;
  if (rollingAccuracy < 0.85) return 0.2;
  return 0;
}
