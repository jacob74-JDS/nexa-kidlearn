import type { Point, Stroke } from '../../../types/strokes';

function bbox(strokes: Stroke[]) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const s of strokes) {
    for (const p of s) {
      minX = Math.min(minX, p.x);
      minY = Math.min(minY, p.y);
      maxX = Math.max(maxX, p.x);
      maxY = Math.max(maxY, p.y);
    }
  }
  return { minX, minY, maxX, maxY };
}

function strokeLength(s: Stroke): number {
  let len = 0;
  for (let i = 1; i < s.length; i++) {
    const dx = s[i].x - s[i - 1].x;
    const dy = s[i].y - s[i - 1].y;
    len += Math.hypot(dx, dy);
  }
  return len;
}

/** Normalize strokes into [0,1] square for feature extraction */
export function normalizeStrokes(strokes: Stroke[]): Stroke[] {
  if (!strokes.length) return [];
  const { minX, minY, maxX, maxY } = bbox(strokes);
  const w = Math.max(1e-6, maxX - minX);
  const h = Math.max(1e-6, maxY - minY);
  const size = Math.max(w, h);
  return strokes.map((s) =>
    s.map((p) => ({
      x: (p.x - minX) / size,
      y: (p.y - minY) / size,
    })),
  );
}

export function extractStrokeFeatures(strokes: Stroke[]): Float32Array {
  const norm = normalizeStrokes(strokes);
  if (!norm.length) return new Float32Array(16);
  const strokeCount = norm.length;
  let totalLen = 0;
  const dirs = new Float32Array(8);
  for (const s of norm) {
    totalLen += strokeLength(s);
    for (let i = 1; i < s.length; i++) {
      const dx = s[i].x - s[i - 1].x;
      const dy = s[i].y - s[i - 1].y;
      const ang = Math.atan2(dy, dx);
      const bin = Math.floor(((ang + Math.PI) / (2 * Math.PI)) * 8) % 8;
      dirs[bin] += 1;
    }
  }
  const { minX, minY, maxX, maxY } = bbox(norm);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const aspect = (maxX - minX) / Math.max(1e-6, maxY - minY);

  const out = new Float32Array(16);
  out[0] = strokeCount / 5;
  out[1] = totalLen;
  out[2] = cx;
  out[3] = cy;
  out[4] = aspect;
  for (let i = 0; i < 8; i++) out[5 + i] = dirs[i];

  let mag = 0;
  for (let i = 0; i < 16; i++) mag += out[i] * out[i];
  mag = Math.sqrt(Math.max(1e-6, mag));
  for (let i = 0; i < 16; i++) out[i] /= mag;
  return out;
}

export function rasterizeStrokes(
  strokes: Stroke[],
  size = 28,
): Float32Array {
  const norm = normalizeStrokes(strokes);
  const grid = new Float32Array(size * size);
  if (!norm.length) return grid;
  for (const s of norm) {
    for (const p of s) {
      const x = Math.min(size - 1, Math.max(0, Math.floor(p.x * size)));
      const y = Math.min(size - 1, Math.max(0, Math.floor(p.y * size)));
      grid[y * size + x] = 1;
    }
  }
  return grid;
}
