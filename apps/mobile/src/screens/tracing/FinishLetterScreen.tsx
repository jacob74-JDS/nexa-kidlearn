import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TracingPracticeScreen } from '../../features/tracing/TracingPracticeScreen';

export function FinishLetterScreen() {
  return (
    <View style={styles.container}>
      <TracingPracticeScreen mode="finish_letter" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
