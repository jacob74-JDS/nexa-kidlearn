import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

type Props = {
  weekday?: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  style?: ViewStyle;
};

export function CurvedHeader({
  weekday = 'Today',
  title,
  subtitle,
  right,
  style,
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + spacing.md }, style]}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.weekday}>{weekday}</Text>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
        </View>
        {right}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.primaryYellow,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  weekday: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  title: {
    marginTop: 4,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0.5,
    color: colors.textPrimary,
  },
  sub: {
    marginTop: 4,
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
  },
});
