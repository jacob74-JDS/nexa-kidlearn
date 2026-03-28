import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

type Props = {
  title: string;
  subtitle: string;
  footnote: string;
  priceLabel: string;
  onPress?: () => void;
};

/** Hero card inspired by the sample — uses local “KIDS blocks” art (no external image). */
export function FeaturedCard({
  title,
  subtitle,
  footnote,
  priceLabel,
  onPress,
}: Props) {
  const [wish, setWish] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.96 }]}
    >
      <View style={styles.hero}>
        <View style={styles.blocksRow}>
          {['K', 'I', 'D', 'S'].map((ch, i) => (
            <View
              key={ch + i}
              style={[
                styles.block,
                { backgroundColor: [colors.accentBlue, colors.accentOrange, colors.accentGreen, colors.primaryYellow][i % 4] },
              ]}
            >
              <Text style={styles.blockLetter}>{ch}</Text>
            </View>
          ))}
        </View>
        <Pressable
          style={styles.heartBtn}
          onPress={() => setWish((w) => !w)}
          hitSlop={12}
        >
          <MaterialCommunityIcons
            name={wish ? 'heart' : 'heart-outline'}
            size={22}
            color={colors.heart}
          />
        </Pressable>
      </View>
      <View style={styles.info}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoSub}>{subtitle}</Text>
        <View style={styles.infoFoot}>
          <Text style={styles.footText}>{footnote}</Text>
          <View style={styles.priceBtn}>
            <Text style={styles.priceText}>{priceLabel}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: spacing.roundCard,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  hero: {
    height: 160,
    backgroundColor: '#FFE5F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  blocksRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-end',
  },
  block: {
    width: 44,
    height: 52,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  blockLetter: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.surface,
  },
  heartBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    padding: spacing.lg,
    gap: 4,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.8,
    color: colors.textPrimary,
  },
  infoSub: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '600',
  },
  infoFoot: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
  },
  priceBtn: {
    backgroundColor: colors.primaryYellow,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: spacing.roundPill,
  },
  priceText: {
    fontSize: 13,
    fontWeight: '900',
    color: colors.textPrimary,
  },
});
