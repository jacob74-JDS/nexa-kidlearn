import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TracingPracticeScreen } from '../../features/tracing/TracingPracticeScreen';

export function ClassicDrawScreen() {
  return (
    <View style={styles.container}>
      <TracingPracticeScreen mode="classic" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
