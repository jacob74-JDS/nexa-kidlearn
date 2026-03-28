import * as tf from '@tensorflow/tfjs';
import type { Stroke } from '../../../types/strokes';
import { extractStrokeFeatures } from '../utils/strokeNormalization';
import { PRACTICE_LETTERS } from '../../../constants/tracing.constants';

let ready = false;

const TEMPLATES: Record<string, Float32Array> = {
  A: Float32Array.from([
    0.12, 0.55, 0.48, 0.42, 0.9, 0.1, 0.2, 0.15, 0.1, 0.05, 0.1, 0.12, 0.08, 0.1, 0.05, 0.03,
  ]),
  B: Float32Array.from([
    0.18, 0.62, 0.35, 0.48, 0.55, 0.25, 0.1, 0.08, 0.12, 0.1, 0.15, 0.12, 0.1, 0.08, 0.06, 0.04,
  ]),
  C: Float32Array.from([
    0.1, 0.45, 0.52, 0.55, 0.75, 0.05, 0.08, 0.35, 0.2, 0.15, 0.05, 0.02, 0.03, 0.02, 0.02, 0.01,
  ]),
  D: Float32Array.from([
    0.16, 0.58, 0.38, 0.45, 0.65, 0.2, 0.12, 0.1, 0.12, 0.1, 0.12, 0.1, 0.08, 0.06, 0.05, 0.03,
  ]),
  E: Float32Array.from([
    0.14, 0.52, 0.42, 0.5, 0.85, 0.08, 0.1, 0.12, 0.1, 0.12, 0.1, 0.08, 0.1, 0.08, 0.06, 0.04,
  ]),
};

export async function initRecognition(): Promise<void> {
  if (ready) return;
  await tf.ready();
  ready = true;
}

export async function recognizeLetter(
  strokes: Stroke[],
): Promise<{ letter: string; confidence: number }> {
  await initRecognition();
  if (!strokes.length) {
    return { letter: PRACTICE_LETTERS[0], confidence: 0.05 };
  }
  const features = extractStrokeFeatures(strokes);
  const letters = PRACTICE_LETTERS as unknown as string[];

  const probsTensor = tf.tidy(() => {
    const f = tf.tensor1d(features);
    const logits = letters.map((L) =>
      tf.neg(tf.norm(tf.sub(f, tf.tensor1d(TEMPLATES[L] ?? TEMPLATES.A)))),
    );
    return tf.softmax(tf.stack(logits));
  });

  const data = await probsTensor.data();
  probsTensor.dispose();

  let idx = 0;
  for (let i = 1; i < data.length; i++) {
    if (data[i] > data[idx]) idx = i;
  }
  return { letter: letters[idx], confidence: data[idx] };
}
