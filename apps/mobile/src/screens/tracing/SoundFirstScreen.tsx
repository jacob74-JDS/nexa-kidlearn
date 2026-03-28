import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TracingPracticeScreen } from '../../features/tracing/TracingPracticeScreen';

export function SoundFirstScreen() {
  return (
    <View style={styles.container}>
      <TracingPracticeScreen mode="sound_first" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
