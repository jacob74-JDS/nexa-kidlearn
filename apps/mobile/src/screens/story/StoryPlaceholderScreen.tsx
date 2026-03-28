import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

/** Premium story generation — implemented by the story team. */
export function StoryPlaceholderScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.md }]}>
      <Text style={styles.title}>Stories</Text>
      <Text style={styles.body}>
        AI stories and the library will live here. Letter practice stays free in the Learn tab.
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
