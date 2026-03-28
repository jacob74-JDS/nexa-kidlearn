import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

/** M-Pesa / premium unlock — implemented by the payments team. */
export function PaymentPlaceholderScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Payments</Text>
      <Text style={styles.body}>
        Unlock flows and receipts will be wired here. Not required for free letter learning.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  body: { fontSize: 15, color: colors.textSecondary, lineHeight: 22 },
});
