import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { CommonActions } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'Landing'>;

export function LandingScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();

  const goMain = () => {
    navigation.replace('Main');
  };

  const goLogin = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: 'Main',
            state: {
              routes: [{ name: 'MineTab' }],
            },
          },
        ],
      }),
    );
  };

  return (
    <View
      style={[
        styles.root,
        { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.lg },
      ]}
    >
      <View style={styles.top}>
        <Text style={styles.headline}>LOVE TO LEARN{'\n'}FROM HERE</Text>
        <Text style={styles.sub}>FREE LETTER PRACTICE FOR KIDS</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={goLogin}
          style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
        >
          <Text style={styles.btnText}>LOGIN</Text>
        </Pressable>
        <Pressable
          onPress={goMain}
          style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
        >
          <Text style={styles.btnText}>GET STARTED</Text>
        </Pressable>
      </View>

      <View style={styles.hero}>
        <Text style={styles.bear} accessibilityLabel="Friendly bear">
          🐻
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.primaryYellow,
    paddingHorizontal: spacing.xl,
  },
  top: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: spacing.xxl,
  },
  headline: {
    textAlign: 'center',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
    color: colors.textPrimary,
    lineHeight: 34,
  },
  sub: {
    marginTop: spacing.md,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  btn: {
    flex: 1,
    maxWidth: 160,
    backgroundColor: colors.surface,
    paddingVertical: 14,
    borderRadius: spacing.roundPill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(61,41,20,0.08)',
  },
  btnPressed: { opacity: 0.92 },
  btnText: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
    color: colors.textPrimary,
  },
  hero: {
    minHeight: 200,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: spacing.xxl,
  },
  bear: {
    fontSize: 120,
  },
});
