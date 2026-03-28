import React, { useCallback, useState } from 'react';
import { LayoutChangeEvent, PanResponder, View, StyleSheet } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';
import type { Point, Stroke } from '../../types/strokes';

type Props = {
  strokes: Stroke[];
  onChange: (next: Stroke[]) => void;
  editable?: boolean;
};

export function DrawingCanvas({ strokes, onChange, editable = true }: Props) {
  const [layout, setLayout] = useState({ width: 1, height: 1 });

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setLayout({ width, height });
  }, []);

  const appendPoint = useCallback(
    (strokeIndex: number, p: Point) => {
      const next = strokes.map((s, i) =>
        i === strokeIndex ? [...s, p] : s.map((q) => ({ ...q })),
      );
      onChange(next);
    },
    [onChange, strokes],
  );

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => editable,
    onMoveShouldSetPanResponder: () => editable,
    onPanResponderGrant: (evt) => {
      if (!editable) return;
      const { locationX, locationY } = evt.nativeEvent;
      const x = locationX / layout.width;
      const y = locationY / layout.height;
      onChange([...strokes, [{ x, y }]]);
    },
    onPanResponderMove: (evt) => {
      if (!editable) return;
      const { locationX, locationY } = evt.nativeEvent;
      const x = locationX / layout.width;
      const y = locationY / layout.height;
      if (!strokes.length) return;
      appendPoint(strokes.length - 1, { x, y });
    },
  });

  const polylines = strokes.map((s, i) => {
    if (s.length < 2) return null;
    const pts = s.map((p) => `${p.x * layout.width},${p.y * layout.height}`).join(' ');
    return (
      <Polyline
        key={i}
        points={pts}
        fill="none"
        stroke="#2563eb"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  });

  return (
    <View style={styles.wrap} onLayout={onLayout} {...panResponder.panHandlers}>
      <Svg width={layout.width} height={layout.height}>
        {polylines}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
  },
});
