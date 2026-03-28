import type { NavigatorScreenParams } from '@react-navigation/native';

export type LearnStackParamList = {
  TracingModes: undefined;
  ClassicDraw: undefined;
  SoundFirst: undefined;
  FinishLetter: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  LearnTab: NavigatorScreenParams<LearnStackParamList> | undefined;
  ProgressTab: undefined;
  StoriesTab: undefined;
  MineTab: undefined;
};

export type RootStackParamList = {
  Landing: undefined;
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
};
