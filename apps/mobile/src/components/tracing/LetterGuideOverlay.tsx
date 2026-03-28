import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  letter: string;
  /** 0–1 width of the visible guide from the left; 0 = hide guide (mastery blank). */
  visibleFraction: number;
};

export function LetterGuideOverlay({ letter, visibleFraction }: Props) {
  if (visibleFraction <= 0) return null;
  return (
    <View style={styles.overlay} pointerEvents="none">
      <View style={[styles.clip, { width: `${visibleFraction * 100}%` }]}>
        <Text style={styles.ghost}>{letter}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clip: {
    overflow: 'hidden',
    alignSelf: 'flex-start',
    width: '100%',
    alignItems: 'center',
  },
  ghost: {
    fontSize: 140,
    fontWeight: '800',
    color: '#94a3b8',
    opacity: 0.35,
  },
});
