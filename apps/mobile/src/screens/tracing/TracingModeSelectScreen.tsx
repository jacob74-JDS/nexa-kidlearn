import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { LearnStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

type Props = NativeStackScreenProps<LearnStackParamList, 'TracingModes'>;

const modes: {
  key: keyof LearnStackParamList;
  title: string;
  desc: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
}[] = [
  {
    key: 'ClassicDraw',
    title: 'Classic Draw',
    desc: 'See the letter and trace it.',
    icon: 'gesture-tap',
    color: colors.accentBlue,
  },
  {
    key: 'SoundFirst',
    title: 'Sound-first',
    desc: 'Listen first, then draw from memory.',
    icon: 'ear-hearing',
    color: colors.accentGreen,
  },
  {
    key: 'FinishLetter',
    title: 'Finish the Letter',
    desc: 'Complete the faded letter guide.',
    icon: 'format-letter-case',
    color: colors.accentOrange,
  },
];

export function TracingModeSelectScreen({ navigation }: Props) {
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.lead}>Pick a mode — everything runs offline.</Text>
      {modes.map((m) => (
        <Pressable
          key={m.key}
          onPress={() => navigation.navigate(m.key)}
          style={({ pressed }) => [styles.card, pressed && { opacity: 0.95 }]}
        >
          <View style={[styles.icon, { backgroundColor: m.color }]}>
            <MaterialCommunityIcons name={m.icon} size={26} color={colors.surface} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{m.title}</Text>
            <Text style={styles.desc}>{m.desc}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textMuted} />
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md },
  lead: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: spacing.roundCard,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 17, fontWeight: '900', color: colors.textPrimary },
  desc: { marginTop: 4, fontSize: 13, color: colors.textMuted, fontWeight: '600' },
});
