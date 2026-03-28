import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getAccessToken, setAccessToken } from '../../services/storage.service';
import { flushSyncQueue } from '../../sync/progressSync';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

export function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const [token, setToken] = useState('');

  useEffect(() => {
    void (async () => {
      const t = await getAccessToken();
      setToken(t ?? '');
    })();
  }, []);

  const save = async () => {
    await setAccessToken(token.trim() || null);
    await flushSyncQueue(token.trim() || null);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.md }]}>
      <Text style={styles.pageTitle}>Mine</Text>
      <Text style={styles.p}>
        Optional: paste a Supabase session access token (JWT) after parent login to sync progress.
        Letter practice never requires this.
      </Text>
      <TextInput
        style={styles.input}
        value={token}
        onChangeText={setToken}
        placeholder="Access token"
        placeholderTextColor={colors.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Pressable
        onPress={() => void save()}
        style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.92 }]}
      >
        <Text style={styles.primaryBtnText}>Save token</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: spacing.lg, backgroundColor: colors.background },
  pageTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  p: { color: colors.textSecondary, lineHeight: 22, fontWeight: '600', marginBottom: spacing.lg },
  input: {
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: 12,
    padding: 14,
    minHeight: 48,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  primaryBtn: {
    marginTop: spacing.lg,
    backgroundColor: colors.primaryYellow,
    paddingVertical: 14,
    borderRadius: spacing.roundPill,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(61,41,20,0.1)',
  },
  primaryBtnText: { fontSize: 15, fontWeight: '900', color: colors.textPrimary, letterSpacing: 0.5 },
});
