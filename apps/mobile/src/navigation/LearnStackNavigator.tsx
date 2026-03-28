import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TracingModeSelectScreen } from '../screens/tracing/TracingModeSelectScreen';
import { ClassicDrawScreen } from '../screens/tracing/ClassicDrawScreen';
import { SoundFirstScreen } from '../screens/tracing/SoundFirstScreen';
import { FinishLetterScreen } from '../screens/tracing/FinishLetterScreen';
import type { LearnStackParamList } from './types';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<LearnStackParamList>();

const headerOptions = {
  headerStyle: { backgroundColor: colors.primaryYellow },
  headerTintColor: colors.textPrimary,
  headerTitleStyle: { fontWeight: '800' as const },
};

export function LearnStackNavigator() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen
        name="TracingModes"
        component={TracingModeSelectScreen}
        options={{ title: 'Letter practice' }}
      />
      <Stack.Screen name="ClassicDraw" component={ClassicDrawScreen} options={{ title: 'Classic Draw' }} />
      <Stack.Screen name="SoundFirst" component={SoundFirstScreen} options={{ title: 'Sound-first' }} />
      <Stack.Screen name="FinishLetter" component={FinishLetterScreen} options={{ title: 'Finish the Letter' }} />
    </Stack.Navigator>
  );
}
