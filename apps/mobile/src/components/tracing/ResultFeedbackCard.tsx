import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme';

type Props = {
  predicted: string;
  expected?: string;
  confidence: number;
  correct: boolean;
};

export function ResultFeedbackCard({ predicted, expected, confidence, correct }: Props) {
  return (
    <View style={[styles.card, correct ? styles.ok : styles.bad]}>
      <Text style={styles.line}>
        {correct ? 'Nice work!' : 'Try again!'}
      </Text>
      <Text style={styles.line}>
        I see: <Text style={styles.bold}>{predicted}</Text> (
        {(confidence * 100).toFixed(0)}%)
      </Text>
      {expected ? (
        <Text style={styles.hint}>
          Goal: {expected}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  ok: { backgroundColor: 'rgba(92, 184, 92, 0.2)' },
  bad: { backgroundColor: 'rgba(255, 143, 163, 0.25)' },
  line: { fontSize: 16, color: colors.textPrimary, fontWeight: '700' },
  bold: { fontWeight: '800' },
  hint: { marginTop: 4, fontSize: 14, color: colors.textSecondary, fontWeight: '600' },
});
