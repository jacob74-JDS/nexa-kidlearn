import React, { useCallback, useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { TracingMode } from '@kidlearn/shared-types';
import { DrawingCanvas } from '../../components/tracing/DrawingCanvas';
import { LetterGuideOverlay } from '../../components/tracing/LetterGuideOverlay';
import { ModePromptCard } from '../../components/tracing/ModePromptCard';
import { ResultFeedbackCard } from '../../components/tracing/ResultFeedbackCard';
import { PRACTICE_LETTERS } from '../../constants/tracing.constants';
import { recognizeLetter } from './services/recognition.service';
import { speakFeedback, speakLetter } from '../../services/tts.service';
import type { Stroke } from '../../types/strokes';
import {
  getAccessToken,
  getRollingAccuracy,
  recordAttempt,
} from '../../services/storage.service';
import { enqueueForSync, flushSyncQueue } from '../../sync/progressSync';
import { visibleFractionForAccuracy } from './utils/letterDifficulty';
import { colors } from '../../theme';

type Props = {
  mode: TracingMode;
  initialLetter?: string;
};

export function TracingPracticeScreen({
  mode,
  initialLetter = 'A',
}: Props) {
  const insets = useSafeAreaInsets();
  const [letter, setLetter] = useState(initialLetter);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [result, setResult] = useState<{
    predicted: string;
    confidence: number;
    correct: boolean;
  } | null>(null);
  const [soundPlayed, setSoundPlayed] = useState(mode !== 'sound_first');
  const [visibleFraction, setVisibleFraction] = useState(1);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const acc = await getRollingAccuracy(letter, mode);
      if (!cancelled) {
        setVisibleFraction(visibleFractionForAccuracy(mode, acc));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [letter, mode]);

  useEffect(() => {
    if (mode !== 'sound_first') return;
    setSoundPlayed(false);
    const t = setTimeout(() => {
      speakLetter(letter);
      setSoundPlayed(true);
    }, 400);
    return () => clearTimeout(t);
  }, [letter, mode]);

  const check = useCallback(async () => {
    const { letter: predicted, confidence } = await recognizeLetter(strokes);
    const correct =
      predicted.toUpperCase() === letter.toUpperCase() && strokes.length > 0;
    setResult({ predicted, confidence, correct });
    speakFeedback(correct, letter);
    const rec = await recordAttempt(letter, mode, correct);
    await enqueueForSync(rec);
    const token = await getAccessToken();
    await flushSyncQueue(token);
  }, [letter, mode, strokes]);

  const clear = useCallback(() => {
    setStrokes([]);
    setResult(null);
  }, []);

  const cycle = (dir: -1 | 1) => {
    const list = PRACTICE_LETTERS as unknown as string[];
    const idx = list.indexOf(letter);
    const next = (idx + dir + list.length) % list.length;
    setLetter(list[next]);
    clear();
  };

  const detail =
    mode === 'classic'
      ? `Trace the letter ${letter}.`
      : mode === 'sound_first'
        ? soundPlayed
          ? 'Draw the letter you heard.'
          : 'Listen...'
        : `Finish the letter ${letter}.`;

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: insets.bottom + 12,
          backgroundColor: colors.background,
        },
      ]}
    >
      <ModePromptCard mode={mode} detail={detail} />
      {mode === 'sound_first' ? (
        <Text style={styles.target}>
          {soundPlayed ? 'Draw the letter you heard.' : 'Listen...'}
        </Text>
      ) : (
        <Text style={styles.target}>Target: {letter}</Text>
      )}
      <View style={styles.canvasWrap}>
        <LetterGuideOverlay letter={letter} visibleFraction={visibleFraction} />
        <DrawingCanvas strokes={strokes} onChange={setStrokes} />
      </View>
      {result ? (
        <ResultFeedbackCard
          predicted={result.predicted}
          expected={letter}
          confidence={result.confidence}
          correct={result.correct}
        />
      ) : null}
      <View style={styles.row}>
        <Button title="Prev letter" onPress={() => cycle(-1)} />
        <Button title="Clear" onPress={clear} />
        <Button title="Next letter" onPress={() => cycle(1)} />
      </View>
      <Button title="Check" onPress={() => void check()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  target: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
  canvasWrap: { flex: 1, minHeight: 260, position: 'relative' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
