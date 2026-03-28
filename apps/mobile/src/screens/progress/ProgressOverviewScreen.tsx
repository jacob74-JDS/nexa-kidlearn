import React, { useCallback, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getAllLocalProgress } from '../../services/storage.service';
import type { ProgressRecord } from '@kidlearn/shared-types';
import { MODE_LABELS } from '../../constants/tracing.constants';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

export function ProgressOverviewScreen() {
  const insets = useSafeAreaInsets();
  const [rows, setRows] = useState<ProgressRecord[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const data = await getAllLocalProgress();
    setRows(data);
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.md }]}>
      <Text style={styles.pageTitle}>Your activity</Text>
      <Text style={styles.hint}>Saved on this device. Sync when logged in.</Text>
      <FlatList
        data={rows}
        keyExtractor={(item) => `${item.letter}-${item.mode}`}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primaryYellowDeep} />
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>
              {item.letter} · {MODE_LABELS[item.mode]}
            </Text>
            <Text style={styles.cellMuted}>
              {item.correctAttempts}/{item.attempts} correct
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No attempts yet — try the Learn tab.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: spacing.lg, backgroundColor: colors.background },
  pageTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  hint: { marginBottom: spacing.md, color: colors.textSecondary, fontWeight: '600' },
  row: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  cell: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
  cellMuted: { marginTop: 4, fontSize: 14, fontWeight: '600', color: colors.textMuted },
  empty: { textAlign: 'center', marginTop: 32, color: colors.textMuted, fontWeight: '600' },
});
