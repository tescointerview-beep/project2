import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { SortOption } from '../../../types/common';
import { COLORS, RADII, SPACING } from '../../../utils/theme';
import type { Category, CategoryId } from '../types';

interface FilterBarProps {
  categories: readonly Category[];
  selectedCategoryId: CategoryId | 'all';
  sortBy: SortOption;
  organicOnly: boolean;
  onSelectCategory: (categoryId: CategoryId | 'all') => void;
  onSelectSort: (sortBy: SortOption) => void;
  onToggleOrganic: () => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low' },
  { value: 'price-desc', label: 'Price: High' },
  { value: 'rating-desc', label: 'Top Rated' },
];

export function FilterBar({
  categories,
  selectedCategoryId,
  sortBy,
  organicOnly,
  onSelectCategory,
  onSelectSort,
  onToggleOrganic,
}: FilterBarProps) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        <Pressable
          testID="filter-cat-all"
          onPress={() => onSelectCategory('all')}
          style={[
            styles.chip,
            selectedCategoryId === 'all' && styles.chipActive,
          ]}
        >
          <Text
            style={[
              styles.chipText,
              selectedCategoryId === 'all' && styles.chipTextActive,
            ]}
          >
            All (200)
          </Text>
        </Pressable>

        {categories.map(category => {
          const active = selectedCategoryId === category.id;
          return (
            <Pressable
              key={category.id}
              testID={`filter-cat-${category.id}`}
              onPress={() => onSelectCategory(category.id)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {category.icon} {category.shortName}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        <Pressable
          testID="filter-organic"
          onPress={onToggleOrganic}
          style={[styles.sortPill, organicOnly && styles.organicActive]}
        >
          <Text
            style={[
              styles.sortText,
              organicOnly && styles.organicActiveText,
            ]}
          >
            🌿 Organic Only
          </Text>
        </Pressable>

        {SORT_OPTIONS.map(option => {
          const active = sortBy === option.value;
          return (
            <Pressable
              key={option.value}
              testID={`sort-${option.value}`}
              onPress={() => onSelectSort(option.value)}
              style={[styles.sortPill, active && styles.sortPillActive]}
            >
              <Text
                style={[styles.sortText, active && styles.sortTextActive]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.sm,
  },
  row: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
    borderRadius: RADII.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  sortPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    borderRadius: RADII.md,
    backgroundColor: COLORS.surfaceAlt,
  },
  sortPillActive: {
    backgroundColor: COLORS.textPrimary,
  },
  organicActive: {
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  sortText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  sortTextActive: {
    color: COLORS.white,
  },
  organicActiveText: {
    color: COLORS.primaryDark,
  },
});
