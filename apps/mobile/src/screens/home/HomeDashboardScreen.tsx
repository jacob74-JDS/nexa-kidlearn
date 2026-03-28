import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CategoryPillRow } from '../../components/common/CategoryPillRow';
import { CurvedHeader } from '../../components/common/CurvedHeader';
import { FeaturedCard } from '../../components/common/FeaturedCard';
import { HeaderIconButton } from '../../components/common/HeaderIconButton';
import { PaginationDots } from '../../components/common/PaginationDots';
import { QuickCategoryGrid, type QuickItem } from '../../components/common/QuickCategoryGrid';
import type { MainTabParamList, RootStackParamList } from '../../navigation/types';
import { colors } from '../../theme';
import { spacing } from '../../theme/spacing';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'HomeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

const weekday = () =>
  new Intl.DateTimeFormat('en', { weekday: 'long' }).format(new Date());

export function HomeDashboardScreen({ navigation }: Props) {
  const pills = useMemo(
    () => ['HOT:', 'LETTERS', 'SOUNDS', 'PRACTICE', 'A–E', 'STORIES'],
    [],
  );

  const quickItems: QuickItem[] = useMemo(
    () => [
      {
        key: 'letters',
        label: 'Letters',
        icon: 'alphabetical-variant',
        color: colors.accentOrange,
        onPress: () =>
          navigation.navigate('LearnTab', { screen: 'TracingModes' }),
      },
      {
        key: 'activity',
        label: 'Activity',
        icon: 'chart-line',
        color: colors.accentGreen,
        onPress: () => navigation.navigate('ProgressTab'),
      },
      {
        key: 'stories',
        label: 'Stories',
        icon: 'book-open-variant',
        color: colors.accentPink,
        onPress: () => navigation.navigate('StoriesTab'),
      },
      {
        key: 'parent',
        label: 'Parent',
        icon: 'account-supervisor-circle',
        color: colors.accentBlue,
        onPress: () => navigation.navigate('MineTab'),
      },
    ],
    [navigation],
  );

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <CurvedHeader
          weekday={weekday()}
          title="KID LEARN"
          subtitle="Letter fun for ages 3–7"
          right={
            <View style={styles.headerActions}>
              <HeaderIconButton name="magnify" onPress={() => {}} />
              <HeaderIconButton
                name="message-outline"
                onPress={() => navigation.navigate('MineTab')}
              />
            </View>
          }
        />
        <View style={styles.inner}>
          <CategoryPillRow labels={pills} />
          <Text style={styles.sectionLabel}>Featured</Text>
          <FeaturedCard
            title="BUILD EARLY LITERACY SKILLS"
            subtitle="KidLearn — letters, sounds, and tracing"
            footnote="Works offline"
            priceLabel="Free"
            onPress={() => navigation.navigate('LearnTab', { screen: 'TracingModes' })}
          />
          <PaginationDots count={4} activeIndex={0} />
          <Text style={styles.sectionLabel}>Quick picks</Text>
          <QuickCategoryGrid items={quickItems} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing.xxl },
  inner: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  sectionLabel: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    fontSize: 16,
    fontWeight: '900',
    color: colors.textPrimary,
  },
});
