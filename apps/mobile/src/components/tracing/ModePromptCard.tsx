import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme';
import { MODE_LABELS } from '../../constants/tracing.constants';
import type { TracingMode } from '@kidlearn/shared-types';

type Props = {
  mode: TracingMode;
  detail?: string;
};

export function ModePromptCard({ mode, detail }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{MODE_LABELS[mode]}</Text>
      {detail ? <Text style={styles.detail}>{detail}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    backgroundColor: 'rgba(255, 210, 0, 0.25)',
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  detail: {
    marginTop: 4,
    fontSize: 15,
    color: colors.textSecondary,
    fontWeight: '600',
  },
});
